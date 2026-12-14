# Saiham Hossain — Portfolio

Static editorial portfolio: HTML, Tailwind CSS v4, GSAP/ScrollTrigger and Lenis, all self-hosted. A small Node script generates the project pages from one data file. There is no framework and no runtime build, so the output is plain HTML.

## Commands
- `npm install`: installs Tailwind, GSAP and Lenis.
- `npm run build`: copies vendor JS, generates `work/*.html`, then builds `css/styles.css`.
- `npm run pages`: regenerates the project pages only.
- `DRAFTS=1 npm run pages`: same, but shows every `[NEEDS INPUT]` prompt and image slot. Placeholders are hidden on the public build, and projects without screenshots get a typographic cover instead. Run plain `npm run pages` again before publishing.
- `npm run dev`: rebuilds the CSS on every change.
- Preview: run `python3 -m http.server 4321 --bind 127.0.0.1`, then open http://127.0.0.1:4321.

## Structure
- `index.html`: the homepage, hand-authored. Work is ordered by strength of evidence, not by project type. Sections in order:
  - Hero
  - (01) Selected Work: the 5 strongest shipped projects, largest presentation
  - (02) More Work: the remaining professional projects as a compact list
  - (03) Concepts & Explorations (light): self-initiated work, each labelled "Self-initiated Concept" or "Product Exploration"
  - (04) Experience & About
  - (05) How I Work: six-stage process plus the Expertise accordion (the AI-assisted build notes live in its last item)
  - (06) Contact
- `work/index.html`: **generated.** The project library: all 16 projects with Type (Shipped, Concepts, Mobile) and Problem-area (CRM, Finance, Education, Operations, Fundraising) filters, run by `js/projects-filter.js`. Filters can be preset from the URL, e.g. `work/?type=concept` or `work/?area=education`.
- `content/projects.mjs`: **all project content.** It holds 16 projects in three collections (professional, concept, mobile), plus the image records.
  - `LISTING` at the end of the file sets each project's type, badge label, tags, problem areas (`AREAS`) and its **opening summary** (`open`: role, team, timeline, challenge, outcome). Only verified values go there; a missing field is simply not shown.
- `scripts/components.mjs`: HTML helpers:
  - evidence blocks: `fact`, `prototype`, `brief`, `assumption`, `proposal`, `expected`
  - `pending` blocks for `[NEEDS INPUT]`
  - visual helpers: `figure`, `phone`, `devices`, `flow`, `pipeline`, `ia`, `personas`, `stat`
- `scripts/build-pages.mjs`: writes `work/<slug>.html` using one of four layouts (`index`, `split`, `centered`, `dark`), and writes the project library `work/index.html`. Every case study opens with the same summary: Project, Role, Team, Timeline, Challenge, Outcome. **The `work/` folder is wiped and regenerated on every build, so never edit `work/` by hand.**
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
