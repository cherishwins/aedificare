/**
 * What an episode's sources actually say (22 Dec 2026). `tools/episode.mjs check --online` reads each source once
 * through this and holds the script to it: a quote's words, and every number a sentence or a computed shot puts
 * beside that source's mark. Until then the check asked only that a number carried a mark, never that the marked
 * document carried the number, and a quote on a page that answered 200 with something else (PR Newswire, once, 22
 * Dec 2026) read as "not found", the same words an invented quote gets.
 *
 * Three answers, kept apart, because they mean different things:
 * - the document, as text: HTML with its tags dropped, a PDF through pdftotext (most primaries are PDFs: a filing, an
 *   auction report, an order), so what is missing from it is missing;
 * - unverifiable: refused, unreachable, a PDF with no pdftotext to read it, or a page that answered but is not the
 *   document its source line names. It proves nothing either way, so the caller warns and a person confirms;
 * - never fetched: YouTube and the streaming services (tools/capture.mjs, neverFetched).
 * "Not the document" is judged by the title on the source line: under half its words on the page, on both tries.
 */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { numbersIn, contentWords } from './facts.mjs';
import { neverFetched } from '../capture.mjs';
import { SITE } from '../../src/config.mjs';

// A declared agent naming the site: SEC.gov refuses anonymous scripts (fair-access policy) and accepts this.
export const AGENT = `Mozilla/5.0 (compatible; Aedificare episode check; +${SITE.origin})`;
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', ndash: '–', mdash: '—' };
/** A character by its number, or a space for a number that names none: a page's typo is not this check's crash. */
export const point = (n) => (n >= 0 && n <= 0x10ffff ? String.fromCodePoint(n) : ' ');
const plain = (h) => h.replace(/<(script|style|template|svg)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ')
  .replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (m, e) => (e[0] === '#' ? point(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : +e.slice(1)) : ENT[e.toLowerCase()] ?? ' ')).replace(/\s+/g, ' ');

/** A PDF's text, or null where nothing here can read one. */
function pdfText(buf) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'aed-src-'));
  try {
    const f = path.join(dir, 'source.pdf');
    fs.writeFileSync(f, buf);
    const r = spawnSync('pdftotext', ['-layout', f, '-'], { encoding: 'utf8', maxBuffer: 1 << 28 });
    return r.status === 0 && r.stdout.trim() ? r.stdout.replace(/\s+/g, ' ') : null;
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}

/** curl reads a sandbox's proxy and its CA bundle, and some publishers refuse Node's fetch and serve it (Utility Dive, 26 Sep 2026). */
function viaCurl(url) {
  const r = spawnSync('curl', ['-sSL', '--proto', '=https,http', '--proto-redir', '=https', '--max-time', '90', '-A', AGENT, '-w', '\n%{http_code}', url], { maxBuffer: 1 << 28 });
  if (r.status !== 0) return { why: `could not be reached (${String(r.stderr).trim().split('\n').pop().slice(0, 90)})` };
  const cut = r.stdout.lastIndexOf(10), code = +r.stdout.subarray(cut + 1).toString();
  return code === 200 ? { buf: r.stdout.subarray(0, cut) } : { why: `answered ${code}` };
}
async function viaFetch(url) {
  try {
    const r = await fetch(url, { headers: { 'user-agent': AGENT }, signal: AbortSignal.timeout(90000) });
    return r.ok ? { buf: Buffer.from(await r.arrayBuffer()) } : { why: `answered ${r.status}` };
  } catch (err) { return { why: `could not be reached (${err.cause?.code || err.message})` }; }
}
function read(got, title) {
  if (!got.buf) return got;
  const pdf = got.buf.subarray(0, 5).toString() === '%PDF-';
  const raw = pdf ? '' : got.buf.toString('utf8');
  const text = pdf ? pdfText(got.buf) : plain(raw);
  if (text === null) return { why: 'is a PDF, and pdftotext is not here to read it' };
  // A data file (a CSV of yields) carries no title to look for.
  if (!pdf && !/<[a-z!]/i.test(raw.slice(0, 2000)) && raw.length > 200) return { text };
  const want = [...new Set(contentWords(title || ''))], lower = text.toLowerCase();
  const on = want.filter((w) => new RegExp(`\\b${w}`).test(lower)).length;
  if (want.length && on * 2 < want.length) return { why: `answered, but not with the document (${on} of the ${want.length} words of its title are on it)` };
  return { text };
}

