// Turns the concept screens into images: node scripts/mockups/concepts/shoot.mjs [project ...]
//   PNGs for review go to $OUT (default: a temp folder), mockup screens to ../screens/, flow sheets and covers to assets/images/concepts/.
//   Needs Google Chrome, cwebp and playwright-core (PLAYWRIGHT=/folder/with/node_modules/).
import { execFile } from 'node:child_process';
import { mkdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { BASE } from './kit.mjs';
const { chromium } = createRequire(process.env.PLAYWRIGHT || import.meta.url)('playwright-core');
const run = promisify(execFile);
const HERE = fileURLToPath(new URL('.', import.meta.url));
const OUT = process.env.OUT || join(tmpdir(), 'concept-screens');
const SCREENS = join(HERE, '../screens'); const CONCEPTS = join(HERE, '../../../assets/images/concepts');
mkdirSync(OUT, { recursive: true });
const SIZE = { phone: [390, 790], desk: [1200, 750], tab: [615, 885] };
const names = process.argv.slice(2).length ? process.argv.slice(2) : ['scholarship', 'jobify', 'stylii', 'ukmc', 'dependopolis', 'portal', 'websocify'];
const browser = await chromium.launch({ executablePath: process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
const page = (font, css, body) => `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${font.replace(/ /g, '+')}:wght@400;500;600;700&display=block"><style>${BASE}${css}</style><style>:root{--font:"${font}"}</style>${body}`;
const webp = (src, out, w) => run('cwebp', ['-quiet', '-q', '90', '-m', '6', '-sharp_yuv', ...(w ? ['-resize', String(w), '0'] : []), src, '-o', out]);
async function shot(html, w, h, out, name) {
  const p = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
  await p.setContent(html, { waitUntil: 'load', timeout: 20000 });
  await p.evaluate(() => document.fonts.ready);
  const bad = await p.evaluate(() => {
    const root = document.body.firstElementChild; const r = root.getBoundingClientRect(); const out = [];
    if (root.scrollHeight > root.clientHeight + 1) out.push('content is ' + (root.scrollHeight - root.clientHeight) + 'px too tall');
    if (document.fonts.size === 0) out.push('font missing');
    for (const e of root.querySelectorAll('h1,h2,p,b,a,span,div')) { const b = e.getBoundingClientRect(); if (e.children.length === 0 && (b.right > r.right + 1 || b.bottom > r.bottom + 1)) out.push('outside: ' + e.textContent.slice(0, 30)); if (e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display !== 'inline' && !e.matches('.f')) out.push('too wide: ' + e.textContent.slice(0, 30)); }
    const pushes = [...root.querySelectorAll('.push')]; for (const e of pushes) { const q = e.previousElementSibling; if (q && e.getBoundingClientRect().top - q.getBoundingClientRect().bottom < 8) out.push('tight above: ' + e.textContent.slice(0, 30)); }
    return out;
  });
  if (bad.length) console.log(name, [...new Set(bad)].slice(0, 5).join(' | '));
  await p.screenshot({ path: out }); await p.close();
}
await Promise.all(names.map(async (n) => {
  const { meta, css, screens, flow } = await import(`./${n}.mjs`);
  const file = (k) => join(OUT, `${meta.id}-${k}.png`);
  await Promise.all(Object.entries(screens).map(async ([k, [type, body]]) => {
    const [w, h] = SIZE[type];
    await shot(page(meta.font, css, `<div class="${type}">${body}</div>`), w, h, file(k), `${meta.id}-${k}`);
    if (type === 'phone') await run('node', [join(HERE, '../phone.mjs'), file(k), `cx-${meta.id}-${k}`, 'auto']);
    else await webp(file(k), join(SCREENS, `cx-${meta.id}-${k}.webp`));
  }));
  const cards = flow.map(([k, t, d], i) => { const src = 'data:image/png;base64,' + readFileSync(file(k)).toString('base64'); const alt = i === 5; return `<div class="f${alt ? ' alt' : ''}${[0, 1, 3].includes(i) ? ' j' : ''}"><div class="v"><img src="${src}" class="v-${screens[k][0]}"></div><h2>${alt ? '' : `${i + 1}. `}${t}</h2><p class="mut">${d}</p></div>`; }).join('');
  const sheet = `<style>.sheet{width:1200px;height:885px;padding:40px 42px}.sheet h1{font-size:36px;margin:4px 0 6px}.fs{display:grid;grid-template-columns:repeat(3,342px);gap:28px 45px;margin-top:26px}.f{background:#fff;border-radius:12px;padding:15px;height:315px;position:relative}.f.alt{background:none;box-shadow:none;outline:2px dashed var(--ink);outline-offset:-2px}.f.j:after{content:"";position:absolute;left:100%;top:157px;width:45px;height:3px;background:var(--ink)}.v{height:228px;border-radius:8px;background:var(--tint);display:grid;place-items:center;margin-bottom:12px}.v img{display:block;box-shadow:0 5px 16px #0003;border-radius:5px}.v img.v-phone{height:210px}.v img.v-desk{width:292px}.v img.v-tab{height:210px}</style><div class="sheet"><p class="mut" style="font-weight:600">${meta.name}</p><h1>${meta.title}</h1><p class="mut">${meta.note}</p><div class="fs">${cards}</div></div>`;
  await shot(page(meta.font, css, sheet).replace(/<\/style><style>\.sheet/, '</style><style>.sheet'), 1200, 885, file('flow'), `${meta.id}-flow`);
  await Promise.all([webp(file('flow'), join(CONCEPTS, `${meta.id}-flow.webp`)), webp(file('flow'), join(CONCEPTS, `${meta.id}-flow-1200.webp`), 1200)]);
}));
await browser.close();
console.log('done', names.join(', '), '->', OUT);
