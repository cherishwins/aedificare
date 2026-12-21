/**
 * Every page in the three engines a reader's browser is built on, at the
 * sizes of real phones, tablets and desks: WebKit (Safari, and every browser
 * on an iPhone), Gecko (Firefox) and Chromium (Chrome, Edge, Samsung
 * Internet, Android's WebView). Written 21 Dec 2026 when the owner asked that
 * the site be "beautiful everywhere": tools/verify.cjs sweeps ten widths, but
 * in Chromium alone, and no engine but Chromium had ever drawn a page here.
 *
 *   node tools/browsers.mjs [--engines webkit,firefox,chromium] [--pages /,/the-floor]
 *                           [--out brand/browsers] [--shots] [--strict]
 *
 * Serves dist/ itself (run `npm run build` first). For each engine and each of
 * its profiles it opens every page as a phone opens it (the device's own
 * viewport, pixel ratio, touch and mobile layout where the engine emulates
 * them; Firefox emulates neither, so its phone is a phone-sized window),
 * scrolls the page through so lazy pictures load, and measures:
 *
 *   overflow   the page scrolls sideways (the document is wider than the screen)
 *   offscreen  text that runs past the screen's edge, or is cut by a box that clips,
 *              outside any scroll region
 *   fonts      either brand face not loaded (the fallback would be drawn)
 *   errors     a script error or console error on the page
 *   small      visible text under 11 CSS px (the kit's mono labels are 11)
 *   targets    links and buttons smaller than 24 by 24 CSS px (WCAG 2.2, 2.5.8)
 *
 * The first four are faults; with --strict any of them exits 1. small and
 * targets are reported, because a 24 px target may pass by its spacing, which
 * a box cannot see. --shots writes each page as tiles a screen and a half
 * tall, one CSS pixel to one image pixel, so every engine's page can be laid
 * side by side and read tile by tile.
 * Requests to any other host are answered 204, as in the sweep.
 */
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const pw = (() => { try { return require('playwright'); } catch { return require('/opt/node22/lib/node_modules/playwright'); } })();
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const arg = (n, d) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : d; };
const ENGINES = arg('--engines', 'webkit,firefox,chromium').split(',');
const OUT = arg('--out', 'brand/browsers');
const SHOTS = process.argv.includes('--shots');
const STRICT = process.argv.includes('--strict');
if (!fs.existsSync(path.join(DIST, 'index.html'))) { console.error('browsers: no dist/; run npm run build first'); process.exit(1); }

// The profiles: the phones most readers hold, the smallest still sold, a phone on its side, a tablet, a desk.
const D = pw.devices;
const PROFILES = {
  webkit: [['iphone-15-pro', D['iPhone 15 Pro']], ['iphone-se', D['iPhone SE']], ['iphone-15-pro-landscape', D['iPhone 15 Pro landscape']], ['ipad-mini', D['iPad Mini']], ['safari-1440', { ...D['Desktop Safari'], viewport: { width: 1440, height: 900 } }]],
  chromium: [['pixel-7', D['Pixel 7']], ['galaxy-s24', D['Galaxy S24']], ['galaxy-s9-320', D['Galaxy S9+']], ['chrome-1440', { ...D['Desktop Chrome'], viewport: { width: 1440, height: 900 } }]],
  // Gecko in Playwright emulates no mobile layout or touch; a phone-sized window is what Firefox draws on Android.
  firefox: [['firefox-390', { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 }], ['firefox-1440', { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 }]],
};

const { EDITIONS } = await import(pathToFileURL(path.join(ROOT, 'src/lib/editions.mjs')).href);
const { films } = await import(pathToFileURL(path.join(ROOT, 'src/lib/films.mjs')).href);
const ALL = ['/', ...EDITIONS.map((e) => e.path), ...films().map((f) => `${EDITIONS.find((e) => e.slug === f.slug).path}/film`), '/about', '/standards', '/amendments', '/404.html'];
const PAGES = arg('--pages', '') ? arg('--pages', '').split(',') : ALL;

