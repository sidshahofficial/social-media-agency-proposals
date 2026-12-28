#!/usr/bin/env node
// Usage: node render_pdf.js <proposal.html> [out.pdf] [--shots]
// Renders A4 PDF with backgrounds; --shots also saves PNG screenshots of the first pages for visual QA.
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');

(async () => {
  const args = process.argv.slice(2);
  const shots = args.includes('--shots');
  const [inp, outArg] = args.filter(a => !a.startsWith('--'));
  if (!inp) { console.error('usage: render_pdf.js <in.html> [out.pdf] [--shots]'); process.exit(1); }
  const abs = path.resolve(inp);
  const out = outArg ? path.resolve(outArg) : abs.replace(/\.html?$/i, '.pdf');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 1 });
  await page.goto('file://' + abs, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts && document.fonts.ready);
  await page.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true });
  if (shots) {
    await page.emulateMedia({ media: 'print' });
    const pages = await page.$$('.page');
    const dir = path.join(path.dirname(out), 'qa-shots');
    fs.mkdirSync(dir, { recursive: true });
    for (let i = 0; i < pages.length; i++) {
      await pages[i].screenshot({ path: path.join(dir, `page-${String(i + 1).padStart(2, '0')}.png`) });
    }
    console.log(`screenshots: ${dir} (${pages.length})`);
  }
  await browser.close();
  console.log('pdf:', out);
})().catch(e => { console.error(e); process.exit(1); });
