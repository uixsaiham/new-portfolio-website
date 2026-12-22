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
  return `<div class="ev-block" data-reveal>
              <p class="evidence ${cls}">${label}</p>
              <div class="cs-body">${html}</div>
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
              ${items ? `<ul class="mt-2 list-disc pl-5 space-y-1">${items}</ul>` : ''}
            </div>`);
}

export function slot(label, size, aspect = 'aspect-[16/10]') {
  return draft(`<div class="frame ${aspect}" data-mask>
              <div class="slot"><div><p class="slot-name !text-[clamp(1.75rem,1rem+2.4vw,3.5rem)]">${label}</p><p class="mt-3"><span class="needs-input">[NEEDS INPUT] ${size}</span></p></div></div>
            </div>`);
}

/* ---------- Media ------------------------------------------------------- */
/** img: { src, src1200?, w, h, alt, position? } */
export function img(i, { sizes = '(min-width: 1024px) 70vw, 92vw', eager = false, cls = '' } = {}) {
  const srcset = i.src1200 ? ` srcset="${asset(i.src1200)} 1200w, ${asset(i.src)} ${i.w}w" sizes="${sizes}"` : '';
  const loading = eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"';
  return `<img src="${asset(i.src)}"${srcset} width="${i.w}" height="${i.h}" ${loading} alt="${i.alt}" class="${i.position || 'object-top'} ${cls}" />`;
}

export function figure(i, caption, { aspect = 'aspect-[16/10]', index = '' } = {}) {
  return `<figure class="cs-figure" data-reveal>
              <div class="frame ${aspect}" data-mask>${img(i)}</div>
              <figcaption><span class="meta">${caption}</span><span class="meta">${index}</span></figcaption>
            </figure>`;
}

/** Phone frame (CSS) holding an image or a placeholder. */
export function phone(content, caption = '') {
  if (typeof content === 'string' && content.includes('needs-input') && !DRAFTS) return '';
  const inner = typeof content === 'string' ? content : img(content, { sizes: '320px' });
  return `<figure class="phone-figure" data-reveal>
              <div class="phone"><div class="phone-screen">${inner}</div></div>
              ${caption ? `<figcaption class="meta mt-4 text-center">${caption}</figcaption>` : ''}
            </figure>`;
}

export function phoneSlot(label) {
  return `<div class="slot !p-4"><div><p class="slot-name !text-[1.6rem]">${label}</p><p class="mt-2"><span class="needs-input">[NEEDS INPUT] Screen</span></p></div></div>`;
}

/** Desktop screen with a phone overlapping — a multi-device composition. */
export function devices(desktop, mobile, caption) {
  return `<figure class="devices" data-reveal>
              <div class="frame aspect-[16/10]" data-mask>${img(desktop)}</div>
              <div class="devices-phone" data-depth><div class="phone"><div class="phone-screen">${img(mobile, { sizes: '260px' })}</div></div></div>
              <figcaption class="meta mt-4">${caption}</figcaption>
            </figure>`;
}

/* ---------- Structures -------------------------------------------------- */
export function pipeline(stages) {
  return `<ol class="pipeline mt-8 max-w-[42rem]" data-reveal>${stages.map((s) => `<li>${s}</li>`).join('')}</ol>`;
}

/** Horizontal workflow diagram with connecting lines (animated). */
export function flow(steps) {
  return `<ol class="flow" data-flow>${steps
    .map((s, i) => `<li class="flow-step"><span class="meta">${String(i + 1).padStart(2, '0')}</span><span class="flow-label">${s}</span>${i < steps.length - 1 ? '<span class="flow-line" data-connect aria-hidden="true"></span>' : ''}</li>`)
    .join('')}</ol>`;
}

/** groups: [[title, [items]]] */
export function ia(groups) {
  return `<div class="grid grid-cols-2 lg:grid-cols-${Math.min(groups.length, 4)} gap-x-[var(--gutter)] gap-y-10 mt-8" data-reveal>${groups
    .map(([t, items]) => `<div class="ia-group"><p class="meta !text-ink mb-2">${t}</p><ul>${items.map((x) => `<li>${x}</li>`).join('')}</ul></div>`)
    .join('')}</div>`;
}

/** people: [[name, description]] */
export function personas(people) {
  return `<dl class="grid sm:grid-cols-2 gap-x-[var(--gutter)] gap-y-6 mt-8" data-reveal>${people
    .map(([n, d]) => `<div class="border-t border-line pt-4"><dt class="font-serif text-[1.5rem] leading-tight">${n}</dt><dd class="text-muted mt-2">${d}</dd></div>`)
    .join('')}</dl>`;
}

export function stat(value, label) {
  return `<div class="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-x-12 gap-y-4 items-end" data-reveal>
              <p class="cs-stat-value">${value}</p>
              <p class="text-lead max-w-[26ch] pb-3">${label}</p>
            </div>`;
}

export const list = (items) => `<ul>${items.map((x) => `<li>${x}</li>`).join('')}</ul>`;
export const stack = (...blocks) => blocks.filter((b) => b && b.trim()).map((b, i) => (i ? `<div class="mt-10">${b}</div>` : b)).join('');
