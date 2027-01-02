# Saiham Hossain — Portfolio

Static portfolio in plain HTML, CSS and JavaScript. A small Node script generates the project pages from one data file. There is no framework and no runtime build, so the output is plain HTML.

## Commands
- `npm install`: only needed for `npm run build` (installs Tailwind, GSAP and Lenis, which no page uses any more).
- `npm run build`: generates `work/*.html`. It also still builds the old Tailwind stylesheet, which no page uses any more.
- `npm run pages`: regenerates the project pages and refreshes the `?v=` tags on every page. Run it after editing any file in `css/`, `js/` or `content/`. It needs no installed packages.
- `DRAFTS=1 npm run pages`: same, but shows every `[NEEDS INPUT]` prompt and image slot. Placeholders are hidden on the public build, and projects without screenshots open on their name and colour instead. Run plain `npm run pages` again before publishing.
- `npm run preview`: starts the local preview at http://127.0.0.1:4321. Use this instead of `python3 -m http.server`, which lets browsers keep showing old saved copies of pages.

## Structure
- `index.html`: the homepage, hand-authored, built around one idea: **rooms**. It uses only `css/home.css` and `js/home.js` (no Tailwind, GSAP or Lenis).
  - The hero takes its colour from the portrait. Each project then fills the screen in a colour taken from that product's own interface (`.r-*` classes in `css/home.css`).
  - Rooms slide over each other as you scroll. The colour strip at the bottom shows where you are and jumps between projects. Rooms don't stack under `prefers-reduced-motion`.
  - To add a room: add an empty `.at` element with an id, an `article.room` with the matching `data-room`, a link in `.doors`, and an `.r-*` colour. Keep all four in the same order.
  - About (`#about`): the text stays in view on the left while each job passes as a colour block. Each block uses the colour of the project page it links to.
  - "How I work" (`#approach`): six process steps that climb and heat up in colour, then six areas of expertise as native `<details name="useful">` (one open at a time, no JavaScript). Each area takes its colour from an `.r-*` class.
  - Motion: `html.motion` is set in `<head>` unless the visitor prefers reduced motion. `js/home.js` feeds scroll progress to CSS (`--in`, `--cover`, `--hero`, `--read`) and reveals `.rv` blocks once. Hover and scroll styles are the last two parts of `css/home.css`.
- `archive/proof-home/`: the previous "Proof level" homepage, kept for reference. Preview it at `/archive/proof-home/`. Leave it out when publishing.
- `work/index.html`: **generated.** The project library: a colour tile for all 25 projects, with Type and Problem-area filters run by `js/projects-filter.js`. Filters can be preset from the URL, e.g. `work/?type=concept` or `work/?area=education`.
- `content/projects.mjs`: **all project content.** It holds 25 projects in three collections (professional, concept, mobile), plus the image records.
  - `COLORS` sets each project's page colour, `NAMES` the name shown on the site, and `HERO_STAT` a verified number to open on. `.more li` in `css/home.css` repeats five of these colours.
  - `LISTING` at the end of the file sets each project's type, badge label, tags, problem areas (`AREAS`) and its **opening summary** (`open`: role, team, timeline, challenge, outcome). Only verified values go there; a missing field is simply not shown.
- `outreach/`: LinkedIn headline and message templates. Leave this folder out when publishing.
- `resume/`: the editable resume (`resume.html`) and its PDF. Print it to PDF from Chrome, then copy the PDF to `assets/docs/Saiham_Hossain_Resume.pdf`. Leave this folder out when publishing.
- `briefs/`: a design brief for Scholarship, UKMC, Dependopolis, Jobify and ORBYT, each linked to its live doc, plus VITALORA. The Stylii brief is kept, but that project is no longer on the site. Leave this folder out when publishing.
- `scripts/components.mjs`: HTML helpers:
  - evidence blocks: `fact`, `prototype`, `brief`, `assumption`, `proposal`, `expected`
  - `pending` blocks for `[NEEDS INPUT]`
  - visual helpers: `figure`, `phone`, `devices`, `flow`, `pipeline`, `ia`, `personas`, `stat`, `solve` (problem beside solution)
  - device mockups: every project shows its screens in realistic 3D devices. The `device` cover opens the page, and `scene` / `scenes` place more of them with a short caption. `screensFirst: true` moves the screens up to follow the overview. RiskOS is the example to copy.
