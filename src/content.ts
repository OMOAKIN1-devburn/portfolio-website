import type { IconType } from "react-icons";
import {
  SiFlask,
  SiFontawesome,
  SiNextdotjs,
  SiPostgresql,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
  SiVite,
} from "react-icons/si";

/* ---------- Types ---------- */
export interface Tech {
  name: string;
  fa?: string;
  si?: IconType;
}
export interface TechGroup {
  title: string;
  items: Tech[];
}
export interface Project {
  id: string;
  title: string;
  summary: string;
  tech: string[];
  status?: string;
  image?: string; // REAL screenshot, e.g. "/projects/wildlife.png" (file in /public/projects)
  imageAlt?: string; // describe what the screenshot shows
  github?: string;
  live?: string;
}
export interface Entry {
  title: string;
  place: string;
  period: string;
  details?: string;
}

/* ---------- Your details ----------
   Empty "" = that part is hidden on the site (nothing unfinished is ever shown). */
export const site = {
  name: "Olamide Akinola",
  email: "haroldburn03@gmail.com",
  whatsapp: "2348166940771",
  github: "https://github.com/OMOAKIN1-devburn",
  linkedin: "https://www.linkedin.com/in/omoakin1",
  photo: "/me.jpg",
  photoAlt: "Portrait of Olamide Akinola",
  resume: "/Olamide_Akinola_CV.pdf",

  headline: "Full-Stack Developer",
  subheadline: "Building Practical Web Applications",
  lead: "React and TypeScript on the front end, Flask and PostgreSQL behind it, and Three.js when a project needs 3D.",

  nowBuilding: {
    label: "the Flask API behind this contact form",
    detail: "my first Python, Flask and SQL backend",
  } as { label: string; detail: string } | null,
};

export const availability: { status: string; text: string } | null = {
  status: "Open to opportunities",
  text: "Open to full-stack roles and freelance projects. Feel free to reach me via email, WhatsApp or LinkedIn.",
};

export const about: string[] = [
  "I build web applications from the interface to the database. On the front end that means React, TypeScript and Tailwind CSS; behind it, Python with Flask and PostgreSQL; and when a project needs 3D in the browser, Three.js with React Three Fiber.",
  "My projects include the Wildlife Anatomy Museum, an interactive 3D anatomy explorer, FlowSpace, a productivity dashboard, and smaller JavaScript apps such as a world clock and a quiz. I am now building up my backend skills with Python, Flask and SQL, starting with the API behind this site's contact form.",
];

export const techGroups: TechGroup[] = [
  {
    title: "Frontend",
    items: [
      { name: "HTML5", fa: "fa-brands fa-html5" },
      { name: "CSS3", fa: "fa-brands fa-css3-alt" },
      { name: "JavaScript", fa: "fa-brands fa-js" },
      { name: "TypeScript", si: SiTypescript },
      { name: "React", fa: "fa-brands fa-react" },
      { name: "Next.js", si: SiNextdotjs },
      { name: "Tailwind CSS", si: SiTailwindcss },
      { name: "Bootstrap", fa: "fa-brands fa-bootstrap" },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Python", fa: "fa-brands fa-python" },
      { name: "Flask", si: SiFlask },
      { name: "REST APIs", fa: "fa-solid fa-plug" },
    ],
  },
  {
    title: "Databases",
    items: [
      { name: "SQL", fa: "fa-solid fa-database" },
      { name: "PostgreSQL", si: SiPostgresql },
    ],
  },
  {
    title: "3D development",
    items: [
      { name: "Three.js", si: SiThreedotjs },
      { name: "React Three Fiber", fa: "fa-solid fa-cubes" },
      { name: "Drei", fa: "fa-solid fa-cube" },
    ],
  },
  {
    title: "Tools",
    items: [
      { name: "Vite", si: SiVite },
      { name: "Git", fa: "fa-brands fa-git-alt" },
      { name: "GitHub", fa: "fa-brands fa-github" },
      { name: "VS Code", fa: "fa-solid fa-laptop-code" },
      { name: "Font Awesome", si: SiFontawesome },
    ],
  },
];

