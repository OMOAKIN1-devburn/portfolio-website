import { useCallback, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { availability, backendProjects, education, experience, projects, site } from "./content";
import type { Tech } from "./content";

/* ---------- Theme toggle (dark / light) ---------- */
type Theme = "light" | "dark";
// index.html already set the class before React loaded, so we read it.
const readTheme = (): Theme =>
  document.documentElement.classList.contains("dark") ? "dark" : "light";

function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(readTheme);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  const toggle = useCallback(() => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    // A display preference is fine in localStorage (it is not app data).
    try { localStorage.setItem("theme", next); } catch { /* ignore */ }
  }, [theme]);

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      className="grid h-10 w-10 place-items-center rounded-md border border-line transition-colors hover:border-ink active:bg-surface"
    >
      <i className={theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon"} aria-hidden="true" />
    </button>
  );
}

/* ---------- Small shared pieces ---------- */
export function Button({
  href, variant = "primary", external, children,
}: { href: string; variant?: "primary" | "secondary"; external?: boolean; children: ReactNode }) {
  const styles =
    variant === "primary"
      ? "bg-accent text-accent-ink hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/20"
      : "border border-line text-ink hover:-translate-y-0.5 hover:border-ink hover:bg-surface";
  return (
    <a
      href={href}
      className={`inline-flex items-center gap-2 rounded-md px-5 py-3 text-base font-medium transition duration-200 motion-reduce:transition-none motion-reduce:hover:translate-y-0 active:scale-[0.97] ${styles}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

// On hover the icon takes the brand colour; light mode uses darker shades for contrast.
function iconTone(icon: string) {
  if (icon.includes("whatsapp")) return "group-hover:text-[#128c7e] group-active:text-[#128c7e] dark:group-hover:text-[#25d366] dark:group-active:text-[#25d366]";
  if (icon.includes("linkedin")) return "group-hover:text-[#0a66c2] group-active:text-[#0a66c2] dark:group-hover:text-[#6cb4f5] dark:group-active:text-[#6cb4f5]";
  if (icon.includes("github")) return "group-hover:text-ink group-active:text-ink";
  return "group-hover:text-accent group-active:text-accent";
}


export function TextLink({ href, icon, children }: { href: string; icon: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target={href.startsWith("mailto:") ? undefined : "_blank"}
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-2 font-medium underline decoration-accent decoration-2 underline-offset-4 transition-all duration-200 hover:decoration-4 hover:underline-offset-[6px] active:decoration-4"
    >
      <i className={`${icon} text-muted transition-colors ${iconTone(icon)}`} aria-hidden="true" /> {children}
    </a>
  );
}

// Every section: a small label on the left, the content on the right (stacked on phones).
export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl border-t border-line px-5 py-16 md:grid md:grid-cols-[13rem_1fr] md:gap-10 md:py-20">
      <h2 className="mb-8 font-mono text-base text-muted md:sticky md:top-24 md:mb-0 md:self-start"><span className="mr-3 inline-block h-px w-6 bg-accent align-middle" aria-hidden="true" />{title}</h2>
      <div>{children}</div>
    </section>
  );
}

// Logo + name. Font Awesome icon or Simple Icons logo, whichever the data gives.
export function TechItem({ tech }: { tech: Tech }) {
  const Logo = tech.si;
  return (
    <li className="flex items-center gap-2 text-base">
      <span className="grid w-5 place-items-center text-base text-accent">
        {Logo ? <Logo aria-hidden="true" /> : <i className={tech.fa} aria-hidden="true" />}
      </span>
      <span className="font-mono">{tech.name}</span>
    </li>
  );
}

/* ---------- Header ---------- */
// Sections with no content do not get a nav link.
const nav = [
  { href: "#about", label: "About", show: true },
  { href: "#stack", label: "Stack", show: true },
  { href: "#projects", label: "Projects", show: projects.length > 0 },
  { href: "#backend", label: "Backend", show: backendProjects.length > 0 },
  { href: "#experience", label: "Experience", show: education.length + experience.length > 0 },
  { href: "#hiring", label: "Hiring", show: availability !== null },
  { href: "#contact", label: "Contact", show: true },
].filter((n) => n.show);

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#home" className="font-display text-lg font-semibold">{site.name || site.headline}</a>

        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex xl:gap-8
">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-base text-muted transition-colors hover:text-ink hover:underline hover:decoration-accent hover:decoration-2 hover:underline-offset-8">{n.label}</a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-md border border-line lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <i className={open ? "fa-solid fa-xmark" : "fa-solid fa-bars"} aria-hidden="true" />
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-line bg-bg px-5 py-2 lg:hidden">
          {nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="block rounded-md px-2 py-3 transition-colors active:bg-surface">{n.label}</a>
          ))}
        </nav>
      )}
    </header>
  );
}

/* ---------- Footer ---------- */
export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 pb-24 pt-8 text-base text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; {new Date().getFullYear()} {site.name}</p>
        <ul className="flex gap-5">
          {site.github && <li><a className="transition-colors hover:text-ink hover:underline hover:decoration-accent hover:decoration-2 hover:underline-offset-4" href={site.github} target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-github mr-2" aria-hidden="true" />GitHub</a></li>}
          {site.linkedin && <li><a className="transition-colors hover:text-ink hover:underline hover:decoration-accent hover:decoration-2 hover:underline-offset-4" href={site.linkedin} target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-linkedin mr-2" aria-hidden="true" />LinkedIn</a></li>}
          {site.email && <li><a className="transition-colors hover:text-ink hover:underline hover:decoration-accent hover:decoration-2 hover:underline-offset-4" href={`mailto:${site.email}`}><i className="fa-solid fa-envelope mr-2" aria-hidden="true" />Email</a></li>}
        </ul>
      </div>
    </footer>
  );
}

/* ---------- Back to top ---------- */
export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;
  return (
    <a
      href="#home"
      aria-label="Back to top"
      className="fixed bottom-20 right-6 z-40 grid h-12 w-12 place-items-center rounded-full bg-accent text-accent-ink shadow-lg transition duration-200 hover:-translate-y-1 hover:shadow-xl motion-reduce:hover:translate-y-0 active:scale-95"
    >
      <i className="fa-solid fa-arrow-up" aria-hidden="true" />
    </a>
  );
}