const MIME = { html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', png: 'image/png', svg: 'image/svg+xml', woff2: 'font/woff2', json: 'application/json', webmanifest: 'application/manifest+json', xml: 'application/xml', txt: 'text/plain', pdf: 'application/pdf', ico: 'image/x-icon' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.startsWith('/_vercel/')) { res.writeHead(204); return res.end(); }
  let f = path.join(DIST, p);
  if (!f.startsWith(DIST)) { res.writeHead(403); return res.end(); }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  else if (!path.extname(f) && fs.existsSync(`${f}/index.html`)) f = `${f}/index.html`;
  if (!fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': MIME[path.extname(f).slice(1)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const ORIGIN = `http://127.0.0.1:${server.address().port}`;

/** Runs in the page: the measurements above. */
function measure() {
  const vw = document.documentElement.clientWidth;
  const out = { overflow: document.documentElement.scrollWidth - vw, offscreen: [], small: [], targets: [] };
  // Text inside a scroll region is reachable; text cut by a box that clips (overflow hidden or clip) is lost,
  // and is counted as off the screen when it runs past that box's edge.
  // The element itself counts (a <pre> that scrolls its own lines); [data-bleed] marks type cut by the edge on
  // purpose (the home's wordmark).
  const scrolls = (el) => { if (el.closest('[data-bleed]')) return true; for (let a = el; a; a = a.parentElement) { const o = getComputedStyle(a).overflowX; if (o === 'auto' || o === 'scroll') return true; } return false; };
  const clipped = (el, r) => { for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) { const o = getComputedStyle(a).overflowX; if (o === 'hidden' || o === 'clip') { const b = a.getBoundingClientRect(); if (r.right > b.right + 1 || r.left < b.left - 1) return Math.round(b.right); } } return 0; };
  // Visually hidden text (the house's .sr: a 1px box clipped to nothing) is for screen readers, not the eye.
  const hidden = (el) => { for (let a = el; a && a !== document.body; a = a.parentElement) { const c = getComputedStyle(a); if ((c.clip && c.clip !== 'auto') || (c.clipPath && c.clipPath !== 'none' && a.getBoundingClientRect().width <= 1)) return true; } return false; };
  const visible = (el, r) => r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden' && !el.closest('[aria-hidden="true"], .sr, .sr-only, .visually-hidden') && !hidden(el);
  const label = (el) => `${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}${el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : ''} "${(el.textContent || el.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 40)}"`;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const seen = new Set();
  for (let n; (n = walker.nextNode());) {
    if (!n.textContent.trim()) continue;
    const el = n.parentElement; if (!el || seen.has(el)) continue; seen.add(el);
    const range = document.createRange(); range.selectNodeContents(n);
    for (const r of range.getClientRects()) {
      if (!visible(el, r)) continue;
      if (scrolls(el)) continue;
      if (r.right > vw + 1 || r.left < -1) { out.offscreen.push(`${label(el)} ${Math.round(r.left)}..${Math.round(r.right)} of ${vw}`); break; }
      const c = clipped(el, r); if (c) { out.offscreen.push(`${label(el)} ${Math.round(r.left)}..${Math.round(r.right)}, clipped at ${c}`); break; }
    }
    const fs = parseFloat(getComputedStyle(el).fontSize);
    const r0 = el.getBoundingClientRect();
    if (fs < 11 && visible(el, r0)) out.small.push(`${label(el)} ${fs}px`);
  }
  for (const el of document.querySelectorAll('a[href], button, [role="button"], input, select, summary')) {
    const r = el.getBoundingClientRect();
    if (!visible(el, r)) continue;
    if (r.width < 24 || r.height < 24) out.targets.push(`${label(el)} ${Math.round(r.width)}x${Math.round(r.height)}`);
  }
  out.fonts = ['Bricolage Grotesque', 'Martian Mono'].filter((f) => !document.fonts.check(`16px "${f}"`));
  return out;
}

const report = [];
const faults = [];
fs.mkdirSync(OUT, { recursive: true });
for (const engine of ENGINES) {
  let browser;
  try { browser = await pw[engine].launch(); } catch (e) { console.error(`browsers: ${engine} would not launch (${e.message.split('\n')[0]}); skipped`); report.push({ engine, skipped: true }); continue; }
  for (const [name, profile] of PROFILES[engine]) {
    const { defaultBrowserType, ...opts } = profile;
    if (engine === 'firefox') { delete opts.isMobile; }
    const ctx = await browser.newContext(opts);
    await ctx.route('**/*', (route) => (route.request().url().startsWith(ORIGIN) ? route.continue() : route.fulfill({ status: 204 })));
    for (const p of PAGES) {
      const page = await ctx.newPage();
      const errors = [];
      page.on('pageerror', (e) => errors.push(`pageerror: ${e.message.split('\n')[0]}`));
      page.on('console', (m) => { if (m.type() === 'error' && !/204|Failed to load resource/.test(m.text())) errors.push(`console: ${m.text().slice(0, 160)}`); });
      try {
        await page.goto(ORIGIN + p, { waitUntil: 'load', timeout: 60000 });
        await page.evaluate(() => document.fonts.ready);
        // Scroll through, so lazy pictures load and anything drawn on scroll is drawn.
        await page.evaluate(async () => { const h = () => document.documentElement.scrollHeight; for (let y = 0; y < h(); y += innerHeight * 0.8) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } scrollTo(0, 0); });
        await page.waitForTimeout(300);
        const m = await page.evaluate(measure);
        const row = { engine, profile: name, page: p, ...m, errors };
        report.push(row);
        const bad = [m.overflow > 1 && `scrolls sideways by ${m.overflow}px`, m.offscreen.length && `${m.offscreen.length} text off the screen: ${m.offscreen.slice(0, 3).join('; ')}`, m.fonts.length && `font not loaded: ${m.fonts.join(', ')}`, errors.length && `${errors.length} errors: ${errors.slice(0, 2).join('; ')}`].filter(Boolean);
        for (const b of bad) faults.push(`${engine} ${name} ${p}: ${b}`);
        console.log(`${bad.length ? 'FAIL' : 'ok  '} ${engine.padEnd(8)} ${name.padEnd(24)} ${p}${bad.length ? '  ' + bad.join(' | ') : ''}`);
        if (SHOTS) {
          // Tiles a screen and a half tall, so a long page can be read tile by tile; JPEG, to keep ~300 pages small.
          const dir = path.join(OUT, 'shots', `${engine}-${name}`); fs.mkdirSync(dir, { recursive: true });
          const stem = p.replace(/^\/|\.html$/g, '').replace(/\//g, '__') || 'home';
          const { w, h } = await page.evaluate(() => ({ w: document.documentElement.clientWidth, h: document.documentElement.scrollHeight }));
          const tile = Math.round((opts.viewport?.height || 900) * 1.5);
          for (let y = 0, i = 1; y < h; y += tile, i++) {
            await page.screenshot({ path: path.join(dir, `${stem}-${String(i).padStart(2, '0')}.jpg`), type: 'jpeg', quality: 65, fullPage: true, scale: 'css', animations: 'disabled', clip: { x: 0, y, width: w, height: Math.min(tile, h - y) } });
          }
        }
      } catch (e) {
        faults.push(`${engine} ${name} ${p}: did not load (${e.message.split('\n')[0]})`);
        console.log(`FAIL ${engine} ${name} ${p}: ${e.message.split('\n')[0]}`);
      }
      await page.close();
    }
    await ctx.close();
  }
  await browser.close();
}
server.close();

// The summary: faults first, then what is reported but not a fault, counted by engine and profile.
const md = [`# Browsers: ${PAGES.length} pages, engines ${ENGINES.join(', ')}`, '', `## Faults: ${faults.length}`, '', ...faults.map((f) => `- ${f}`), '', '## Small text and small targets (reported, not faults)', ''];
const agg = {};
for (const r of report.filter((r) => !r.skipped)) {
  const k = `${r.engine} ${r.profile}`; agg[k] ??= { small: new Map(), targets: new Map() };
  for (const s of r.small) agg[k].small.set(s.replace(/ \d+(\.\d+)?px$/, ''), s);
  for (const t of r.targets) agg[k].targets.set(t, (agg[k].targets.get(t) || 0) + 1);
}
for (const [k, v] of Object.entries(agg)) {
  md.push(`### ${k}`, `- text under 11px: ${v.small.size} distinct${v.small.size ? ': ' + [...v.small.values()].slice(0, 6).join('; ') : ''}`, `- targets under 24px: ${v.targets.size} distinct${v.targets.size ? ': ' + [...v.targets.keys()].slice(0, 8).join('; ') : ''}`, '');
}
fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify(report, null, 1));
fs.writeFileSync(path.join(OUT, 'report.md'), md.join('\n'));
console.log(`\n${faults.length} faults; report in ${OUT}/report.md`);
process.exit(STRICT && faults.length ? 1 : 0);
