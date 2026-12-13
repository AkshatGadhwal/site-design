#!/usr/bin/env node
// Screenshot a page at desktop and mobile widths and measure what the checklist needs.
// Usage: node audit.mjs <url-or-html-file> [out-dir]
// Needs Playwright: `npm i -D playwright && npx playwright install chromium`.
// To use another Chromium, set CHROME_PATH (and optionally CHROME_ARGS as a JSON array).
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const [, , target, outDir = 'design-audit'] = process.argv;
if (!target) { console.error('usage: node audit.mjs <url-or-html-file> [out-dir]'); process.exit(1); }
const url = /^https?:|^file:/.test(target) ? target : pathToFileURL(path.resolve(target)).href;
fs.mkdirSync(outDir, { recursive: true });

const launch = { headless: true };
if (process.env.CHROME_PATH) launch.executablePath = process.env.CHROME_PATH;
if (process.env.CHROME_ARGS) launch.args = JSON.parse(process.env.CHROME_ARGS);
const browser = await chromium.launch(launch);

function measure() {
  const vis = el => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity > 0; };
  const parse = c => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null;
    const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; };
  const hex = c => '#' + [c.r, c.g, c.b].map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
  const lum = c => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
    return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b); };
  const bgOf = el => { let bg = { r: 255, g: 255, b: 255, a: 1 }, image = false; const stack = [];
    for (let e = el; e; e = e.parentElement) { const s = getComputedStyle(e);
      if (s.backgroundImage !== 'none') image = true;
      const c = parse(s.backgroundColor); if (c && c.a > 0) { stack.push(c); if (c.a >= 1) break; } }
    for (let i = stack.length - 1; i >= 0; i--) { const c = stack[i];
      bg = { r: c.r * c.a + bg.r * (1 - c.a), g: c.g * c.a + bg.g * (1 - c.a), b: c.b * c.a + bg.b * (1 - c.a), a: 1 }; }
    return { bg, image }; };
  const all = [...document.querySelectorAll('body *')].filter(vis);
  const textEls = all.filter(el => [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length));
  const count = arr => Object.entries(arr.reduce((m, k) => (m[k] = (m[k] || 0) + 1, m), {})).sort((a, b) => b[1] - a[1]);
  const fontSizes = count(textEls.map(el => getComputedStyle(el).fontSize));
  const fontFamilies = count(textEls.map(el => getComputedStyle(el).fontFamily.split(',')[0].replace(/["']/g, '').trim()));
  const colors = count(textEls.map(el => 'text ' + hex(parse(getComputedStyle(el).color)))
    .concat(all.map(el => parse(getComputedStyle(el).backgroundColor)).filter(c => c && c.a > 0).map(c => 'bg ' + hex(c))));
  const radii = count(all.map(el => { const s = getComputedStyle(el); const r = parseFloat(s.borderTopLeftRadius); const h = el.getBoundingClientRect().height;
    return r > 0 && r < Math.min(h / 2 - 1, 999) ? r + 'px' : null; }).filter(Boolean));
  const leftEdges = count([...document.querySelectorAll('h1,h2')].filter(vis).map(el => Math.round(el.getBoundingClientRect().left) + 'px'));
  const containerWidths = count([...document.querySelectorAll('h1,h2')].filter(vis).map(el => {
    let e = el.parentElement; while (e && e.getBoundingClientRect().width >= innerWidth - 1) e = e.parentElement;
    for (let p = el.parentElement; p; p = p.parentElement) { const w = p.getBoundingClientRect().width; if (w < innerWidth - 1 && (!p.parentElement || p.parentElement.getBoundingClientRect().width >= innerWidth - 1)) return Math.round(w) + 'px'; }
    return 'full'; }));
  const contrastFails = [];
  for (const el of textEls) { const s = getComputedStyle(el); const fg = parse(s.color); const { bg, image } = bgOf(el);
    const size = parseFloat(s.fontSize), bold = +s.fontWeight >= 700; const large = size >= 24 || (size >= 18.66 && bold);
    const l1 = lum(fg), l2 = lum(bg); const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    if (ratio < (large ? 3 : 4.5)) contrastFails.push({ text: el.textContent.trim().slice(0, 50), ratio: +ratio.toFixed(2), fg: hex(fg), bg: hex(bg), overImage: image }); }
  const longLines = [...document.querySelectorAll('p,li,dd,blockquote')].filter(vis).map(el => {
    const s = getComputedStyle(el); const chars = Math.round(el.getBoundingClientRect().width / (parseFloat(s.fontSize) * 0.5));
    return { text: el.textContent.trim().slice(0, 50), approxChars: chars }; }).filter(x => x.approxChars > 80 && x.text.length > 80);
  const smallTargets = [...document.querySelectorAll('a,button,input,select,textarea,[role=button]')].filter(vis)
    .filter(el => !(el.tagName === 'A' && el.closest('p'))).map(el => { const r = el.getBoundingClientRect();
      return { el: el.tagName.toLowerCase(), text: (el.textContent || el.value || el.getAttribute('aria-label') || '').trim().slice(0, 30), w: Math.round(r.width), h: Math.round(r.height) }; })
    .filter(x => x.w < 44 || x.h < 44);
  const headings = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(h => +h.tagName[1]);
  const skips = headings.filter((l, i) => i > 0 && l > headings[i - 1] + 1).length;
  return {
    fontSizes, fontFamilies, colors, radii, leftEdges, containerWidths,
    contrastFails, longLines, smallTargets,
    horizontalOverflow: document.documentElement.scrollWidth > innerWidth + 1,
    headings: { h1Count: headings.filter(l => l === 1).length, skippedLevels: skips, order: headings.join(' ') },
    imagesWithoutAlt: [...document.images].filter(i => !i.hasAttribute('alt')).map(i => i.src.slice(-60)),
  };
}

const report = {};
for (const [name, width, height] of [['desktop', 1280, 900], ['mobile', 375, 812]]) {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.screenshot({ path: path.join(outDir, `${name}.png`), fullPage: true });
  report[name] = await page.evaluate(measure);
  if (name === 'mobile') {
    await page.addStyleTag({ content: 'html{filter:blur(6px)}' });
    await page.screenshot({ path: path.join(outDir, 'squint.png') });
  }
  await page.close();
}
await browser.close();
const m = report.mobile, d = report.desktop;
report.summary = {
  fontSizes: d.fontSizes.length, fontFamilies: d.fontFamilies.length, radii: d.radii.length,
  h1h2LeftEdges: d.leftEdges.length, containerWidths: d.containerWidths.length,
  contrastFails: d.contrastFails.length + m.contrastFails.length, longLines: d.longLines.length,
  smallTargetsMobile: m.smallTargets.length, horizontalOverflowMobile: m.horizontalOverflow,
  h1Count: d.headings.h1Count, skippedHeadingLevels: d.headings.skippedLevels, imagesWithoutAlt: d.imagesWithoutAlt.length,
};
fs.writeFileSync(path.join(outDir, 'audit.json'), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report.summary, null, 2));
console.log(`screenshots and audit.json in ${outDir}/`);