- `scripts/build-pages.mjs`: writes every `work/` page from one layout: colour hero, summary, chapters, next project, footer. The footer is copied from `index.html`, so edit it there. **The `work/` folder is wiped and regenerated on every build, so never edit `work/` by hand.**
- `css/home.css`: type, header, buttons, colour strip, footer and motion, shared by every page, plus the homepage itself. `css/work.css`: project pages and library.
- `js/work.js`: scroll reveals and the chapter strip on project pages.
- No longer used by any page: `css/input.css`, `css/styles.css`, `js/main.js`, `js/navigation.js`, `js/animations.js` and `js/vendor/`.

## Device mockups

The laptops, monitors, tablets and phones are 3D renders with the real screenshots on their screens.

1. Take the screenshots in light mode: desktop 2400×1500, tablet 1230×1770, phone 780 px wide.
2. Save them in `scripts/mockups/screens/` as WebP. For a phone, run `node scripts/mockups/phone.mjs shot.png name`, which adds the status bar. Add `auto` at the end when the top of the page is part light, part dark.
3. Add a line to `JOBS` in `scripts/mockups/render.py`, then run `python3 scripts/mockups/render.py name`. Use `--draft` first for a quick look.
4. Add the finished image to `IMG` in `content/projects.mjs`.

### Agent and student portals
The `pt-*` screens are exports of the real designs in Figma (Student Portal Redesign and Agent Portal New Design), cropped to the top 1920×1200 of each frame. They feed the `portals-*` mockups. The `portal-*` mockups are the separate concept.

### UKMC
The `uks-*` screens and mockups are the real website redesign from Figma (UKMC Website Redesign, Final Visual UI). `ukmc-pages` shows all 38 pages. The `ukmc-*` mockups are the separate timetable concept.

### Websocify
The `wsp-*` mockups are the full product concept, one post from draft to result (`scripts/mockups/concepts/websocify.mjs`). The `websocify-*` mockups are an earlier idea and are no longer shown on the site.

The extra café photos in `scripts/mockups/concepts/photos/` are from Unsplash (free licence).

### Dependopolis
The `dpo-*` screens and mockups are the real website designs from Figma (Dependopolis Brand Home page). The `dependopolis-*` mockups are the separate usability-testing concept.

### VITALORA
The `vtl-*` screens and `vitalora-*` mockups are the real website design from Figma (VITALORA, Healthcare website). `vitalora-pages` shows all 24 pages. VITALORA replaced Stylii; the `stylii-*` files are no longer shown on the site.

### Concept screens
The screens for Scholarship, UKMC, Dependopolis, Jobify, Stylii, Websocify and the agent and student portal are designed in code, one file per project in `scripts/mockups/concepts/`. After editing one, run `node scripts/mockups/concepts/shoot.mjs jobify` (any of the seven names). It captures every screen, updates the flow sheet in `assets/images/concepts/` and warns when something doesn't fit. Then render the mockups again with `render.py`. It needs Google Chrome, `cwebp` and `playwright-core` (`PLAYWRIGHT=/folder/with/node_modules/`).

Every mockup is saved in three widths (`-1200`, normal and `-xl`), and the browser picks one to suit the display. Screens skip the denoiser so small text stays sharp.

The CRM laptop shows a very dense dashboard, so it gets one more step: `node scripts/mockups/sharpen.mjs bhe-crm-hero`, run after `render.py`. It sharpens the smaller widths and adds a `-1600` one.

This needs [Blender 4.5](https://www.blender.org/download/lts/4-5/) and `cwebp`. Visitors only ever load the finished images.

## Evidence rules
Every statement on a project page is labelled:
- **Documented**: from the resume, the shipped product, or the prototype or concept brief.
- **Assumption**: not validated.
- **Concept proposal**: not built.
- **Expected benefit**: not measured.

Concepts are always marked self-initiated, and none of them claims users or results. Never replace a `[NEEDS INPUT]` block with invented research, metrics, quotes or screenshots.

## Adding or editing a project
1. Edit or add an entry in `content/projects.mjs`. Use `pending(...)` for anything you don't have yet.
2. Run `npm run pages`.
3. If the project should appear on the homepage, add it to the relevant section of `index.html`.

To find everything still missing, search for `[NEEDS INPUT]` in `content/` and `index.html`.

Jobify: the `jbr-*` screens and `assets/images/jobify-screens*` come from the team's Figma file (exported at 3x, one screen per frame). The `cx-jb-*` screens are the later self-initiated concept. Survey figures use the charts in that file, which show 76 answers.

Beyond Transactions: `bt-*` and `btn-*` screens come from the bKash Figma file. `btn-real` is the live app with private details blurred in Figma; the other live-app captures there still show some names, so they are not used. Go Home & Earn: `ghn-*` screens come from the "Night Route" components page. The older `gh-*` screens are no longer used.
