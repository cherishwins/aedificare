/**
 * A page of a PDF as tools/capture.mjs records a web page (22 Dec 2026): most primaries are PDFs (a filing, an auction
 * report, an order), and until then the one kind of document a film most wants to show was the one it could not.
 * Chromium downloads a PDF rather than drawing it, so the page is drawn by poppler and its text read by poppler:
 * `pdftotext -bbox-layout` gives every word's box with the lines and blocks they sit in, `pdftoppm` the picture.
 *
 * The record is a web capture's: 1440 CSS px across at two pixels each, `hl` with each phrase's boxes a line, `layout`
 * with the blocks, the lines and their type size, `media` the pictures on the page, so the render's crop (pageCrop),
 * its highlighter and its label need to know nothing about PDFs. What differs: a page of paper has no viewport, so
 * `viewport.height` is the page's own and nothing is scrolled; `pdf` says which page of how many, and the file's hash.
 * A page's rules and tinted table cells are drawings, which poppler's text output does not name, so the crop does
 * not know them: a table on a PDF page is cropped by its text.
 *
 * Needs poppler-utils (pdftotext, pdftoppm, pdftohtml), as `check --online` does.
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';

const point = (n) => (n >= 0 && n <= 0x10ffff ? String.fromCodePoint(n) : ' ');
const run = (cmd, args) => {
  const r = spawnSync(cmd, args, { maxBuffer: 1 << 29 });
  if (r.error) throw new Error(`${cmd} is not here (poppler-utils): ${r.error.code}`);
  if (r.status !== 0) throw new Error(`${cmd}: ${String(r.stderr).trim().split('\n').pop().slice(0, 160)}`);
  return r.stdout;
};
const decode = (s) => s.replace(/&(#\d+|#x[0-9a-f]+|amp|lt|gt|quot|apos);/gi, (_, e) => (e[0] === '#' ? point(/^#x/i.test(e) ? parseInt(e.slice(2), 16) : +e.slice(1)) : { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" }[e.toLowerCase()]));
const key = (w) => w.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
const r1 = (v) => +v.toFixed(1);
const box = (at) => { const g = (k) => +new RegExp(`${k}="([-\\d.]+)"`).exec(at)[1]; return { x0: g('xMin'), y0: g('yMin'), x1: g('xMax'), y1: g('yMax') }; };
const hull = (bs) => { const x = Math.min(...bs.map((b) => b.x)), y = Math.min(...bs.map((b) => b.y)); return { x, y, w: r1(Math.max(...bs.map((b) => b.x + b.w)) - x), h: r1(Math.max(...bs.map((b) => b.y + b.h)) - y) }; };

/** Every page's words, lines and blocks in points, read once for the whole file. */
function pagesOf(file) {
  const xml = run('pdftotext', ['-bbox-layout', file, '-']).toString('utf8');
  return [...xml.matchAll(/<page width="([\d.]+)" height="([\d.]+)">([\s\S]*?)<\/page>/g)].map((p) => ({
    w: +p[1], h: +p[2],
    blocks: [...p[3].matchAll(/<block ([^>]*)>([\s\S]*?)<\/block>/g)].map((b) => ({ ...box(b[1]),
      lines: [...b[2].matchAll(/<line ([^>]*)>([\s\S]*?)<\/line>/g)].map((l) => ({ ...box(l[1]),
        words: [...l[2].matchAll(/<word ([^>]*)>([\s\S]*?)<\/word>/g)].map((w) => ({ ...box(w[1]), text: decode(w[2]) })) })) })),
  }));
}
/** Where a phrase's words run on a page, in reading order, as [first, last] indexes; a line's own marks are nothing. */
function runs(words, phrase) {
  const want = phrase.split(/\s+/).map(key).filter(Boolean), out = [];
  if (!want.length) return out;
  const at = words.map((w, i) => ({ k: key(w.text), i })).filter((w) => w.k);
  for (let i = 0; i + want.length <= at.length; i++) if (want.every((k, j) => at[i + j].k === k)) out.push([at[i].i, at[i + want.length - 1].i]);
  return out;
}

/**
 * The first page of `file` that carries every phrase, as the parts of a capture's record: `{ page, png, ...rec }`, or
 * `{ error }`. `width` is the capture's, in CSS px, `dpr` its pixels each.
 */
