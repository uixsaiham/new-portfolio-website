// Adds a phone status bar (time, island, battery) above a 780px wide phone screenshot.
//   node scripts/mockups/phone.mjs screenshot.png name [text colour]   ->  screens/name.webp
// Use "auto" as the colour when the top of the page is part light, part dark: black on light, white on dark.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const [file, name, colour = '#0b0b0d'] = process.argv.slice(2);
const ink = colour === 'auto' ? '#fff' : colour;
const blend = colour === 'auto' ? 'mix-blend-mode:difference;' : '';
if (!file || !name) { console.error('Use: node scripts/mockups/phone.mjs screenshot.png name [text colour]'); process.exit(1); }
const chrome = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const dir = mkdtempSync(join(tmpdir(), 'phone-'));
const src = pathToFileURL(resolve(file)).href;
// The strip behind the status bar continues the page's own top colour.
writeFileSync(join(dir, 'x.html'), `<body style="margin:0;width:780px;height:1688px;overflow:hidden;position:relative;font:600 33px -apple-system,Inter,Arial;color:${ink}">
<div style="height:108px;overflow:hidden"><img src="${src}" style="width:780px;height:337600px;display:block"></div><img src="${src}" style="width:780px;display:block">
<span style="${blend}position:absolute;left:78px;top:37px">9:41</span><i style="position:absolute;left:275px;top:26px;width:230px;height:64px;border-radius:32px;background:#000"></i>
<svg style="${blend}position:absolute;right:56px;top:42px" width="146" height="30" fill="${ink}"><rect x="0" y="18" width="7" height="10" rx="2"/><rect x="11" y="13" width="7" height="15" rx="2"/><rect x="22" y="7" width="7" height="21" rx="2"/><rect x="33" y="1" width="7" height="27" rx="2"/><path d="M72 3c-8 0-15 3-20 8l4 4c4-4 10-7 16-7s12 3 16 7l4-4c-5-5-12-8-20-8zm0 10c-5 0-9 2-12 5l4 4c2-2 5-3 8-3s6 1 8 3l4-4c-3-3-7-5-12-5zm0 9c-2 0-4 1-5 2l5 5 5-5c-1-1-3-2-5-2z"/><rect x="101.5" y="3.500" width="38" height="22" rx="7" fill="none" stroke="${ink}" stroke-width="2.500" opacity=".45"/><rect x="105" y="7" width="31" height="15" rx="4"/><rect x="142" y="10" width="3" height="9" rx="1.500" opacity=".5"/></svg></body>`);
execFileSync(chrome, ['--headless=new', '--allow-file-access-from-files', `--user-data-dir=${join(dir, 'profile')}`, '--hide-scrollbars', '--force-device-scale-factor=1', '--window-size=780,1688', '--virtual-time-budget=2000', `--screenshot=${join(dir, 'x.png')}`, pathToFileURL(join(dir, 'x.html')).href], { stdio: 'ignore', timeout: 40000 });
const out = join(dirname(fileURLToPath(import.meta.url)), 'screens', `${name}.webp`);
execFileSync('cwebp', ['-quiet', '-q', '88', '-m', '6', join(dir, 'x.png'), '-o', out]);
console.log('done', out);