const seen = new Map();
/** One source's text, `{ text }`, or `{ why }` where it cannot be verified from here. Each is asked for once a run. */
export async function sourceText(s) {
  if (seen.has(s.url)) return seen.get(s.url);
  let got;
  if (neverFetched(s.url)) got = { why: 'is never fetched here (YouTube and streaming)' };
  else {
    got = read(await viaFetch(s.url), s.title);
    if (!got.text) { const again = read(viaCurl(s.url), s.title); if (again.text || !got.why) got = again; else got = { why: again.why || got.why }; }
  }
  if (got.text) { const n = numbersIn(got.text); got.nums = [...n.primary, ...n.scaled]; got.norm = norm(got.text); }
  seen.set(s.url, got);
  return got;
}
/** Text for comparing words: lower case, everything that is not a letter or a digit a space, so a line break or a curly quote is nothing. */
export const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

const UNIT = { k: 1e3, m: 1e6, b: 1e9, t: 1e12 };
/**
 * The numbers in a piece of the script, each `{ shown, digits, ok(x) }`: `ok` says whether a number x on a source is
 * this one, as written or at its scale, at the precision the script gives it, because a script says 6.3 billion where
 * the report prints $6,267,819,123 and 6,517 where it prints 6,516.6. `unit` is a chart's or a figure's own (B, M).
 * What it cannot see: a percent, a price and a count are not told apart, and a small whole number is on any long
 * report somewhere, so it catches a number the document does not carry, never one carried about something else; that
 * is still a reader's job. A spelled number ("seven") has no digits, and a caller treats its absence as less than a
 * digit's.
 */
export function claims(text, unit = '') {
  // "337 dollars and 83 cents" is one number, the way the voice says $337.83.
  const out = [], src = String(text).replace(/(\d[\d,]*) dollars? and (\d{1,2}) cents?/gi, (_, d, c) => `${d}.${c.padStart(2, '0')} dollars`);
  const re = /\d[\d,]*(?:\.\d+)?/g;
  let m;
  while ((m = re.exec(src))) {
    const raw = m[0].replace(/,+$/, ''), v = +raw.replace(/,/g, ''), dec = (/\.(\d+)$/.exec(raw) || ['', ''])[1].length;
    const after = src.slice(m.index + m[0].length);
    const word = /^\s*(thousand|million|billion|trillion)\b/i.exec(after)?.[1].toLowerCase();
    const letter = /^\s?([kmbt])(?![a-z])/i.exec(after)?.[1].toLowerCase();
    const scale = word ? { thousand: 1e3, million: 1e6, billion: 1e9, trillion: 1e12 }[word] : letter ? UNIT[letter] : UNIT[String(unit).trim().toLowerCase()] || 1;
    const half = 0.5 * 10 ** -dec;
    const near = (x, by) => Math.abs(x * by - v * scale) <= half * scale * (1 + 1e-9);
    // A filing's table is often in thousands or in millions, and prints 996.9 million as 996,870.
    out.push({ shown: raw, digits: true, ok: (x) => Math.abs(x - v) <= half + 1e-9 * Math.max(1, v) || (scale > 1 && (near(x, 1) || (x >= 100 && (near(x, 1e3) || near(x, 1e6))))) });
  }
  for (const v of numbersIn(src.replace(re, ' ')).primary) out.push({ shown: String(v), digits: false, ok: (x) => x === v });
  return out;
}
