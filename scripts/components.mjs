import { existsSync } from 'node:fs';
/* ==========================================================================
   Case-study components — small HTML helpers used by content/projects.mjs.
   Every block that states something carries an evidence label, so readers
   can tell documented facts from assumptions and concept proposals.
   ========================================================================== */

/** Image path helper: content uses paths relative to the site root. */
export const asset = (p) => `../${p}`;

/* ---------- Evidence labels ---------------------------------------------- */
const EVIDENCE = {
  fact: ['evidence--fact', 'Documented'],
  prototype: ['evidence--fact', 'Documented · in the prototype'],
  brief: ['evidence--fact', 'Documented · in my concept brief'],
  assumption: ['evidence--assumption', 'Assumption · not validated'],
  proposal: ['evidence--proposal', 'Concept proposal'],
  expected: ['evidence--assumption', 'Expected benefit · not measured'],
};

/** A labelled block of prose. kind: fact | prototype | brief | assumption | proposal | expected */
export function block(kind, html) {
  const [cls, label] = EVIDENCE[kind];
  return `<div class="prose" data-reveal>
              <p class="evidence ${cls}">${label}</p>
              ${html}
            </div>`;
}

export const fact = (html) => block('fact', html);
export const prototype = (html) => block('prototype', html);
export const brief = (html) => block('brief', html);
export const assumption = (html) => block('assumption', html);
export const proposal = (html) => block('proposal', html);
export const expected = (html) => block('expected', html);

/* ---------- Placeholders --------------------------------------------------- */
/* Placeholders are hidden on the public site. Run `DRAFTS=1 npm run pages`
   to show every [NEEDS INPUT] prompt and image slot while writing content. */
export const DRAFTS = process.env.DRAFTS === '1';
const draft = (html) => (DRAFTS ? html : '');

export const NI = '<span class="needs-input">[NEEDS INPUT]</span>';

export function pending(title, prompts = []) {
  const items = prompts.map((p) => `<li>${p}</li>`).join('');
  return draft(`<div class="cs-pending" data-reveal>
              <p><span class="needs-input">[NEEDS INPUT]</span> ${title}</p>
              ${items ? `<ul>${items}</ul>` : ''}
            </div>`);
}

export function slot(label, size) {
  return draft(`<div class="slot"><p class="slot-name">${label}</p><p><span class="needs-input">[NEEDS INPUT] ${size}</span></p></div>`);
}

/* ---------- Media ------------------------------------------------------- */
/** img: { src, src1200?, w, h, alt, position? } */
export function img(i, { sizes = '(min-width: 1024px) 70vw, 92vw', eager = false } = {}) {
  // Device renders also come 1.6 times larger, for high-density displays (scripts/mockups/render.py)
  // Listed only once rendered, so a missing file never shows as a broken image
  const xlSrc = i.src.replace('.webp', '-xl.webp');
  const hasXl = i.src.includes('/devices/') && existsSync(new URL(`../${xlSrc.replace(/^\//, '')}`, import.meta.url));
  const xl = hasXl ? `, ${asset(xlSrc)} ${Math.round(i.w * 1.6)}w` : '';
  const srcset = i.src1200 ? ` srcset="${asset(i.src1200)} 1200w, ${asset(i.src)} ${i.w}w${xl}" sizes="${sizes}"` : '';
  const loading = eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"';
  return `<img src="${asset(i.src)}"${srcset} width="${i.w}" height="${i.h}" ${loading} alt="${i.alt}" />`;
}

export function figure(i, caption) {
  return `<figure class="shot" data-reveal>
              ${img(i)}
              <figcaption>${caption}</figcaption>
            </figure>`;
}

/** A phone screen, or a placeholder in drafts mode. */
export function phone(content, caption = '') {
  if (typeof content === 'string' && content.includes('needs-input') && !DRAFTS) return '';
  const inner = typeof content === 'string' ? content : img(content, { sizes: '320px' });
  return `<figure class="shot shot--phone" data-reveal>${inner}${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`;
}

export function phoneSlot(label) {
  return `<div class="slot"><p class="slot-name">${label}</p><p><span class="needs-input">[NEEDS INPUT] Screen</span></p></div>`;
}

/** Desktop screen with a phone overlapping — a multi-device composition. */
export function devices(desktop, mobile, caption) {
  return `<figure class="shot" data-reveal>
              <div class="pair-screens">${img(desktop)}${img(mobile, { sizes: '260px' })}</div>
              <figcaption>${caption}</figcaption>
            </figure>`;
}

/* ---------- Device mockups ----------------------------------------------
   Photo-like 3D renders with transparent backgrounds, made by scripts/mockups/.
   One screen (or group) with a short plain explanation. notes: [title, text] each. */
export const scene = (image, ...notes) => `<figure class="scene" data-reveal>${img(image)}<figcaption>${notes.map(([t, d]) => `<p><strong>${t}</strong> ${d}</p>`).join('')}</figcaption></figure>`;

/** Two scenes side by side. */
export const scenes = (...items) => `<div class="scene-pair">${items.join('')}</div>`;

/* ---------- Structures -------------------------------------------------- */
const stages = (items, cls) => `<ol class="stages ${cls}" style="--n:${items.length}" data-reveal>${items.map((s, i) => `<li style="--i:${i}">${s}</li>`).join('')}</ol>`;

/** A long sequence, wrapped into rows. */
export const pipeline = (items) => stages(items, 'stages--wrap');

/** A short sequence that climbs, like "How I work" on the homepage. */
export const flow = (items) => stages(items, 'stages--climb');

/** groups: [[title, [items]]] */
export function ia(groups) {
  return `<div class="groups" data-reveal>${groups
    .map(([t, items]) => `<div><h3>${t}</h3><ul>${items.map((x) => `<li>${x}</li>`).join('')}</ul></div>`)
    .join('')}</div>`;
}

/** people: [[name, description]] */
export function personas(people) {
  return `<dl class="people" data-reveal>${people.map(([n, d]) => `<div><dt>${n}</dt><dd>${d}</dd></div>`).join('')}</dl>`;
}

/** Problem and answer, side by side. rows: [[problem, what the design does]] */
export const solve = (rows, [from, to] = ['Problem', 'Solution']) => `<dl class="solve" data-reveal>${rows.map(([q, a]) => `<div><dt><span>${from}</span>${q}</dt><dd><span>${to}</span>${a}</dd></div>`).join('')}</dl>`;

export function stat(value, label) {
  return `<p class="stat" data-reveal><b>${value}</b> <span>${label}</span></p>`;
}

export const list = (items) => `<ul>${items.map((x) => `<li>${x}</li>`).join('')}</ul>`;
export const stack = (...blocks) => blocks.filter((b) => b && b.trim()).join('');
