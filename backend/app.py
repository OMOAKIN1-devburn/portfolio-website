import os
import re
import json
import urllib.request
import smtplib
from datetime import datetime, timezone
from email.message import EmailMessage

from dotenv import load_dotenv
from flask import Flask, jsonify, request
from email_validator import validate_email, EmailNotValidError
from flask_cors import CORS
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address
from flask_sqlalchemy import SQLAlchemy

load_dotenv()  # reads backend/.envs

app = Flask(__name__)

# ---------- Database: SQLite by default, PostgreSQL when DATABASE_URL is set ----------
db_url = os.getenv("DATABASE_URL", "sqlite:///messages.db")
if db_url.startswith("postgres://"):
    db_url = db_url.replace("postgres://", "postgresql://", 1)
app.config["SQLALCHEMY_DATABASE_URI"] = db_url
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
db = SQLAlchemy(app)

# Only your website may call this API.
CORS(app, origins=[os.getenv("FRONTEND_ORIGIN", "http://localhost:5173")])

# Stops spam floods.
limiter = Limiter(get_remote_address, app=app, storage_uri="memory://")


class Message(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(200), nullable=False)
    message = db.Column(db.Text, nullable=False)
    emailed = db.Column(db.Boolean, default=False)  # did the email to you go out?
    created_at = db.Column(
        db.DateTime(timezone=True), default=lambda: datetime.now(timezone.utc)
    )


with app.app_context():
    db.create_all()  # creates the table the first time

EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


def send_email(name: str, email: str, text: str) -> None:
    """Email the message to you with Resend (HTTPS, works on Render free)."""
    payload = {
        "from": os.getenv("MAIL_FROM", "Portfolio <onboarding@resend.dev>"),
        "to": [os.environ["MAIL_TO"]],
        "subject": f"Portfolio message from {name}",
        "reply_to": email,
        "text": f"Name: {name}\nEmail: {email}\n\n{text}",
    }
    req = urllib.request.Request(
        "https://api.resend.com/emails",
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Authorization": f"Bearer {os.environ['RESEND_API_KEY']}",
            "Content-Type": "application/json",
            "User-Agent": "portfolio-backend/1.0",
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=15) as resp:
        resp.read()


@app.get("/api/health")
def health():
    return jsonify(status="ok")


@app.post("/api/contact")
@limiter.limit("5 per hour")
def contact():
    data = request.get_json(silent=True) or {}
    name = " ".join(str(data.get("name", "")).split())  # also removes line breaks
    email = str(data.get("email", "")).strip()
    text = str(data.get("message", "")).strip()

    # Validate on the server too: never trust the browser.
    if not (1 <= len(name) <= 100):
        return jsonify(error="Please enter your name."), 400
    if len(email) > 200 or not EMAIL_RE.match(email):
        return jsonify(error="Please enter a valid email."), 400
    try:
        email = validate_email(email, check_deliverability=True).normalized
    except EmailNotValidError:
        return (
            jsonify(
                error="That email address doesn't look real. Please check it and try again."
            ),
            400,
        )
    if not (10 <= len(text) <= 5000):
        return jsonify(error="Message must be 10 to 5000 characters."), 400

    # 1) Save first, so a message is never lost even if email fails.
    record = Message(name=name, email=email, message=text)
    db.session.add(record)
    db.session.commit()

    # 2) Then email it to you.
    try:
        send_email(name, email, text)
        record.emailed = True
        db.session.commit()
    except Exception as exc:
        app.logger.error("Email failed: %s", exc)  # still saved in the database

    return jsonify(ok=True), 201


@app.get("/api/messages")
def list_messages():
    """Read saved messages. Send header:  X-Admin-Token: <ADMIN_TOKEN from .env>"""
    token = os.getenv("ADMIN_TOKEN")
    if not token or request.headers.get("X-Admin-Token") != token:
        return jsonify(error="Unauthorized"), 401
    rows = Message.query.order_by(Message.created_at.desc()).limit(100).all()
    return jsonify(
        [
            {
                "id": m.id,
                "name": m.name,
                "email": m.email,
                "message": m.message,
                "emailed": m.emailed,
                "created_at": m.created_at.isoformat(),
            }
            for m in rows
        ]
    )


if __name__ == "__main__":
    app.run(debug=True, port=5000)  # http://localhost:5000
