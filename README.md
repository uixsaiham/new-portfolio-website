# Saiham Hossain — Portfolio

Static editorial portfolio: HTML, Tailwind CSS v4, GSAP/ScrollTrigger and Lenis, all self-hosted. A small Node script generates the project pages from one data file. There is no framework and no runtime build, so the output is plain HTML.

## Commands
- `npm install`: installs Tailwind, GSAP and Lenis.
- `npm run build`: copies vendor JS, generates `work/*.html`, then builds `css/styles.css`.
- `npm run pages`: regenerates the project pages only.
- `npm run dev`: rebuilds the CSS on every change.
- Preview: run `python3 -m http.server 4321 --bind 127.0.0.1`, then open http://127.0.0.1:4321.

## Structure
- `index.html`: the homepage, hand-authored. Sections in order:
  - Hero
  - (01) Introduction
  - (02) Selected Work
  - (03) Product Solutions (dark): the homepage entry point to the concept pages
  - (04) Expertise (accordion)
  - (05) Approach
  - (06) AI-Assisted Build (dark): design-to-front-end workflow
  - (07) Experience
  - (08) About
  - (09) Contact
- `content/projects.mjs`: **all project content.** It holds 16 projects in three collections (professional, concept, mobile), plus the image records.
- `scripts/components.mjs`: HTML helpers:
  - evidence blocks: `fact`, `prototype`, `brief`, `assumption`, `proposal`, `expected`
  - `pending` blocks for `[NEEDS INPUT]`
  - visual helpers: `figure`, `phone`, `devices`, `flow`, `pipeline`, `ia`, `personas`, `stat`
- `scripts/build-pages.mjs`: writes `work/<slug>.html` using one of four layouts (`index`, `split`, `centered`, `dark`). **The `work/` folder is wiped and regenerated on every build, so never edit `work/` by hand.**
- `css/input.css`: design tokens (`@theme`) and component classes. Edit this file, never `styles.css`.
- `js/main.js`: sets up Lenis and starts everything.
- `js/navigation.js`: sticky header, the dark-section header, smooth anchors, active section, chapter TOC, mobile menu, Dhaka clock.
- `js/animations.js`: hero sequence, word reveal, scroll reveals, image masks, process rules, connector lines (`[data-connect]`) and depth parallax (`[data-depth]`). Everything is skipped under `prefers-reduced-motion`.

## Evidence rules
Every statement on a project page is labelled:
- **Documented**: from the resume, the shipped product, or the prototype or concept brief.
- **Assumption**: not validated.
- **Concept proposal**: not built.
- **Expected benefit**: not measured.

Concepts are always marked self-initiated, and none of them claims users or results. Never replace a `[NEEDS INPUT]` block with invented research, metrics, quotes or screenshots.

## Adding or editing a project
1. Edit or add an entry in `content/projects.mjs`. Use `pending(...)` for anything you don't have yet.
2. Run `npm run build`.
3. If the project should appear on the homepage, add it to the relevant section of `index.html`.

To find everything still missing, search for `[NEEDS INPUT]` in `content/` and `index.html`.
