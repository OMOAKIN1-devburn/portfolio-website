# Design file

Read this before changing the look. Keep new work consistent with it.

## Direction

Calm and editorial: warm paper in light mode, near-black in dark mode, one rust-orange accent.
References: oversized, confident headline and framed portrait (Krishnax); dark mode treated as a first-class theme (yusufhan.dev).
Rejected from those references: gradient headline text, invented stat numbers.

## Colours (src/index.css)

Light: bg #F1EEE8, surface #FAF8F3, ink #16181D, muted #5A5F6B, line #D8D3C8, accent #B93514
Dark: bg #121315, surface #1A1B1E, ink #ECE9E2, muted #A3A29B, line #2B2C30, accent #FF8A5C
No purple. No gradients. Accent only for buttons, links, icons and one rule.

## Type

Headings: Fraunces (variable), weight 600. Body: IBM Plex Sans. Labels, tech names, dates: IBM Plex Mono.

## Layout

- Max width 6xl, 20px side padding.
- Every section: small mono label left, content right (stacked on phones).
- Projects are large alternating rows, never a three-card row.
- Tech stack is a spec-sheet list, never a grid of tiles.
- Radius: 6px controls, 12px images, 24px portrait.

## Motion

No scroll or entrance animations. Hover colour changes only. Smooth scrolling is off for reduced-motion users.

## Content rules

- Icons are Font Awesome or logos. No emoji.
- Real photo, real screenshots, real links only. Empty fields hide their section or element.
- No testimonials, no statistics, no "built with" badges, no lorem ipsum.
- Nothing unfinished is ever visible; the dev console lists what is missing.

## Before publishing

1. Console warning list (npm run dev) is empty or accepted.
2. npm run shots, check every image in /screenshots.
3. Click every nav link, button, theme toggle; send a test message.
