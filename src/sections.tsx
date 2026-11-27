import { useState } from "react";
import type { FormEvent } from "react";
import { Button, Section, TechItem, TextLink } from "./ui";
import {
  about, availability, backendProjects, education, experience, projects, site,
  techGroups,
} from "./content";
import type { Entry, Project } from "./content";

/* ================= HOME ================= */
export function Hero() {
  return (
    <section id="home" className="relative isolate mx-auto max-w-6xl px-5 pb-16 pt-14 md:pt-24">
      <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 -z-10 hidden md:block" />
      <div className={site.photo ? "grid gap-12 md:grid-cols-[1.5fr_1fr] md:items-end" : ""}>
        <div>
          <h1 className="font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            {site.headline}
            <span className="mt-4 block text-2xl font-normal text-muted sm:text-3xl lg:text-4xl">
              {site.subheadline}
            </span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed">{site.lead}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            {projects.length > 0 && <Button href="#projects">View projects</Button>}
            <Button href="#contact" variant="secondary">Contact me</Button>
            {site.resume && (
              <Button href={site.resume} variant="secondary" external>
                <i className="fa-solid fa-download" aria-hidden="true" /> CV
              </Button>
            )}
          </div>

          {site.nowBuilding && (
            <p className="mt-12 max-w-xl border-l-2 border-accent pl-4 text-base leading-relaxed">
              <span className="font-mono text-muted">Now building </span>
              <a href="#projects" className="font-medium underline-offset-4 hover:underline">
                {site.nowBuilding.label}
              </a>
              <span className="text-muted">, {site.nowBuilding.detail}.</span>
            </p>
          )}
        </div>

        {/* Real photo only. No photo set = no frame at all. */}
        {site.photo && (
  <div className="rounded-3xl border-2 border-accent p-2">
    <img
      src={site.photo}
      alt={site.photoAlt || site.name}
      width={1000}
      height={1250}
      className="aspect-[4/5] w-full rounded-2xl bg-surface object-cover"
    />
  </div>
)}
      </div>
    </section>
  );
}

/* ================= ABOUT ================= */
export function About() {
  return (
    <Section id="about" title="About">
      <div className="max-w-2xl space-y-5 text-lg leading-relaxed">
        {about.map((p) => <p key={p}>{p}</p>)}
      </div>
    </Section>
  );
}

