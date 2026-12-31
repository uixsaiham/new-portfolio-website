/* Sharper exports for mockups whose screen is full of small text.

     node scripts/mockups/sharpen.mjs bhe-crm-hero

   Run it after render.py. It rebuilds the smaller widths from the -xl render, sharpened for the size they are
   shown at, and adds a -1600 width. Needs `sharp`: npm install --no-save sharp, or SHARP=/folder/with/node_modules/ */
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const sharp = createRequire(process.env.SHARP || import.meta.url)('sharp');
const dir = fileURLToPath(new URL('../../assets/images/devices/', import.meta.url));
const names = process.argv.slice(2);
if (!names.length) throw new Error('Name at least one mockup, e.g. bhe-crm-hero');

await Promise.all(names.flatMap((name) => [['-1200', 1200], ['-1600', 1600], ['', 2400]].map(async ([suffix, width]) => {
  await sharp(`${dir}${name}-xl.webp`)
    .resize(width, null, { kernel: 'lanczos3' })
    .sharpen({ sigma: 0.7, m1: 0.4, m2: 2 })
    .webp({ quality: 92, smartSubsample: true, effort: 6 })
    .toFile(`${dir}${name}${suffix}.webp`);
  console.log('done', `${name}${suffix}`);
})));