export function shootPdf(file, phrases, { width, dpr }) {
  const all = pagesOf(file);
  if (!all.length) return { error: 'the PDF has no page poppler can read' };
  const flat = all.map((p) => p.blocks.flatMap((b, bi) => b.lines.flatMap((l, li) => l.words.map((w) => ({ ...w, b: bi, l: li })))));
  if (!flat.some((ws) => ws.length)) return { error: 'the PDF has no text (a scan); quote it on a card' };
  const n = flat.findIndex((ws) => phrases.every((h) => runs(ws, h).length));
  if (n < 0) {
    const lost = phrases.filter((h) => !flat.some((ws) => runs(ws, h).length));
    return { error: lost.length ? `not in the PDF: "${lost.join('", "')}"` : 'the phrases are on different pages; shoot them apart' };
  }
  const p = all[n], k = width / p.w, height = Math.round(p.h * k);
  const css = (b) => ({ x: r1(b.x0 * k), y: r1(b.y0 * k), w: r1((b.x1 - b.x0) * k), h: r1((b.y1 - b.y0) * k) });
  // A word's box runs from its face's ascent to its descent, about 1.15 of its type size in the faces reports use.
  const size = (l) => r1(Math.max(...l.words.map((w) => (w.y1 - w.y0) * k)) / 1.15);
  const root = { tag: 'body', display: 'block', x: 0, y: 0, w: width, h: height, pad: [0, 0, 0, 0], bd: [0, 0, 0, 0], parent: -1 };
  const blocks = [root, ...p.blocks.map((b) => ({ tag: 'p', display: 'block', ...css(b), pad: [0, 0, 0, 0], bd: [0, 0, 0, 0], parent: 0 }))];
  const lines = p.blocks.flatMap((b, bi) => b.lines.map((l) => ({ ...css(l), f: size(l), b: bi + 1 })));
  const hl = phrases.map((text) => {
    const found = runs(flat[n], text), [a, z] = found[0];
    const words = flat[n].slice(a, z + 1), by = new Map();
    for (const w of words) { const id = `${w.b}.${w.l}`; if (!by.has(id)) by.set(id, []); by.get(id).push(css(w)); }
    const boxes = [...by.values()].map(hull);
    const own = blocks[words[0].b + 1];
    return { text, found: true, matched: words.map((w) => w.text).join(' '), occurrences: flat.reduce((s, ws) => s + runs(ws, text).length, 0), boxes, union: hull(boxes),
      block: { x: own.x, y: own.y, w: own.w, h: own.h, tag: 'p' }, inView: true, covered: null, blk: words[0].b + 1 };
  });
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'aed-pdf-'));
  try {
    const nth = ['-f', String(n + 1), '-l', String(n + 1)];
    // The page's pictures, by pdftohtml's own boxes (its page is 1.5 px a point), so a photograph or a chart that is
    // someone's picture is painted out as a web page's is.
    run('pdftohtml', ['-xml', '-q', ...nth, file, path.join(dir, 'p')]);
    const px = fs.readFileSync(path.join(dir, 'p.xml'), 'utf8'), pw = +(/<page [^>]*width="(\d+)"/.exec(px)?.[1] || 0);
    const media = [...px.matchAll(/<image top="(-?\d+)" left="(-?\d+)" width="(\d+)" height="(\d+)"/g)].map((m) => ({ kind: 'img', x: r1(+m[2] * width / pw), y: r1(+m[1] * width / pw), w: r1(+m[3] * width / pw), h: r1(+m[4] * width / pw) }))
      .filter((m) => m.w >= 32 && m.h >= 32); // the size a web page's pictures are counted from; smaller is a glyph or a spacer drawn as an image
    run('pdftoppm', ['-png', ...nth, '-singlefile', '-scale-to-x', String(width * dpr), '-scale-to-y', String(height * dpr), file, path.join(dir, 'shot')]);
    const bytes = fs.readFileSync(file);
    return { png: fs.readFileSync(path.join(dir, 'shot.png')), viewport: { width, height, dpr }, hl, media, layout: { blocks, lines, frames: [] },
      pdf: { page: n + 1, pages: all.length, sha256: crypto.createHash('sha256').update(bytes).digest('hex') } };
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}