/* ================= TECH STACK ================= */
// A spec sheet (rows), not a grid of cards.
export function TechStack() {
  return (
    <Section id="stack" title="Stack">
      <dl className="divide-y divide-line border-y border-line">
        {techGroups.map((g) => (
          <div key={g.title} className="grid gap-3 py-5 sm:grid-cols-[11rem_1fr]">
            <dt className="font-medium">{g.title}</dt>
            <dd>
              <ul className="flex flex-wrap gap-x-6 gap-y-2">
                {g.items.map((t) => <TechItem key={t.name} tech={t} />)}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

/* ================= PROJECTS ================= */
// Big alternating rows. A project without a screenshot becomes a text-only row, no empty frame.
function ProjectRow({ p, flip, featured = false }: { p: Project; flip: boolean; featured?: boolean }) {
  const hasImage = Boolean(p.image);
  return (
    <article className={`grid gap-6 py-10 first:pt-0 ${hasImage ? "md:grid-cols-2 md:items-center md:gap-10" : ""}`}>
      {hasImage && (
        <img
          src={p.image}
          alt={p.imageAlt || `Screenshot of ${p.title}`}
          loading="lazy"
          className={`aspect-[16/10] w-full rounded-xl border border-line object-cover object-top ${featured ? "shadow-xl ring-1 ring-accent/30" : ""} ${flip ? "md:order-2" : ""}`}
        />
      )}
      <div className="max-w-xl">
        {featured && (
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-accent px-3 py-1 font-mono text-sm text-accent">
            <i className="fa-solid fa-star" aria-hidden="true" /> Featured project
          </p>
        )}
        {p.status && <p className="mb-2 font-mono text-sm text-muted">{p.status}</p>}
        <h3 className="font-display text-3xl font-semibold">{p.title}</h3>
        <p className="mt-3 text-lg leading-relaxed">{p.summary}</p>
        {p.tech.length > 0 && <p className="mt-4 font-mono text-base text-ink">{p.tech.join(" / ")}</p>}
        {(p.github || p.live) && (
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-base">
            {p.github && <TextLink href={p.github} icon="fa-brands fa-github">Source</TextLink>}
            {p.live && <TextLink href={p.live} icon="fa-solid fa-arrow-up-right-from-square">Live demo</TextLink>}
          </div>
        )}
      </div>
    </article>
  );
}

export function FeaturedProjects() {
  if (!projects.length) return null;
  return (
    <Section id="projects" title="Projects">
      <div className="divide-y divide-line">
        {projects.map((p, i) => <ProjectRow key={p.id} p={p} flip={i % 2 === 1} featured={i === 0} />)}
      </div>
      {site.github && (
        <p className="mt-10 border-t border-line pt-8 text-muted">
          I have built other websites and applications too.{" "}
          <TextLink href={site.github} icon="fa-brands fa-github">See them on GitHub</TextLink>
        </p>
      )}
    </Section>
  );
}


// Appears automatically once you add an item to backendProjects in content.ts.
export function BackendProjects() {
  if (!backendProjects.length) return null;
  return (
    <Section id="backend" title="Backend">
      <div className="divide-y divide-line">
        {backendProjects.map((p) => <ProjectRow key={p.id} p={p} flip={false} />)}
      </div>
    </Section>
  );
}

/* ================= EDUCATION & EXPERIENCE ================= */
function EntryList({ title, items }: { title: string; items: Entry[] }) {
  if (!items.length) return null;
  return (
    <div>
      <h3 className="mb-5 font-display text-xl font-semibold">{title}</h3>
      <ol className="space-y-6 border-l border-line pl-5">
        {items.map((e, i) => (
          <li key={`${e.title}-${i}`}>
            <p className="font-medium">{e.title}</p>
            <p className="font-mono text-base text-muted">{e.place} / {e.period}</p>
            {e.details && <p className="mt-2 text-base leading-relaxed text-muted">{e.details}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Experience() {
  if (!education.length && !experience.length) return null;
  return (
    <Section id="experience" title="Experience">
      <div className="grid gap-12 md:grid-cols-2">
        <EntryList title="Experience" items={experience} />
        <EntryList title="Education" items={education} />
      </div>
    </Section>
  );
}

/* ================= AVAILABILITY ================= */
export function Availability() {
  if (!availability) return null;
  return (
    <Section id="hiring" title="Availability">
      <div className="max-w-2xl">
        <p className="flex items-center gap-3 font-display text-3xl font-semibold leading-tight">
          <span className="h-3 w-3 rounded-full bg-accent" aria-hidden="true" />
          {availability.status}
        </p>
        <p className="mt-4 text-lg leading-relaxed">{availability.text}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="#contact">Contact me</Button>
          {site.resume && (
            <Button href={site.resume} variant="secondary" external>
              <i className="fa-solid fa-download" aria-hidden="true" /> CV
            </Button>
          )}
        </div>
      </div>
    </Section>
  );
}

/* ================= CONTACT ================= */
type Status = "idle" | "sending" | "sent" | "error" | "mailto" | "invalid";

// Points at your Flask API (see .env). Without it, the form opens the visitor's email app.
const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

const field = "w-full rounded-md border border-line bg-surface px-4 py-3 text-ink transition-colors hover:border-muted focus:border-accent";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [detail, setDetail] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("website")) return; // honeypot: only bots fill this

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!ENDPOINT) {
      if (!site.email) { setStatus("error"); return; }
      const body = encodeURIComponent(`${message}\n\n${name} (${email})`);
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Portfolio enquiry")}&body=${body}`;
      setStatus("mailto");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      if (res.status === 400 || res.status === 422) {
        const info = await res.json().catch(() => null);
        setDetail(info?.error ?? "Please check your details and try again.");
        setStatus("invalid");
        return;
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <Section id="contact" title="Contact">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="font-display text-3xl font-semibold leading-tight">
            Hiring, or have a web application to build?
          </p>
          <p className="mt-4 text-muted">Send a message and I will reply by email.</p>
          <ul className="mt-8 space-y-3">
            {site.email && <li><TextLink href={`mailto:${site.email}`} icon="fa-solid fa-envelope">{site.email}</TextLink></li>}
            {site.linkedin && <li><TextLink href={site.linkedin} icon="fa-brands fa-linkedin">LinkedIn</TextLink></li>}
            {site.github && <li><TextLink href={site.github} icon="fa-brands fa-github">GitHub</TextLink></li>}
            {site.whatsapp && <li><TextLink href={`https://wa.me/${site.whatsapp}`} icon="fa-brands fa-whatsapp">WhatsApp</TextLink></li>}
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="name" className="mb-2 block text-base font-medium">Name</label>
            <input id="name" name="name" required autoComplete="name" className={field} />
          </div>
          <div>
            <label htmlFor="email" className="mb-2 block text-base font-medium">Email</label>
            <input id="email" name="email" type="email" required autoComplete="email" pattern="[^@\s]+@[^@\s]+\.[^@\s]{2,}"
            title="Enter a full email address, for example name@example.com" className={field} />
          </div>
          <div>
            <label htmlFor="message" className="mb-2 block text-base font-medium">Message</label>
            <textarea id="message" name="message" rows={5} required minLength={10} className={field} />
          </div>
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

          <button
            type="submit"
            disabled={status === "sending"}
            className="rounded-md bg-accent px-6 py-3 text-base font-medium text-accent-ink transition duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/20 disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:shadow-none active:scale-[0.98]"
          >
            {status === "sending" ? "Sending..." : "Send message"}
          </button>

          <p role="status" aria-live="polite" className="text-base">
            {status === "sent" && "Message sent. I will reply by email."}
            {status === "mailto" && "Your email app should open with the message ready to send."}
            {status === "invalid" && detail}
            {status === "error" && "The message could not be sent. Please try again later."}
          </p>
        </form>
      </div>
    </Section>
  );
}
