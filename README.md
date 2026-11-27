# Olamide Akinola | Full-Stack Developer Portfolio

A personal portfolio that shows real projects, with a working contact form backed by a Flask API and a PostgreSQL database.

**Live site:** coming soon (Netlify)

## Features

- Dark and light theme that remembers your choice
- Responsive layout, with hover effects on desktop and press effects on phones
- Project showcase with screenshots, tech stack and links
- Availability section, CV download, and email, LinkedIn, GitHub and WhatsApp links
- Contact form checked in the browser and again on the server
- Built to stay light: no heavy libraries and only static decoration, so it runs well on old devices

## Tech stack

- **Front end:** React, TypeScript, Vite, Tailwind CSS, Font Awesome
- **Back end:** Python, Flask, SQLAlchemy, Flask-Limiter, Flask-CORS
- **Database:** PostgreSQL
- **Email:** SMTP

## How the contact form works

1. The browser checks the fields and sends them to `POST /api/contact`.
2. The server validates the name, the email (format plus a domain check) and the message.
3. A hidden honeypot field catches simple bots, and requests are rate limited to 5 per hour per visitor.
4. The message is saved to PostgreSQL first so it is never lost, then emailed to the site owner.
5. `GET /api/messages` lists saved messages and needs a secret admin token.

## Project structure

```
portfolio-website/
  backend/    Flask API (app.py, requirements.txt)
  public/     Images, CV and favicon
  scripts/    Helper scripts
  src/        React app (content.ts holds all the text)
```

## Run it locally

Requires Node.js, Python 3 and PostgreSQL.

**Front end**

```
npm install
copy .env.example .env
npm run dev
```

**Back end**

```
cd backend
py -m venv venv
venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env
python app.py
```

Then fill in `backend/.env` with your own values. Create an empty database first (`CREATE DATABASE portfolio;`).

| Variable                     | Purpose                                 |
| ---------------------------- | --------------------------------------- |
| `DATABASE_URL`               | PostgreSQL connection string            |
| `MAIL_TO`                    | Where contact messages are emailed      |
| `SMTP_USER`, `SMTP_PASSWORD` | Email account used to send              |
| `FRONTEND_ORIGIN`            | Website address allowed to call the API |
| `ADMIN_TOKEN`                | Secret for reading saved messages       |
| `VITE_CONTACT_ENDPOINT`      | (front end) Address of the contact API  |

If `VITE_CONTACT_ENDPOINT` is not set, the form opens the visitor's email app instead.

## Editing the content

All text, links, projects, education and experience live in `src/content.ts`.

## Security notes

- Real passwords and tokens live only in `.env` files, which are ignored by git.
- The API validates every field on the server and limits repeat requests.
- In production, run the API with `gunicorn`, not `python app.py`, and keep debug mode off.

## Roadmap

- Deploy the front end to Netlify and the API to a Python host
- Next project: 3D motion combined with a backend

## Author

Olamide Akinola: [GitHub](https://github.com/OMOAKIN1-devburn)