export const projects: Project[] = [
  {
    id: "wildlife-anatomy-museum",
    title: "Wildlife Anatomy Museum",
    summary:
      "An interactive 3D explorer for animal and human specimens. Visitors rotate and zoom each model, tap body parts such as the head or mane to read short explanations, and search ten species by habitat. Each profile covers overview, adaptations, facts, habitat, range, diet and movement.",
    tech: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Three.js",
      "React Three Fiber",
      "Drei",
    ],
    status: "Live on Netlify",
    image: "/projects/anatomy-explorer.png",
    imageAlt:
      "Wildlife Anatomy Museum showing a 3D lion with its head labelled",
    github: "https://github.com/OMOAKIN1-devburn/Anatomy-Explorer",
    live: "https://wildlife-anatomy-museum.netlify.app/",
  },
  {
    id: "flowspace",
    title: "FlowSpace",
    summary:
      "A browser-based productivity dashboard for planning the day. Tasks carry a category, priority, due date and time, and move from To do to In progress to Completed. It also has a focus and short-break timer, a daily goal, a seven-day activity view, colour themes and adjustable text size.",
    tech: ["HTML5", "CSS3", "JavaScript", "Vite"],
    status: "Live on GitHub Pages",
    image: "/projects/flowspace.png",
    imageAlt:
      "FlowSpace dashboard showing a task board with To do, In progress and Completed columns",
    github: "https://github.com/OMOAKIN1-devburn/FlowSpace",
    live: "https://omoakin1-devburn.github.io/FlowSpace",
  },
  {
    id: "world-clock",
    title: "Digital World Clock",
    summary:
      "A world clock that shows your local time and the current time in cities such as Lagos, London, New York and Tokyo. You can search for a city, add your own, switch between 12-hour and 24-hour time, and change the theme.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    image: "/projects/world-clock.png",
    imageAlt: "World clock showing local time and a city selector",
    github: "https://github.com/OMOAKIN1-devburn/digital-clock",
  },
  {
    id: "quiz-app",
    title: "Interactive Quiz Application",
    summary:
      "A ten-question quiz with a countdown on every question, instant right-or-wrong feedback, automatic scoring and a progress bar.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    image: "/projects/quiz-app.png",
    imageAlt:
      "Quiz question with the correct answer highlighted green and a wrong answer red",
    github: "https://github.com/OMOAKIN1-devburn/quiz-app",
  },
];

// Add this only after you have sent yourself a real test email from the form.
export const backendProjects: Project[] = [
  {
    id: "portfolio-contact-api",
    title: "Portfolio contact API",
    summary:
      "A Flask API behind this site's contact form. It validates each message, limits repeat requests, saves it to a SQL database and emails it to me.",
    tech: ["Python", "Flask", "SQLAlchemy", "SMTP"],
    github: "https://github.com/OMOAKIN1-devburn/portfolio-website",
  },
];

export const education: Entry[] = [
  {
    title: "B.Eng. Metallurgical and Materials Engineering",
    place: "Federal University of Technology, Akure (FUTA)",
    period: "2021 - 2026",
    details:
      "Final-year project: Development and Characterisation of Zinc-Copper Alloys for Biomedical Applications.",
  },
];

export const experience: Entry[] = [
  {
    title: "Engineering Intern",
    place: "Choppee Industrial Limited",
    period: "Jun 2025 - Nov 2025",
    details:
      "Helped organise records and work processes, followed operational procedures and supported maintenance troubleshooting.",
  },
];

/* ---------- Dev-only checklist (printed in the browser console, never on the page) ---------- */
export function missingContent(): string[] {
  const out: string[] = [];
  if (!site.name) out.push("site.name");
  if (!site.email) out.push("site.email");
  if (!site.github) out.push("site.github");
  if (!site.linkedin) out.push("site.linkedin");
  if (!site.photo) out.push("site.photo (a real photo in /public)");
  projects.forEach((p) => {
    if (!p.image) out.push(`${p.title}: real screenshot (image)`);
    if (!p.github && !p.live) out.push(`${p.title}: GitHub or live link`);
  });
  if (!backendProjects.length)
    out.push("backendProjects (section stays hidden until you add one)");
  if (!education.length) out.push("education (section stays hidden)");
  if (!experience.length) out.push("experience (section stays hidden)");
  return out;
}
