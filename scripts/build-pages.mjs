/* ==========================================================================
   build-pages — renders every project in content/projects.mjs to /work/*.html
   Run: npm run pages   (also part of npm run build)
   No dependencies. Output is plain static HTML.
   ========================================================================== */
import { writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { PROJECTS, COLLECTIONS, LISTING, AREAS } from '../content/projects.mjs';
import { img, pending, phoneSlot, NI, DRAFTS } from './components.mjs';

const OUT = new URL('../work/', import.meta.url);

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

const titleFor = (p, key) => (p.collection === 'concept' && CONCEPT_TITLES[key]) || Object.fromEntries(CHAPTERS)[key];
const bodyFor = (p, key) => p.chapters[key] || (DRAFTS ? pending(`${titleFor(p, key)}.`, PROMPTS[key]) : '');
/* Only chapters with content are shown (all of them in drafts mode), numbered in order. */
const chaptersFor = (p) => CHAPTERS.filter(([k]) => bodyFor(p, k).trim());
const num = (p, key) => String(chaptersFor(p).findIndex(([k]) => k === key) + 1).padStart(2, '0');
const pad = (n) => String(n).padStart(2, '0');

/* ---------- Shared partials --------------------------------------------- */
function head(p) {
  return pageHead({
    title: `${p.title} — ${p.subtitle} · Saiham Hossain`,
    desc: `${p.status}: ${p.summary}`,
    path: `work/${p.slug}.html`,
    type: 'article',
    base: '../',
  });
}

function pageHead({ title, desc, path, type = 'website', base }) {
  desc = desc.replace(/"/g, '&quot;');
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${title}</title>
  <meta name="description" content="${desc}" />
  <meta name="author" content="Saiham Hossain" />
  <link rel="canonical" href="https://saiham.info/${path}" />
  <meta name="theme-color" content="#F7F6F2" />
  <meta property="og:type" content="${type}" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${desc}" />
  <link rel="icon" href="${base}assets/icons/favicon.svg" type="image/svg+xml" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300..600&family=Manrope:wght@400;500&family=Instrument+Serif:ital@0;1&display=swap" />
  <link rel="stylesheet" href="${base}css/styles.css" />
  <script>
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.documentElement.classList.add('motion-ok');
    }
  </script>
</head>

<body class="bg-paper text-ink">
  <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-ink focus:text-paper focus:px-4 focus:py-2">Skip to content</a>
`;
}

/* Paths are relative to the site root; `base` is '../' for /work pages and '' for root pages. */
const NAV = [
  ['Work', 'index.html#work', 'work'],
  ['Concepts', 'index.html#concepts', 'concepts'],
  ['All projects', 'work/', 'projects'],
  ['About', 'index.html#about', 'about'],
  ['Contact', 'index.html#contact', 'contact'],
];

const anchorFor = (p) => (p.collection === 'professional' ? 'work' : 'concepts');

function header(current, base = '../') {
  const links = NAV.map(([t, h, k]) => `<li><a class="link-line" href="${base}${h}"${k === current ? ' aria-current="page"' : ''}>${t}</a></li>`).join('\n          ');
  const mobile = NAV.map(([t, h]) => `<li><a href="${base}${h}">${t}</a></li>`).join('\n        ');
  return `
  <header class="site-header" data-header>
    <div class="wrap flex h-full items-center justify-between">
      <a href="${base}index.html" class="flex items-baseline gap-2" aria-label="Saiham Hossain — home">
        <span class="font-serif text-[1.5rem] leading-none tracking-[-0.01em]">Saiham Hossain</span>
        <span class="meta hidden sm:inline">/ Product Designer</span>
      </a>
      <nav aria-label="Primary" class="relative hidden md:block">
        <ul class="flex items-center gap-6 lg:gap-8 text-[0.9375rem]">
          ${links}
          <li><a class="link-line" href="${base}assets/docs/Saiham_Hossain_Resume.pdf" target="_blank" rel="noopener">Resume <span class="arrow arrow-ne text-[0.8em]" aria-hidden="true">↗</span><span class="sr-only">(PDF, opens in a new tab)</span></a></li>
        </ul>
      </nav>
      <button type="button" class="md:hidden meta !text-current flex items-center gap-2 py-2" aria-expanded="false" aria-controls="mobile-menu" data-menu-open>
        Menu <span aria-hidden="true" class="inline-block w-5 border-t border-current"></span>
      </button>
    </div>
  </header>

  <div id="mobile-menu" class="mobile-menu md:hidden" role="dialog" aria-modal="true" aria-label="Menu" data-menu>
    <div class="wrap flex h-[var(--nav-h)] items-center justify-between">
      <span class="font-serif text-[1.5rem] leading-none">Saiham Hossain</span>
      <button type="button" class="meta !text-ink py-2" data-menu-close>Close</button>
    </div>
    <nav aria-label="Mobile" class="wrap pt-10">
      <ul class="space-y-2 font-serif text-[3.25rem] leading-[1.05]">
        ${mobile}
        <li><a href="${base}assets/docs/Saiham_Hossain_Resume.pdf" target="_blank" rel="noopener">Resume <span class="text-[0.6em]" aria-hidden="true">↗</span></a></li>
      </ul>
      <p class="meta mt-16">saiham.info21@gmail.com</p>
    </nav>
  </div>
`;
}

function footer(p) {
  const i = PROJECTS.indexOf(p);
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  return `
  <section class="bg-ink text-paper pt-[var(--section-y)]" data-dark-section aria-label="Next project">
    <div class="wrap">
      <div class="flex items-baseline justify-between gap-4 border-t border-paper/30 pt-4" data-reveal>
        <span class="meta !text-paper">Next · ${COLLECTIONS[next.collection]}</span>
        <a href="./" class="meta !text-paper/70 link-line">All projects</a>
      </div>
      <a href="${next.slug}.html" class="cs-next block mt-[clamp(2.5rem,6vw,5rem)]" data-reveal>
        <span class="cs-next-title font-serif text-display">${next.title} <span class="arrow" aria-hidden="true">→</span></span>
        <span class="block text-lead text-paper/60 mt-3">${next.subtitle}</span>
      </a>
      <div class="grid-editorial gap-y-6 mt-[clamp(4rem,8vw,7rem)] border-t border-paper/20 pt-8" data-reveal>
        <p class="col-span-4 md:col-span-5 lg:col-span-6 text-lead text-paper/75">Have a product challenge worth solving?</p>
        <a href="mailto:saiham.info21@gmail.com" class="col-span-4 md:col-span-3 lg:col-start-8 lg:col-span-5 lg:justify-self-end font-serif text-[clamp(1.5rem,1rem+1.6vw,2.5rem)] link-line">saiham.info21@gmail.com</a>
      </div>
      <footer class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between py-10 mt-10">
        <p class="meta !text-paper/60">© 2026 Saiham Hossain</p>
        <p class="meta !text-paper/60">Dhaka <span data-clock>--:--</span></p>
        <a href="#top" class="meta !text-paper link-line">Back to top <span aria-hidden="true">↑</span></a>
      </footer>
    </div>
  </section>

  <script src="../js/vendor/gsap.min.js" defer></script>
  <script src="../js/vendor/ScrollTrigger.min.js" defer></script>
  <script src="../js/vendor/lenis.min.js" defer></script>
  <script src="../js/navigation.js" defer></script>
  <script src="../js/animations.js" defer></script>
  <script src="../js/main.js" defer></script>
</body>
</html>
`;
}

/* ---------- Building blocks -------------------------------------------- */
const words = (t) => t.split(' ').map((w) => `<span class="mask-word"><span>${w}</span></span>`).join(' ');

function crumb(p, dark = false) {
  const list = PROJECTS.filter((x) => x.collection === p.collection);
  const n = String(list.indexOf(p) + 1).padStart(2, '0');
  const total = String(list.length).padStart(2, '0');
  return `<p class="meta${dark ? ' !text-paper/60' : ''} flex flex-wrap gap-x-3 gap-y-1" data-hero-fade><a href="../index.html#${anchorFor(p)}" class="link-line">${COLLECTIONS[p.collection]}</a><span aria-hidden="true">/</span><span>${n} of ${total}</span><span class="status-pill${dark ? ' status-pill--dark' : ''}">${p.status}</span></p>`;
}

/* Opening summary: the same six fields, in the same order, on every case study.
   Fields that are not verified are left out. Other documented facts follow as details. */
const SUMMARY_KEYS = [['role', 'Role'], ['team', 'Team'], ['timeline', 'Timeline'], ['challenge', 'Challenge'], ['outcome', 'Outcome']];
const COVERED = new Set(['Role', 'Company', 'Client', 'Timeline', 'Result', 'Setup']);

function facts(p, dark = false) {
  const o = LISTING[p.slug].open || {};
  const dt = dark ? 'meta !text-paper/60' : 'meta';
  const ev = (v) => (Array.isArray(v) ? `${v[0]} <span class="evidence evidence--${v[1]} !text-[0.625rem] align-middle">${v[1] === 'assumption' ? 'Assumption' : v[1]}</span>` : v);
  const items = [['Project', `${p.title} — ${p.subtitle}`, ''], ...SUMMARY_KEYS.filter(([k]) => o[k]).map(([k, l]) => [l, ev(o[k]), k === 'challenge' || k === 'outcome' ? 'is-wide' : ''])];
  const extra = p.facts.filter(([k, v]) => !COVERED.has(k) && v !== NI && !(DRAFTS ? false : String(v).includes('needs-input')));
  const draftGaps = DRAFTS ? SUMMARY_KEYS.filter(([k]) => !o[k]).map(([, l]) => [l, NI, '']) : [];
  const dl = [...items, ...draftGaps].map(([k, v, c]) => `<div class="${c}"><dt class="${dt}">${k}</dt><dd>${v}</dd></div>`).join('');
  const details = extra.length
    ? `<p class="cs-details meta${dark ? ' !text-paper/60' : ''}">${extra.map(([k, v]) => `<span>${k}: <span class="${dark ? 'text-paper/85' : 'text-ink'}">${v}</span></span>`).join('')}</p>`
    : '';
  const live = p.live
    ? `<a href="${p.live.url}" target="_blank" rel="noopener" class="cs-live${dark ? ' cs-live--dark' : ''}">${p.live.label} <span class="arrow arrow-ne" aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span></a>`
    : '';
  return `<div data-hero-fade><dl class="cs-facts cs-summary${dark ? ' !border-paper/25' : ''}">${dl}</dl>${details}${live}</div>`;
}

/* A deliberate typographic cover for projects whose screenshots are not added yet. */
function typeCover(p, aspect) {
  const m = LISTING[p.slug];
  return `<div class="frame ${aspect}" data-hero-mask><div class="type-cover"><span class="meta">${m.org}</span><span class="type-cover-title">${p.title}</span><span class="type-cover-tags">${m.tags.map((t) => `<span class="tag">${t}</span>`).join('')}</span></div></div>`;
}

function cover(p, { aspect = 'aspect-[16/10] lg:aspect-[16/8]' } = {}) {
  const c = p.cover;
  if (c.type === 'image') return `<div class="frame ${aspect}" data-hero-mask>${img(c.image, { eager: true, sizes: '(min-width: 1440px) 1312px, 92vw' })}</div>`;
  // Typographic covers stay shorter than image covers so they don't read as empty frames.
  if ((c.type === 'slot' || c.type === 'phones') && !DRAFTS) return typeCover(p, c.aspect || 'aspect-[16/9] lg:aspect-[16/6]');
  if (c.type === 'slot') return `<div class="frame ${c.aspect || aspect}" data-hero-mask><div class="slot"><div><p class="slot-name">${c.label}</p><p class="mt-3"><span class="needs-input">[NEEDS INPUT] ${c.size}</span></p></div></div></div>`;
  if (c.type === 'collage')
    return `<div class="collage" data-hero-mask>
          <div class="frame aspect-[16/10]">${img(c.main, { eager: true, sizes: '(min-width: 1440px) 1100px, 92vw' })}</div>
          <div class="collage-inset" data-depth><div class="frame aspect-[16/11]">${img(c.inset, { sizes: '40vw' })}</div></div>
        </div>`;
  if (c.type === 'devices')
    return `<div class="devices devices--hero" data-hero-mask>
          <div class="frame aspect-[16/10]">${img(c.desktop, { eager: true, sizes: '(min-width: 1440px) 1312px, 92vw' })}</div>
          <div class="devices-phone" data-depth><div class="phone"><div class="phone-screen">${img(c.mobile, { sizes: '260px' })}</div></div></div>
        </div>`;
  if (c.type === 'phones')
    return `<div class="phones-row" data-hero-mask>${c.labels.map((l) => `<div class="phone"><div class="phone-screen">${phoneSlot(l)}</div></div>`).join('')}</div>`;
  return '';
}

const legend = (dark = false) => `
        <div class="evidence-legend${dark ? ' evidence-legend--dark' : ''}" data-reveal>
          <p class="meta">How to read this page</p>
          <ul>
            <li><span class="evidence evidence--fact">Documented</span> From my resume, the shipped product, or my own prototype and concept brief.</li>
            <li><span class="evidence evidence--assumption">Assumption</span> A reasoned starting point, not validated with users.</li>
            <li><span class="evidence evidence--proposal">Concept proposal</span> A direction, not built or tested.</li>
            <li><span class="evidence evidence--assumption">Expected benefit</span> What the concept aims for, not measured.</li>${DRAFTS ? `
            <li><span class="needs-input">[NEEDS INPUT]</span> Content still to be added.</li>` : ''}
          </ul>
        </div>`;

/* ---------- Layouts ----------------------------------------------------- */
// 1 · index — full-bleed cover + sticky chapter index
function layoutIndex(p) {
  const toc = chaptersFor(p).map(([k]) => `<li><a href="#${k}"><span class="cs-toc-dot" aria-hidden="true"></span><span class="meta !text-current w-6">${num(p, k)}</span>${titleFor(p, k)}</a></li>`).join('');
  const chapters = chaptersFor(p).map(([k]) => `
          <section id="${k}" class="cs-chapter first:border-t-0 first:pt-0" aria-labelledby="${k}-h">
            <p class="meta" data-reveal>${num(p, k)}</p>
            <h2 id="${k}-h" class="cs-chapter-title mt-3 mb-8" data-reveal>${titleFor(p, k)}</h2>
            ${bodyFor(p, k)}
          </section>`).join('');
  return `
  <main id="main">
    <section id="top" class="pt-[calc(var(--nav-h)+clamp(2rem,5vw,4rem))]" aria-labelledby="hero-title">
      <div class="wrap">
        ${crumb(p)}
        <div class="grid-editorial gap-y-8 mt-8">
          <h1 id="hero-title" class="col-span-4 md:col-span-8 lg:col-span-7 font-serif text-display">${words(p.title)}<span class="block text-muted text-[0.42em] leading-[1.1] mt-3">${words(p.subtitle)}</span></h1>
          <p class="col-span-4 md:col-span-6 lg:col-start-9 lg:col-span-4 self-end text-lead text-ink/80" data-hero-fade>${p.summary}</p>
        </div>
        <div class="mt-12">${facts(p)}</div>
      </div>
      <div class="wrap mt-[clamp(2.5rem,5vw,4rem)]">${cover(p)}</div>
    </section>
    <div class="wrap grid-editorial pt-[clamp(4rem,8vw,7rem)] pb-[var(--section-y)]">
      <nav class="hidden lg:block lg:col-span-3" aria-label="Chapters">
        <ol class="cs-toc sticky top-[calc(var(--nav-h)+2rem)] text-[0.9375rem]" data-toc>${toc}</ol>
      </nav>
      <div class="col-span-4 md:col-span-8 lg:col-start-4 lg:col-span-9 lg:pl-[clamp(0rem,3vw,3rem)]">${legend()}${chapters}
      </div>
    </div>
  </main>`;
}

// 2 · split — title and cover side by side, two-column chapters
function layoutSplit(p) {
  const chapters = chaptersFor(p).map(([k]) => `
        <section id="${k}" class="cs-chapter grid-editorial gap-y-6" aria-labelledby="${k}-h">
          <div class="col-span-4 md:col-span-8 lg:col-span-4">
            <div class="lg:sticky lg:top-[calc(var(--nav-h)+2rem)]">
              <p class="meta" data-reveal>${num(p, k)} / ${pad(chaptersFor(p).length)}</p>
              <h2 id="${k}-h" class="cs-chapter-title mt-3" data-reveal>${titleFor(p, k)}</h2>
            </div>
          </div>
          <div class="col-span-4 md:col-span-8 lg:col-start-6 lg:col-span-7">${bodyFor(p, k)}</div>
        </section>`).join('');
  return `
  <main id="main">
    <section id="top" class="pt-[calc(var(--nav-h)+clamp(2rem,5vw,4rem))] pb-[clamp(3rem,6vw,5rem)]" aria-labelledby="hero-title">
      <div class="wrap grid-editorial gap-y-10">
        <div class="col-span-4 md:col-span-8 lg:col-span-6 flex flex-col">
          ${crumb(p)}
          <h1 id="hero-title" class="font-serif text-display mt-8">${words(p.title)}</h1>
          <p class="font-serif text-title text-muted mt-3" data-hero-fade>${p.subtitle}</p>
          <p class="text-lead text-ink/80 mt-6 max-w-[34ch]" data-hero-fade>${p.summary}</p>
          <div class="mt-auto pt-12">${facts(p)}</div>
        </div>
        <div class="col-span-4 md:col-span-8 lg:col-start-8 lg:col-span-5">${cover(p, { aspect: 'aspect-[4/5]' })}</div>
      </div>
    </section>
    <div class="wrap pb-[var(--section-y)]">
      <div class="grid-editorial"><div class="col-span-4 md:col-span-8 lg:col-start-6 lg:col-span-7 pb-10">${legend()}</div></div>${chapters}
    </div>
  </main>`;
}

// 3 · centered — centred title, chapter index list, oversized numerals
function layoutCentered(p) {
  const index = chaptersFor(p).map(([k]) => `<li class="border-b border-line"><a href="#${k}" class="flex items-baseline gap-4 py-3 hover:translate-x-1 transition-transform duration-500"><span class="meta w-6">${num(p, k)}</span><span>${titleFor(p, k)}</span></a></li>`).join('');
  const chapters = chaptersFor(p).map(([k]) => `
        <section id="${k}" class="cs-chapter grid-editorial gap-y-6" aria-labelledby="${k}-h">
          <p class="col-span-4 md:col-span-2 lg:col-span-3 font-serif text-[clamp(4rem,2rem+6vw,8rem)] leading-[0.85] text-line" aria-hidden="true" data-reveal>${num(p, k)}</p>
          <div class="col-span-4 md:col-span-6 lg:col-start-4 lg:col-span-8">
            <h2 id="${k}-h" class="cs-chapter-title mb-8" data-reveal>${titleFor(p, k)}</h2>
            ${bodyFor(p, k)}
          </div>
        </section>`).join('');
  return `
  <main id="main">
    <section id="top" class="pt-[calc(var(--nav-h)+clamp(2.5rem,6vw,5rem))]" aria-labelledby="hero-title">
      <div class="wrap text-center flex flex-col items-center">
        ${crumb(p)}
        <h1 id="hero-title" class="font-serif text-display mt-8 max-w-[14ch]">${words(p.title)}</h1>
        <p class="font-serif text-title text-muted mt-3" data-hero-fade>${p.subtitle}</p>
        <p class="text-lead text-ink/80 mt-6 max-w-[40ch]" data-hero-fade>${p.summary}</p>
      </div>
      <div class="wrap mt-12">${facts(p)}</div>
      <div class="wrap mt-[clamp(2.5rem,5vw,4rem)]">${cover(p, { aspect: 'aspect-[16/10] lg:aspect-[16/7]' })}</div>
    </section>
    <div class="wrap grid-editorial gap-y-10 pt-[clamp(4rem,8vw,7rem)]">
      <p class="meta col-span-4 md:col-span-2 lg:col-span-3 pt-3" data-reveal>In this ${p.collection === 'concept' ? 'concept' : 'project'}</p>
      <ol class="col-span-4 md:col-span-6 lg:col-start-4 lg:col-span-8 grid sm:grid-cols-2 gap-x-[var(--gutter)] border-t border-line" data-reveal>${index}</ol>
      <div class="col-span-4 md:col-span-8 lg:col-start-4 lg:col-span-8">${legend()}</div>
    </div>
    <div class="wrap pt-[clamp(3rem,6vw,5rem)] pb-[var(--section-y)]">${chapters}
    </div>
  </main>`;
}

// 4 · dark — dark hero with oversized title, wide chapter headings
function layoutDark(p) {
  const chapters = chaptersFor(p).map(([k]) => `
        <section id="${k}" class="cs-chapter" aria-labelledby="${k}-h">
          <div class="flex items-baseline justify-between gap-6" data-reveal>
            <h2 id="${k}-h" class="cs-chapter-title">${titleFor(p, k)}</h2>
            <span class="meta">${num(p, k)}</span>
          </div>
          <div class="grid-editorial mt-10">
            <div class="col-span-4 md:col-start-2 md:col-span-7 lg:col-start-5 lg:col-span-8">${bodyFor(p, k)}</div>
          </div>
        </section>`).join('');
  return `
  <main id="main">
    <section id="top" class="bg-ink text-paper pt-[calc(var(--nav-h)+clamp(2.5rem,6vw,5rem))] pb-[clamp(3rem,6vw,5rem)]" data-dark-section aria-labelledby="hero-title">
      <div class="wrap">
        ${crumb(p, true)}
        <h1 id="hero-title" class="font-serif text-[clamp(4rem,1rem+11vw,12.5rem)] leading-[0.88] tracking-[-0.03em] mt-8">${words(p.title)}</h1>
        <div class="grid-editorial gap-y-10 mt-10">
          <div class="col-span-4 md:col-span-6 lg:col-span-5">
            <p class="font-serif text-title text-paper/70" data-hero-fade>${p.subtitle}</p>
            <p class="text-lead text-paper/75 mt-4" data-hero-fade>${p.summary}</p>
          </div>
          <div class="col-span-4 md:col-span-8 lg:col-start-7 lg:col-span-6">${facts(p, true)}</div>
        </div>
        <div class="mt-[clamp(3rem,6vw,5rem)]">${cover(p)}</div>
      </div>
    </section>
    <div class="wrap pb-[var(--section-y)]">
      <div class="grid-editorial pt-[clamp(3rem,6vw,5rem)]"><div class="col-span-4 md:col-start-2 md:col-span-7 lg:col-start-5 lg:col-span-8">${legend()}</div></div>${chapters}
    </div>
  </main>`;
}

const LAYOUTS = { index: layoutIndex, split: layoutSplit, centered: layoutCentered, dark: layoutDark };

/* ---------- Project library (/work/index.html) -------------------------- */
const TYPES = { shipped: 'Shipped', concept: 'Concepts', mobile: 'Mobile' };
const typeTokens = (m) => [m.kind === 'shipped' && 'shipped', (m.kind === 'concept' || m.kind === 'explore') && 'concept', m.mobile && 'mobile'].filter(Boolean);

function libraryPage() {
  const chip = (group, value, label, on = false) =>
    `<li><button type="button" class="pj-chip" data-filter-group="${group}" data-filter-value="${value}" aria-pressed="${on}">${label}</button></li>`;
  const typeChips = [chip('type', 'all', 'All', true), ...Object.entries(TYPES).map(([k, l]) => chip('type', k, l))].join('');
  const areaChips = [chip('area', 'all', 'All areas', true), ...Object.entries(AREAS).map(([k, l]) => chip('area', k, l))].join('');

  // Same order as LISTING: featured shipped work first, then concepts and case studies.
  const ordered = Object.keys(LISTING).map((slug) => PROJECTS.find((p) => p.slug === slug));
  const rows = ordered.map((p, i) => {
    const m = LISTING[p.slug];
    return `
          <li class="pj-row" data-type="${typeTokens(m).join(' ')}" data-areas="${m.areas.join(' ')}">
            <a href="${p.slug}.html">
              <span class="meta">${pad(i + 1)}</span>
              <span class="pj-main">
                <span class="pj-title">${p.title}</span>
                <span class="pj-sub">${p.subtitle}</span>
              </span>
              <span class="pj-meta">
                <span class="meta !text-ink">${m.org}</span>
                <span class="pj-tags">${m.tags.map((t) => `<span class="tag">${t}</span>`).join('')}</span>
              </span>
              <span class="pj-kind pj-kind--${m.kind}">${m.label}</span>
              <span class="arrow" aria-hidden="true">→</span>
            </a>
          </li>`;
  }).join('');

  const html = pageHead({
    title: 'All projects · Saiham Hossain',
    desc: 'Every project by Saiham Hossain: shipped products, self-initiated concepts and UX case studies, filterable by type and problem area.',
    path: 'work/',
    base: '../',
  }) + header('projects') + `
  <main id="main">
    <section id="top" class="pt-[calc(var(--nav-h)+clamp(2.5rem,6vw,5rem))] pb-[var(--section-y)]" aria-labelledby="hero-title">
      <div class="wrap">
        <div class="section-head" data-hero-fade>
          <span class="meta !text-ink">Index</span>
          <span class="meta !text-ink">Project library</span>
          <span class="meta">(${pad(PROJECTS.length)})</span>
        </div>
        <div class="grid-editorial gap-y-6 mt-10">
          <h1 id="hero-title" class="col-span-4 md:col-span-8 lg:col-span-7 font-serif text-display">${words('All projects')}</h1>
          <p class="col-span-4 md:col-span-6 lg:col-start-9 lg:col-span-4 self-end text-lead text-ink/80" data-hero-fade>Shipped products, self-initiated concepts and UX case studies. Filter by type or by the problem a project deals with.</p>
        </div>

        <div class="pj-filters mt-[clamp(3rem,6vw,5rem)]" data-filters data-hero-fade>
          <div>
            <p class="meta" id="f-type">Type</p>
            <ul class="pj-chips" aria-labelledby="f-type">${typeChips}</ul>
          </div>
          <div>
            <p class="meta" id="f-area">Problem area</p>
            <ul class="pj-chips" aria-labelledby="f-area">${areaChips}</ul>
          </div>
        </div>
        <p class="meta mt-8" aria-live="polite" data-filter-count>Showing ${PROJECTS.length} of ${PROJECTS.length}</p>

        <ul class="pj-list mt-4" data-filter-list>${rows}
        </ul>
        <p class="text-muted mt-8" data-filter-empty hidden>No projects match both filters. Try another combination.</p>
      </div>
    </section>

    <section class="bg-ink text-paper pt-[var(--section-y)]" data-dark-section aria-label="Contact">
      <div class="wrap">
        <div class="grid-editorial gap-y-6 border-t border-paper/20 pt-8">
          <p class="col-span-4 md:col-span-5 lg:col-span-6 text-lead text-paper/75">Have a product challenge worth solving?</p>
          <a href="mailto:saiham.info21@gmail.com" class="col-span-4 md:col-span-3 lg:col-start-8 lg:col-span-5 lg:justify-self-end font-serif text-[clamp(1.5rem,1rem+1.6vw,2.5rem)] link-line">saiham.info21@gmail.com</a>
        </div>
        <footer class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between py-10 mt-10">
          <p class="meta !text-paper/60">© 2026 Saiham Hossain</p>
          <p class="meta !text-paper/60">Dhaka <span data-clock>--:--</span></p>
          <a href="#top" class="meta !text-paper link-line">Back to top <span aria-hidden="true">↑</span></a>
        </footer>
      </div>
    </section>
  </main>

  <script src="../js/vendor/gsap.min.js" defer></script>
  <script src="../js/vendor/ScrollTrigger.min.js" defer></script>
  <script src="../js/vendor/lenis.min.js" defer></script>
  <script src="../js/navigation.js" defer></script>
  <script src="../js/animations.js" defer></script>
  <script src="../js/projects-filter.js" defer></script>
  <script src="../js/main.js" defer></script>
</body>
</html>
`;
  writeFileSync(new URL('index.html', OUT), html);
}

/* ---------- Write ------------------------------------------------------- */
if (existsSync(OUT)) rmSync(OUT, { recursive: true });
mkdirSync(OUT, { recursive: true });
for (const p of PROJECTS) {
  const html = head(p) + header(anchorFor(p)) + LAYOUTS[p.layout](p) + footer(p);
  writeFileSync(new URL(`${p.slug}.html`, OUT), html);
}
libraryPage();
console.log(`pages: wrote ${PROJECTS.length} case studies and the project library to /work${DRAFTS ? ' (drafts shown)' : ''}`);
