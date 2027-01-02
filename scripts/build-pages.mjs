/* ==========================================================================
   build-pages — renders every project in content/projects.mjs to /work/*.html
   and the project library to /work/index.html.
   Run: npm run pages   (also part of npm run build)
   No dependencies. Output is plain static HTML that uses css/home.css (shared
   with the homepage), css/work.css and js/work.js.
   ========================================================================== */
import { writeFileSync, readFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { PROJECTS, LISTING, AREAS, COLORS, NAMES, HERO_STAT } from '../content/projects.mjs';
import { img, pending, slot, NI, DRAFTS } from './components.mjs';

const ROOT = new URL('../', import.meta.url);
const OUT = new URL('work/', ROOT);
/* Windows checkouts use CRLF line endings; read every file the same way on all systems. */
const read = (f) => readFileSync(new URL(f, ROOT), 'utf8').replace(/\r\n/g, '\n');

/* Version tag: changes whenever a style or script does, so browsers fetch the new file. */
const V = createHash('md5')
  .update(['css/home.css', 'css/work.css', 'js/home.js', 'js/work.js', 'js/dock.js', 'js/projects-filter.js'].map(read).join(''))
  .digest('hex').slice(0, 8);

/* ---------- Chapters ---------------------------------------------------- */
const CHAPTERS = [
  ['overview', 'Overview'],
  ['context', 'Business context'],
  ['users', 'Users & workflow'],
  ['problem', 'Problem definition'],
  ['strategy', 'Product strategy & UX decisions'],
  ['architecture', 'User journeys & architecture'],
  ['exploration', 'Wireframes & exploration'],
  ['interface', 'Final interface'],
  ['system', 'Design system'],
  ['outcomes', 'Outcomes & lessons'],
];
const CONCEPT_TITLES = {
  problem: 'Business problem',
  strategy: 'Proposed solution & decisions',
  exploration: 'Interface exploration',
  interface: 'High-fidelity interfaces',
  outcomes: 'Expected benefits & next steps',
};

/* Default prompts shown when a chapter has no content yet. */
const PROMPTS = {
  overview: ['What the product does, in one paragraph.', 'Your role and contribution.'],
  context: ['The business, its goals and constraints.'],
  users: ['Who uses the product and what they are trying to get done.', 'Research you carried out (methods, participants).'],
  problem: ['What wasn’t working, for whom, and the evidence.'],
  strategy: ['Key UX decisions and the reasoning behind them.'],
  architecture: ['User journey or flow diagram.', 'Sitemap / navigation structure.'],
  exploration: ['Wireframes, sketches or directions you explored.'],
  interface: ['Final screens (desktop and mobile where relevant).'],
  system: ['Components, tokens or patterns, and how they were handed off.'],
  outcomes: ['Verified results with source and timeframe.', 'What you learned and would do differently.'],
};

const titleFor = (p, key) => p.titles?.[key] || (p.collection === 'concept' && CONCEPT_TITLES[key]) || Object.fromEntries(CHAPTERS)[key];
const bodyFor = (p, key) => p.chapters[key] || (DRAFTS ? pending(`${titleFor(p, key)}.`, PROMPTS[key]) : '');
/* Only chapters with content are shown (all of them in drafts mode), numbered in order. */
const chaptersFor = (p) => {
  const list = CHAPTERS.filter(([k]) => bodyFor(p, k).trim());
  if (!p.screensFirst) return list;
  const screens = list.find(([k]) => k === 'interface');
  return [list[0], screens, ...list.slice(1).filter((c) => c !== screens)];
};

/* Short names for the chapter strip */
const SHORT = {
  overview: 'Overview', context: 'Context', users: 'Users', problem: 'Problem', strategy: 'Decisions',
  architecture: 'Structure', exploration: 'Wireframes', interface: 'Interface', system: 'System', outcomes: 'Outcomes',
};

/* Library order: featured shipped work first, then concepts and case studies. */
const ORDERED = Object.keys(LISTING).map((slug) => PROJECTS.find((p) => p.slug === slug));
const nameOf = (p) => NAMES[p.slug] || p.title;
const lineOf = (p) => (nameOf(p) === p.subtitle ? p.title : NAMES[p.slug] ? `${p.title}, ${p.subtitle}` : p.subtitle);
const subOf = (p) => (nameOf(p) === p.subtitle ? '' : `<span>${p.subtitle}</span>`);
const colors = (p) => `--c:${COLORS[p.slug][0]};--on:${COLORS[p.slug][1]}`;
const coverImage = (p) => ({ image: p.cover.image, collage: p.cover.main, devices: p.cover.desktop, device: p.cover.screen })[p.cover.type];

/* ---------- Shared partials --------------------------------------------- */
function pageHead({ title, desc, path, type = 'website', style, theme }) {
  desc = desc.replace(/"/g, '&quot;');
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${title}</title>
  <meta name="description" content="${desc}" />
  <meta name="author" content="Saiham Hossain" />
  <link rel="canonical" href="https://saiham-hossain.vercel.app/${path}" />
  <meta name="theme-color" content="${theme}" />
  <meta property="og:type" content="${type}" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${desc}" />
  <link rel="icon" href="../assets/icons/glow.svg" type="image/svg+xml" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mona+Sans:wdth,wght@75..125,200..900&display=swap" />
  <link rel="stylesheet" href="../css/home.css?v=${V}" />
  <link rel="stylesheet" href="../css/work.css?v=${V}" />
  <!-- Content is only hidden for animation when motion is welcome, and shown again if work.js fails. -->
  <script>document.documentElement.classList.add('js'); if (!matchMedia('(prefers-reduced-motion: reduce)').matches) document.documentElement.classList.add('motion');</script>
  <script src="../js/work.js?v=${V}" defer onerror="document.documentElement.classList.remove('motion')"></script>
  <script src="../js/dock.js?v=${V}" defer onerror="document.documentElement.classList.remove('js')"></script>
</head>
<body class="page" style="${style}">
  <a href="#main" class="skip">Skip to content</a>

  <header class="top" id="top">
    <a href="../index.html" class="name">Saiham Hossain</a>
    <button class="burger" type="button" aria-expanded="false" aria-controls="top-nav" aria-label="Menu"><i aria-hidden="true"></i></button>
    <nav id="top-nav" aria-label="Primary">
      <a class="wide" href="../index.html#work">Work</a>
      <a href="./"${path === 'work/' ? ' aria-current="page"' : ''}>All projects</a>
      <a class="wide" href="../index.html#about">About</a>
      <a class="wide" href="../index.html#approach">How I work</a>
      <a class="wide" href="../assets/docs/Saiham_Hossain_Resume.pdf" target="_blank" rel="noopener">Resume<span class="sr-only"> (PDF, opens in a new tab)</span></a>
      <a href="#contact">Contact</a>
    </nav>
  </header>

${DOCK}`;
}

/* The floating menu is copied from index.html too, with its links pointed back at the homepage. */
const DOCK = read('index.html')
  .match(/  <nav class="dock"[\s\S]*?<\/nav>\n/)[0]
  .replace('href="work/"', 'href="./"')
  .replace('href="#top"', 'href="../index.html"')
  .replace(/href="#(about|approach)"/g, 'href="../index.html#$1"')
  .replace('href="assets/', 'href="../assets/');

/* The footer is copied from index.html, so both always match. */
const FOOTER = read('index.html')
  .match(/  <footer class="contact"[\s\S]*?<\/footer>\n/)[0]
  .replaceAll('href="assets/', 'href="../assets/');

/* ---------- Case study pieces ------------------------------------------- */
function cover(p) {
  const stat = HERO_STAT[p.slug];
  if (stat) return `<p class="hero-stat"><b>${stat[0]}</b> <span>${stat[1]}</span></p>`;
  const c = p.cover;
  const opts = { eager: true, sizes: '92vw' };
  if (c.type === 'devices') return `<div class="cover cover--duo">${img(c.desktop, opts)}${img(c.mobile, { sizes: '22vw' })}</div>`;
  if (c.type === 'device') return `<div class="cover cover--device">${img(c.image, opts)}</div>`;
  if (coverImage(p)) return `<div class="cover">${img(coverImage(p), opts)}</div>`;
  return DRAFTS ? slot(c.label || c.labels.join(', '), c.size || 'Phone screens') : '';
}

/* Opening summary: the same fields, in the same order, on every case study.
   Fields that are not verified are left out. Other documented facts follow. */
const SUMMARY_KEYS = [['role', 'Role'], ['team', 'Team'], ['timeline', 'Timeline'], ['challenge', 'Challenge'], ['outcome', 'Outcome']];
const COVERED = new Set(['Role', 'Company', 'Client', 'Timeline', 'Result', 'Setup']);

function facts(p) {
  const o = LISTING[p.slug].open || {};
  const text = (v) => (Array.isArray(v) ? `${v[0]} <span class="evidence evidence--${v[1]}">Assumption</span>` : v);
  const rows = SUMMARY_KEYS.filter(([k]) => o[k] || DRAFTS).map(([k, l]) => [l, o[k] ? text(o[k]) : NI, k === 'challenge' || k === 'outcome']);
  const extra = p.facts.filter(([k, v]) => !COVERED.has(k) && v !== NI && v.toLowerCase() !== LISTING[p.slug].label.toLowerCase()).map(([k, v]) => [k, v, false]);
  return `
    <section class="facts" aria-label="Project summary">
      <dl>${[...rows.filter((r) => r[2]), ...rows.filter((r) => !r[2]), ...extra].map(([k, v, big]) => `<div${big ? ' class="big-fact"' : ''} data-reveal><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
    </section>`;
}

/* Explains only the evidence labels that appear on this page. */
const LEGEND = [
  ['evidence--fact', 'Documented', 'From my resume, the shipped product, or my own prototype and concept brief.'],
  ['evidence--assumption', 'Assumption', 'A reasoned starting point, not validated with users.'],
  ['evidence--proposal', 'Concept proposal', 'A direction, not built or tested.'],
  ['evidence--assumption', 'Expected benefit', 'What the concept aims for, not measured.'],
];
function legend(html) {
  const used = LEGEND.filter(([, label]) => html.includes(`>${label}`));
  return `<details class="legend"><summary>What the labels mean</summary><ul>${used.map(([c, l, d]) => `<li><span class="evidence ${c}">${l}</span> ${d}</li>`).join('')}</ul></details>`;
}

function casePage(p) {
  const list = chaptersFor(p);
  const chapters = list.map(([k], i) => `
      <section id="${k}" class="chapter${k === 'interface' ? ' chapter--band' : ''}" aria-labelledby="${k}-h">
        <div class="chapter-head"><h2 id="${k}-h" data-reveal>${titleFor(p, k)}</h2>${i ? '' : legend(facts(p) + list.map(([c]) => bodyFor(p, c)).join(''))}</div>
        <div class="chapter-body">${bodyFor(p, k)}</div>
      </section>`).join('');
  const strip = list.length > 3
    ? `
      <nav class="doors chapters-nav" aria-label="Chapters">${list.map(([k]) => `<a href="#${k}"><span>${p.short?.[k] || SHORT[k]}</span></a>`).join('')}</nav>`
    : '';
  const next = ORDERED[(ORDERED.indexOf(p) + 1) % ORDERED.length];
  const nextImage = coverImage(next);
  const top = cover(p);
  return pageHead({
    title: `${nameOf(p)} · Saiham Hossain`, desc: `${p.status}: ${p.summary}`, path: `work/${p.slug}.html`,
    type: 'article', style: colors(p), theme: COLORS[p.slug][0],
  }) + `
  <main id="main">
    <section class="case-hero${top ? '' : ' case-hero--type'}" aria-labelledby="hero-title">
      <h1 id="hero-title">${nameOf(p)}</h1>
      <div class="case-say">
        <p class="case-line">${lineOf(p)}</p>
        <p>${p.summary}</p>
        <p class="case-act"><span class="kind">${LISTING[p.slug].label}</span>${p.live ? `<a class="btn" href="${p.live.url}" target="_blank" rel="noopener">${p.live.label}<span class="sr-only"> (opens in a new tab)</span></a>` : ''}</p>
      </div>
      ${top}
    </section>
${facts(p)}

    <div class="chapters">${chapters}${strip}
    </div>

    <a class="next" href="${next.slug}.html" style="${colors(next)}">
      <span class="next-say"><span>Next project</span><strong>${nameOf(next)}</strong>${subOf(next)}</span>
      ${nextImage ? img({ ...nextImage, alt: '' }, { sizes: '50vw' }) : ''}
    </a>
  </main>

${FOOTER}</body>
</html>
`;
}

/* ---------- Project library (/work/index.html) -------------------------- */
const TYPES = { shipped: 'Shipped', concept: 'Concepts', mobile: 'Mobile' };
const typeTokens = (m) => [m.kind === 'shipped' && 'shipped', (m.kind === 'concept' || m.kind === 'explore') && 'concept', m.mobile && 'mobile'].filter(Boolean);

function libraryPage() {
  const chip = (group, value, label, on = false) =>
    `<li><button type="button" class="chip" data-filter-group="${group}" data-filter-value="${value}" aria-pressed="${on}">${label}</button></li>`;
  const chips = (group, all, entries) => [chip(group, 'all', all, true), ...Object.entries(entries).map(([k, l]) => chip(group, k, l))].join('');
  const tiles = ORDERED.map((p, i) => {
    const m = LISTING[p.slug];
    const image = coverImage(p);
    const stat = HERO_STAT[p.slug];
    return `
        <li class="pj-row" data-type="${typeTokens(m).join(' ')}" data-areas="${m.areas.join(' ')}" style="${colors(p)}">
          <a href="${p.slug}.html">
            <span class="tile-say"><strong>${nameOf(p)}</strong>${subOf(p)}<span class="tile-kind">${m.label.toLowerCase().includes(m.org.toLowerCase()) ? m.label : `${m.label}, ${m.org}`}</span></span>
            ${image ? img({ ...image, alt: '' }, { sizes: i === ORDERED.length - 1 ? '(min-width: 600px) min(58vw, 56rem), 92vw' : '(min-width: 1100px) 32vw, (min-width: 600px) 46vw, 92vw' }) : ''}${stat ? `<b class="tile-stat" aria-hidden="true">${stat[0]}</b>` : ''}${image || stat ? '' : `<span class="tile-tags">${m.tags.join('<br />')}</span>`}
          </a>
        </li>`;
  }).join('');

  return pageHead({
    title: 'All projects · Saiham Hossain',
    desc: 'Every project by Saiham Hossain: shipped products, self-initiated concepts and UX case studies, filterable by type and problem area.',
    path: 'work/', style: '--c:#5a0008;--on:#ffffff', theme: '#5a0008',
  }).replace('</head>', `  <script src="../js/projects-filter.js?v=${V}" defer></script>\n</head>`) + `
  <main id="main">
    <section class="case-hero library-hero" aria-labelledby="hero-title">
      <h1 id="hero-title">All projects</h1>
      <div class="case-say"><p>Shipped products, self-initiated concepts and UX case studies. Filter by type or by the problem a project deals with.</p></div>
    </section>

    <section class="library" aria-label="Project list">
      <div class="filters">
        <div><h2 id="f-type">Type</h2><ul aria-labelledby="f-type">${chips('type', 'All', TYPES)}</ul></div>
        <div><h2 id="f-area">Problem area</h2><ul aria-labelledby="f-area">${chips('area', 'All areas', AREAS)}</ul></div>
        <p aria-live="polite" data-filter-count>Showing ${PROJECTS.length} of ${PROJECTS.length}</p>
      </div>
      <ul class="tiles" data-filter-list>${tiles}
      </ul>
      <p class="none" data-filter-empty hidden>No projects match both filters. Try another combination.</p>
    </section>
  </main>

${FOOTER}</body>
</html>
`;
}

/* ---------- Write ------------------------------------------------------- */
if (existsSync(OUT)) rmSync(OUT, { recursive: true });
mkdirSync(OUT, { recursive: true });
for (const p of PROJECTS) writeFileSync(new URL(`${p.slug}.html`, OUT), casePage(p));
writeFileSync(new URL('index.html', OUT), libraryPage());

/* Keep the homepage's version tags in step. */
const home = new URL('index.html', ROOT);
writeFileSync(home, readFileSync(home, 'utf8').replace(/((?:home|dock)\.(?:css|js))\?v=[a-z0-9]*/g, `$1?v=${V}`));
console.log(`pages: wrote ${PROJECTS.length} case studies and the project library to /work${DRAFTS ? ' (drafts shown)' : ''}`);
