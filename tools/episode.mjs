#!/usr/bin/env node
/**
 * The channel's news films (owner, 2026-09-26; CLAUDE.md override 8). A film
 * is cut from a SCRIPT, not from a page: source/episodes/<slug>.md, written in
 * the film voice (source/film/voice.md), with the shots tagged inline where
 * the cut falls. The owner finds the footage the script asks for; everything
 * else (quotes, maps, figures, cards) is computed here in the brand's type.
 *
 *   node tools/episode.mjs check   source/episodes/<slug>.md [--online] [--upload]
 *   node tools/episode.mjs pages   source/episodes/<slug>.md   the page tags with no capture yet, one a line
 *   node tools/episode.mjs sheet   source/episodes/<slug>.md
 *   node tools/episode.mjs narrate source/episodes/<slug>.md
 *   node tools/episode.mjs render  source/episodes/<slug>.md [--music none|<file>] [--short]
 *   node tools/episode.mjs all     source/episodes/<slug>.md
 *
 * Work directory: brand/youtube/ep-<slug>/ (gitignored). The owner drops each
 * requested clip in its footage/ folder under the name the sheet gives
 * (`<id>.mp4`, any video extension; `<id>@72.5.mp4` starts it 72.5 s in).
 * A shot whose file is missing renders as a slate naming what it needs, so a
 * render is always possible and the first one is the animatic.
 *
 * FACTS ARE NOT FREE (override 7): `check` fails a script whose sentences
 * carry a number without a source marker, whose markers name no source,
 * whose sources lack a URL or date, or whose quotes name no source. With
 * --online it also opens every source (tools/lib/sources.mjs, PDFs too) and
 * fails a quote whose words are not on it and a number, spoken or on a
 * figure, an overlay or a chart, that is on none of the sources marked beside
 * it (22 Dec 2026); a source that cannot be read, or that answered with
 * something else, is a warning and a person's job. A number that is our own
 * arithmetic is named in the front matter, `ours: 499 (131,965.6 less
 * 131,466.2) | 10.1 (16.4 less 6.3)`, with how it was made. `read:` is the
 * day the sources were last opened: past three weeks the check warns, and
 * with --upload it fails; a timeline date the script tells as still to come
 * fails once it has. `render` runs `check` first and refuses to cut a
 * script that fails it. It also WARNS, without failing, when a chart's
 * starred value is not spoken while the chart is on screen (from its tag to
 * the next cut): the chart lands its point on the word that says it, and a
 * starred figure nobody says is a figure nobody reads, or worse, one the
 * picture gives away before the voice gets there.
 *
 * AN EDITION FILM (`edition: <slug>` in the front matter, 2026-10-26): a
 * script written FROM an edition in the film voice. Its facts are the built
 * page's (dist/<slug>/index.html, the text a reader reads, the page's SVG
 * left out, spelled numbers read as numbers: tools/lib/facts.mjs, the same
 * reading the re-cut's cut lists get): every number spoken, and every number
 * on a computed surface (a figure, a card, a pop, an overlay, a chart's
 * display text, a quote card and its source line, the title, the
 * thumbnail's lines), is on that page or `check` fails and names it with
 * its line. Wording is free. A draft edition is refused before a credit is
 * spent: a film waits for its edition's check. The description opens with
 * the edition's link, as the edition films' do. And it
 * closes as an edition film closes: the record line read aloud (the text
 * tools/generate-film.mjs writes, from src/lib/editions.mjs and the page's
 * own sources list) on Flash, then the dove in silence, in place of the end
 * card; the Short ends the same way. The record is one more narrated block,
 * about fifteen words, so it costs voice like any paragraph.
 *
 * POPS AND PAGES (2026-10-26) are the re-cut's two kinds, cut here as tools/cuts.mjs cuts them. `[[pop: WORD]]` is
 * one to three words landing on the word that says them (popHtml, popEnd), composed as one sparse layer of stills
 * over whatever is beneath, Flash where that shot or an overlay spends Acid and Acid where none does; two on one
 * word fail the check, and one left under half a second before the next tag stops the render before its first
 * frame. `[[page: s3 | hl: the words | by: Author]]` is the cited source as tools/capture.mjs shot it
 * (`node tools/capture.mjs source/episodes/<slug>.md`), its words swept in Acid, or its quote card where the capture
 * was refused or a frame cannot show the words whole (pageView); `check` names a page tag with no capture yet, a
 * self shot that names no page of ours (an episode has none), and one of our pages changed since its capture or
 * shot before grey text, as tools/cuts.mjs names them for a cut list.
 *
 * The script format is documented in source/episodes/FORMAT.md.
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { browser, findFfmpeg, openContext, esc, recordText, ACID, VOID, FLASH } from './lib/film.mjs';
import { NARRATOR, SITE } from '../src/config.mjs';
import { edition } from '../src/lib/editions.mjs';
import { CHART_TYPES, findPoint, hasPoint, findSaid, rowPhrase } from './lib/chart.mjs';
// An edition film's facts gate: the built page's numbers, read as tools/cuts.mjs reads them for a cut list.
import { pageFacts, facts, numbersIn, missingNumbers } from './lib/facts.mjs';
// The shots themselves (the tag, the computed cards, the footage cut, one shot to one segment) live in
// tools/lib/shots.mjs, so the edition films' cut lists build them the same way.
import { FPS, CUTS, OWNER, ACID_KINDS, GRADE, shotContext, fit, parseTag, page, footageFile, pastOutPoint, hasAudio, overEnd, popEnd, logoMark, spokenWord, pageSource, pageView, namesAuthor, ff, warnOnce, renderSegment, renderOverlay, renderPop, chartHtml } from './lib/shots.mjs';
// A page tag's capture is found by the name tools/capture.mjs gave it, from the tag it parsed.
import { parsePage, shotName } from './capture.mjs';
// What the cited documents say, for `check --online`.
import { sourceText, claims, norm } from './lib/sources.mjs';

const [STEP, FILE] = process.argv.slice(2);
const arg = (name, dflt) => { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : dflt; };
const ONLINE = process.argv.includes('--online');
// --upload: this render is going to the channel, so a script whose sources were read too long ago fails, not warns.
const UPLOADING = process.argv.includes('--upload'), STALE = 21;
if (!['check', 'pages', 'sheet', 'narrate', 'render', 'all'].includes(STEP) || !FILE || !fs.existsSync(FILE)) {
  console.error('usage: node tools/episode.mjs check|pages|sheet|narrate|render|all source/episodes/<slug>.md'); process.exit(1);
}
// --short renders the same script tall (1080x1920) and cuts the chapters named in `short:` for the Shorts feed.
const SHORT = process.argv.includes('--short');

/* ---- the script ------------------------------------------------------------ */
function parse(file) {
  const src = fs.readFileSync(file, 'utf8');
  const fm = /^---\n([\s\S]*?)\n---\n/.exec(src);
  if (!fm) { console.error(`episode: ${file} has no front matter`); process.exit(1); }
  const meta = {}, metaLine = {}; // the front matter's keys, and the line each is on (line 1 is the opening ---), for the messages
  fm[1].split('\n').forEach((line, k) => { const i = line.indexOf(':'); if (i > 0) { const key = line.slice(0, i).trim(); meta[key] = line.slice(i + 1).trim(); metaLine[key] = k + 2; } });
  // Comments are blanked line for line (as tools/cuts.mjs reads a list), so every block keeps the line it starts on
  // for the messages; the paragraphs are the same as when a comment was cut out whole (checked over every script).
  const body = src.slice(fm[0].length).replace(/<!--[\s\S]*?-->/g, (c) => c.replace(/[^\n]/g, ''));
  const first = fm[0].split('\n').length; // the body's first line
  const sources = {}, blocks = [], issues = [];
  let inSources = false;
  // A paragraph is a run of lines between blank ones, with the line it starts on.
  const paras = [];
  body.split('\n').forEach((text, k) => { if (!text.trim()) { paras.push(null); return; } const last = paras[paras.length - 1]; if (last) last.lines.push(text); else paras.push({ line: first + k, lines: [text] }); });
  for (const para of paras.filter(Boolean)) {
    const t = para.lines.join('\n').trim(), line = para.line;
    if (!t) continue;
    if (/^#\s+sources\b/i.test(t)) { inSources = true; }
    if (/^##\s/.test(t)) inSources = false;
    if (inSources) {
      for (const l of t.split('\n')) {
        const s = /^-\s*(s\d+)\s*\|(.+)$/.exec(l.trim());
        if (!s) continue;
        const [pub, title, date, url] = s[2].split('|').map((x) => x.trim());
        sources[s[1]] = { id: s[1], pub, title, date, url };
      }
      continue;
    }
    if (/^#\s/.test(t)) continue;
    if (/^##\s/.test(t)) { blocks.push({ kind: 'h2', text: t.replace(/^##\s+/, ''), read: false, line }); continue; }
    const lone = /^\[\[([\s\S]*?)\]\]$/.exec(t);
    if (lone && /^clip[:#]/.test(lone[1].trim())) { blocks.push({ kind: 'clip', tag: parseTag(lone[1]), read: false, text: '', line }); continue; }
    // A narrated paragraph: tags become events anchored at the next word, [sN] markers become citations.
    const events = [], cites = [], tokens = [];
    let rest = t.replace(/\s+/g, ' ');
    const re = /\[\[([\s\S]*?)\]\]|\[(s\d+(?:\s*,\s*s\d+)*)\]/g;
    let last = 0, m;
    const addText = (s) => { for (const w of s.split(' ').filter(Boolean)) tokens.push(w); };
    while ((m = re.exec(rest))) {
      addText(rest.slice(last, m.index));
      if (m[1] !== undefined) { const tag = parseTag(m[1]); if (tag.bad) issues.push(`unknown tag [[${tag.bad.slice(0, 40)}]]`); else events.push({ anchor: tokens.length, tag }); }
      else cites.push({ anchor: tokens.length, ids: m[2].split(',').map((x) => x.trim()) });
      last = m.index + m[0].length;
    }
    addText(rest.slice(last));
    if (!tokens.length) { // a paragraph of tags only: the events land on the next paragraph's first word
      blocks.push({ kind: 'tags', events, read: false, text: '', line }); continue;
    }
    blocks.push({ kind: 'p', text: tokens.join(' '), tokens, events, cites, read: true, line });
  }
  // An edition film (`edition:`): its facts are the built page's, and it closes on the record line, one more
  // narrated block, read last, whose counts (the edition's contents list, the page's own sources list) are never typed.
  let E = null, built = null;
  if (meta.edition) {
    E = edition(meta.edition);
    if (!E) issues.push(`edition: ${meta.edition} is not one of our editions`);
    // A draft's page builds (noindex) so it can be swept, but a film waits for its edition's check (CLAUDE.md, Decisions
    // log, 18 Oct 2026): a page nobody has checked would become a film nobody has checked, in a voice, so the script is
    // refused here, before a credit is spent on it (review, 26 Oct 2026).
    else if (E.draft) issues.push(`edition: ${E.slug} is a draft; a film waits for its edition's check`);
    else if (!(built = pageFacts(E))) issues.push(`dist/${E.slug}/index.html is not built: run npm run build`);
    else { const text = recordText(E, E.contents.length, built.sources); blocks.push({ kind: 'record', text, tokens: text.split(' '), events: [], cites: [], read: true, line: null }); }
  }
  return { meta, metaLine, sources, blocks, issues, E, built };
}

/* ---- check: facts are not free ------------------------------------------- */
async function check(S, { quiet = false } = {}) {
  const issues = [...S.issues];
  const warnings = []; // printed after the issues; they do not fail the check
  for (const k of ['title', 'date']) if (!S.meta[k]) issues.push(`front matter needs ${k}:`);
  if (S.meta.sfx !== undefined && !['on', 'off'].includes(S.meta.sfx)) issues.push(`sfx: "${S.meta.sfx}" is neither on nor off`);
  // pace: the pause a sentence keeps and the tempo. 1.2 is the fastest ElevenLabs itself offers; past it speech reads as sped up.
  if (S.meta.pace !== undefined) {
    const m = /^(\d*\.?\d+)\s+(\d*\.?\d+)$/.exec(S.meta.pace);
    if (!m) issues.push(`pace: "${S.meta.pace}" is not two numbers, the pause a sentence keeps in seconds and the tempo, as in "pace: 0.3 1.1"`);
    else if (+m[1] < 0.1 || +m[1] > 1 || +m[2] < 1 || +m[2] > 1.2) issues.push(`pace: ${S.meta.pace}: the pause is 0.1 to 1 s and the tempo 1 to 1.2`);
  }
  // What the videos API refuses at the end of a two-hour render, caught here: a title over 100 characters, and < or >
  // anywhere in a title or the description (developers.google.com/youtube/v3/docs/videos).
  for (const k of ['title', 'title2', 'title3']) if (S.meta[k]) {
    if (S.meta[k].length > 100) issues.push(`${k}: ${S.meta[k].length} characters; YouTube takes 100`);
    if (/[<>]/.test(S.meta[k])) issues.push(`${k}: YouTube refuses < and > in a title`);
  }
  const inDescription = [S.meta.hook, S.blocks.find((x) => x.kind === 'p')?.text, ...S.blocks.filter((x) => x.kind === 'h2').map((x) => x.text), ...Object.values(S.sources).flatMap((x) => [x.pub, x.title])].filter(Boolean);
  for (const x of inDescription.filter((x) => /[<>]/.test(x))) issues.push(`YouTube refuses < and > in a description: "${x.slice(0, 70)}"`);
  for (const s of Object.values(S.sources)) {
    if (!/^https?:\/\//.test(s.url || '')) issues.push(`${s.id}: no URL`);
    if (!/^\d{4}(-\d{2}){0,2}$/.test(s.date || '')) issues.push(`${s.id}: date must be YYYY, YYYY-MM or YYYY-MM-DD, got "${s.date}"`);
  }
  const used = new Set();
  // The script's flows walked in both frames as the render walks them, each party keeping its place (chart.mjs,
  // flowRing), to say where two boxes would meet at those places and the flow is laid out evenly instead.
  const frames = [false, true].map((short) => ({ C: shotContext({ S, short, dir: DIR, full: true }), ring: null, name: short ? 'the Short' : 'the film' }));
  // The words spoken while a cut tag's shot is on screen: from its word to the next cut, across paragraphs
  // (a tags-only line holds in silence and the next paragraph plays over it); a clip or a cutting tags line ends it.
  const onScreen = (bi, e) => {
    const words = [];
    for (let j = bi; j < S.blocks.length; j++) {
      const b = S.blocks[j];
      if (j > bi && (b.kind === 'clip' || (b.kind === 'tags' && b.events.some((o) => CUTS.includes(o.tag.kind))))) break;
      if (b.kind !== 'p') continue;
      const next = b.events.filter((o) => CUTS.includes(o.tag.kind) && (j > bi || b.events.indexOf(o) > b.events.indexOf(e))).map((o) => o.anchor);
      words.push(...b.tokens.slice(j === bi ? e.anchor : 0, next.length ? Math.min(...next) : b.tokens.length));
      if (next.length) break;
    }
    return words;
  };
  for (const [bi, b] of S.blocks.entries()) {
    // A tags-only line has no sentences, but its tags are checked like any other: they cite through the next paragraph.
    if (b.kind !== 'p' && b.kind !== 'tags') continue;
    const cites = b.kind === 'p' ? b.cites : (S.blocks.slice(bi + 1).find((x) => x.kind === 'p') || { cites: [] }).cites;
    // Sentences by token range; a marker belongs to the sentence holding the token before it.
    const sent = []; let start = 0;
    (b.tokens || []).forEach((w, i) => { if (/[.?!]["”’)]*$/.test(w) || i === b.tokens.length - 1) { sent.push({ a: start, b: i, cited: false }); start = i + 1; } });
    for (const c of b.cites || []) {
      for (const id of c.ids) { used.add(id); if (!S.sources[id]) issues.push(`[${id}] cited but not in # Sources`); }
      const s = sent.find((x) => c.anchor - 1 >= x.a && c.anchor - 1 <= x.b); if (s) s.cited = true;
    }
    for (const s of sent) {
      const text = b.tokens.slice(s.a, s.b + 1).join(' ');
      if (/\d/.test(text) && !s.cited) issues.push(`uncited number: "${text.slice(0, 90)}"`);
    }
    for (const e of b.events) {
      if (e.tag.kind === 'quote') {
        if (!S.sources[e.tag.src]) issues.push(`quote cites "${e.tag.src}", which is not in # Sources`); else used.add(e.tag.src);
        if (!e.tag.text) issues.push('quote has no text');
      }
      if (CUTS.includes(e.tag.kind) && b.events.some((o) => o !== e && o.anchor === e.anchor && CUTS.includes(o.tag.kind) && b.events.indexOf(o) > b.events.indexOf(e))) issues.push(`two cuts on one word; the ${e.tag.kind} would get no screen time: "${(b.tokens || onScreen(bi, e)).slice(e.anchor, e.anchor + 5).join(' ')}"`);
      if (e.tag.kind === 'chart') {
        // A chart is a set of numbers, so it carries its own citations and they are on screen.
        if (!CHART_TYPES.includes(e.tag.type)) issues.push(`chart type "${e.tag.type}" is not one of ${CHART_TYPES.join(', ')}`);
        if (!e.tag.title) issues.push('chart has no title (the title is the takeaway, not the axis name)');
        issues.push(...e.tag.errors.map((x) => `chart "${e.tag.title}": ${x}`));
        if (!e.tag.srcs.length) issues.push(`chart "${e.tag.title}" cites no source (src: s1, s2)`);
        for (const id of e.tag.srcs) { if (!S.sources[id]) issues.push(`chart "${e.tag.title}" cites ${id}, which is not in # Sources`); else used.add(id); }
        if (e.tag.type !== 'flow' && e.tag.type !== 'timeline' && e.tag.rows.filter((r) => r.hot).length > 1) issues.push(`chart "${e.tag.title}": one point is the story; mark one row with *, not ${e.tag.rows.filter((r) => r.hot).length}`);
        // The chart lands its point on the word that says it (render: its value, or its words where it carries none);
        // a point nobody says while it is on screen cannot land.
        const typed = (e.tag.type === 'line' ? e.tag.rows.slice().sort((p, q) => p.t - q.t).slice(-1) : e.tag.rows.filter((r) => r.hot)).map((r) => r.text ?? (r.rb ? `${r.ra}..${r.rb}` : r.ra)).join(', ');
        const said = onScreen(bi, e).map((w) => ({ w }));
        if (CHART_TYPES.includes(e.tag.type) && hasPoint(e.tag.type, e.tag.rows) && findPoint(e.tag.type, e.tag.rows, said) < 0) warnings.push(`chart "${e.tag.title}": its point (${typed}) is not spoken while the chart is on screen (its tag to the next cut), so it lands on the chart's own timing, ahead of the voice or without it`);
        // A row's `@ phrase` is the one word its author typed to place it; one nobody says falls back in silence.
        for (const r of e.tag.rows) if (r.on && findSaid(said, r.on) < 0) warnings.push(`chart "${e.tag.title}": "${rowPhrase(e.tag.type, { ...r, on: null })}" names "@ ${r.on}", which is not spoken while the chart is on screen, so it lands ${r.hot ? 'on its value where that is said, else ' : ''}on the chart's own timing`);
        if (e.tag.type === 'flow' && !e.tag.errors.length) for (const f of frames) {
          const h = chartHtml(f.C, e.tag, null, [], { ring: f.ring });
          f.ring = h.ring;
          for (const [a, b] of h.overlap) warnings.push(`chart "${e.tag.title}": in ${f.name}, ${a} and ${b} would overlap at the places the earlier flows gave them, so it is laid out evenly there, not as the flow before it; rename, reorder or split`);
        }
      }
      if (e.tag.kind === 'map' && e.tag.badStates?.length) issues.push(`map: no US state with the postal code ${e.tag.badStates.join(', ')}`);
      if (e.tag.kind === 'map' && e.tag.stops.some((x) => !x)) issues.push(`map stops must be "Name lat,lon > Name lat,lon": ${e.tag.args[0]}`);
      // A pop is one to three words and no exclamation mark (the parser holds both); a page shot's capture is read here,
      // so a render never stops an hour in for a tag nobody shot.
      if (e.tag.kind === 'pop') {
        issues.push(...e.tag.errors);
        if (b.events.some((o) => o !== e && o.anchor === e.anchor && o.tag.kind === 'pop' && b.events.indexOf(o) > b.events.indexOf(e))) issues.push(`two pops on one word; they would land on each other: "${e.tag.text}"`);
      }
      if (e.tag.kind !== 'chart' && e.tag.errors) issues.push(...e.tag.errors.filter((x) => !issues.includes(x)));
      // A snap cuts closer on the word that says its phrase; one nobody says while the shot is up is a cut that never comes.
      if (Array.isArray(e.tag.snap)) {
        const said = onScreen(bi, e).map((w, k) => ({ w, s: k, e: k + 1 }));
        for (const text of e.tag.snap) if (!spokenWord(said, text, 0, Infinity)) warnings.push(`${e.tag.id}: snap "${text}" is not spoken while the shot is on screen (its tag to the next cut), so it will not cut closer`);
      }
      if (e.tag.kind === 'page') checkPage(S, e, issues, warnings, used);
      if (['fig', 'over', 'pop'].includes(e.tag.kind) && /\d/.test(e.tag.value ?? e.tag.text) && !cites.length) issues.push(`figure "${e.tag.value ?? e.tag.text}" sits in a paragraph with no citation`);
    }
  }
  for (const id of Object.keys(S.sources)) if (!used.has(id)) issues.push(`${id} is listed but never cited`);
  const slaps = S.blocks.flatMap((b) => b.events || []).filter((e) => e.tag.ground === 'flash');
  if (slaps.length > 1) issues.push(`${slaps.length} cards on Flash; it is the one line a film turns on, so one a script ("${slaps[1].tag.args[0]}" is the second)`);
  const bytes = measuredDescription();
  if (bytes > 5000) issues.push(`the description will run about ${bytes.toLocaleString('en')} bytes and YouTube takes 5,000; shorten the source titles or the credit lines`);
  for (const x of overlongShots()) (x.over > 0.1 ? issues : warnings).push(x.text);
  // An edition film's facts are the page's (override 7, the checker it promised): every number spoken, and every
  // number on a computed surface, is on the built page's text (tools/lib/facts.mjs), or the check fails and names
  // it with its line. Wording is free, so a spoken word off the page is nothing; a surface's word off the page is a
  // warning, as a cut list's is. The record line is the editions list's own data and is not checked against the page.
  if (S.built) {
    const X = { facts: S.built, E: { slug: S.E.slug, title: S.meta.title } }; // what the title card shows: the script's title, no date
    const out = { issues: [], warnings: [] };
    const sentence = (text, v) => (text.split(/(?<=[.?!]["”’)]*)\s+/).find((x) => numbersIn(x).primary.includes(v)) || text).slice(0, 90);
    for (const b of S.blocks) {
      if (b.kind === 'p') for (const v of missingNumbers(S.built, b.text)) out.issues.push(`line ${b.line}: ${v} is not on the built page ("${sentence(b.text, v)}"); facts are not free`);
      for (const e of (b.events || [])) facts(X, { line: b.line, kind: e.tag.kind, tag: e.tag }, out, { page: true });
    }
    // The thumbnail's lines (`thumb:`, `thumb2:`, `thumb3:`, "line one / line two") are type the render sets in Acid and
    // Flash from the front matter, not from a tag, and the most seen computed surface of all, so they are read as a card
    // is: its numbers on the page, its words a warning, twelve words at most (a review of 26 Oct 2026 put $52,000 on one
    // and it passed clean against a page that prints $50,000).
    for (const n of ['', '2', '3']) if (S.meta[`thumb${n}`]) facts(X, { line: S.metaLine[`thumb${n}`], kind: 'thumb', tag: { kind: 'thumb', text: S.meta[`thumb${n}`] } }, out, { page: true });
    // The description opens with the edition's link (describe); a hook that types it too would read it twice.
    if ((S.meta.hook || '').includes(SITE.origin + S.E.path)) out.warnings.push(`line ${S.metaLine.hook}: hook: carries ${SITE.origin + S.E.path}, which the description opens with; it would read twice`);
    issues.push(...out.issues); warnings.push(...out.warnings);
  }
  // How old the reading is. A script about something still happening says what is to come, and nothing noticed when it
  // came: the PJM film filed on 22 Dec 2026 called July's auction the latest on the day the next one's results were
  // posted, and told a September bid window as the future. `read:` is the day its sources were last opened.
  const TODAY = new Date().toISOString().slice(0, 10), day = (s) => Date.parse(`${s}T00:00:00Z`) / 864e5;
  if (!S.meta.edition) {
    const read = S.meta.read, age = read ? day(TODAY) - day(read) : NaN;
    if (!read) warnings.push('front matter has no read: (the day its sources were last opened), so nothing here can say when the script has gone stale');
    else if (!/^\d{4}-\d{2}-\d{2}$/.test(read) || !(age >= 0)) issues.push(`read: must be a day, YYYY-MM-DD, not after today; got "${read}"`);
    else {
      if (age > STALE) (UPLOADING ? issues : warnings).push(`its sources were last read ${age} days ago (read: ${read}); open them again and move the date before this goes up`);
      for (const b of S.blocks) for (const e of (b.events || [])) if (e.tag.kind === 'chart' && e.tag.type === 'timeline') for (const r of e.tag.rows) {
        const d = new Date(r.t).toISOString().slice(0, 10);
        if (d > read && d <= TODAY) issues.push(`line ${b.line}: the timeline tells ${d} ("${r.text}") as still to come (read: ${read}), and it has come; find out what happened`);
      }
    }
  }
  if (ONLINE) {
    // A logo's mark is read from its pinned release here, so a brand Simple Icons has dropped stops the check and not a render.
    for (const slug of new Set(S.blocks.flatMap((b) => (b.events || []).map((e) => e.tag.logo).filter(Boolean)))) {
      try { await logoMark(slug); } catch (e) { issues.push(e.message); }
    }
    const got = {}, asked = async (id) => (got[id] ??= await sourceText(S.sources[id]));
    const ours = new Set((S.meta.ours || '').split('|').map((x) => x.trim().split(/\s/)[0].replace(/,/g, '')).filter(Boolean));
    const oursUsed = new Set();
    /** Every number in `text` against the sources beside it: on one of them, or ours and named so, or not a fact. */
    const hold = async (where, text, ids, unit = '') => {
      const srcs = [...new Set(ids)].filter((id) => S.sources[id]);
      if (!srcs.length) return;
      const read = await Promise.all(srcs.map(asked)), blind = srcs.filter((id, i) => !read[i].text);
      for (const c of claims(text, unit)) {
        const key = c.shown.replace(/,/g, '');
        if (ours.has(key)) { oursUsed.add(key); continue; }
        if (read.some((r) => r.text && r.nums.some(c.ok))) continue;
        const said = `${where}: ${c.shown} is on none of its sources (${srcs.join(', ')})`;
        if (blind.length) warnings.push(`${said}, but ${blind.join(', ')} could not be read; a person confirms it`);
        else if (c.digits) issues.push(`${said}: "${String(text).slice(0, 80)}"; the number is wrong, the mark is, or it is our arithmetic and goes in ours:`);
        else warnings.push(`${said} ("${String(text).slice(0, 60)}")`);
      }
    };
    for (const [bi, b] of S.blocks.entries()) {
      if (b.kind !== 'p' && b.kind !== 'tags') continue;
      const near = b.kind === 'p' ? b : S.blocks.slice(bi + 1).find((x) => x.kind === 'p') || { cites: [] };
      if (!S.meta.edition && b.kind === 'p') {
        let start = 0;
        for (const [i, w] of b.tokens.entries()) {
          if (!/[.?!]["”’)]*$/.test(w) && i !== b.tokens.length - 1) continue;
          const ids = b.cites.filter((c) => c.anchor - 1 >= start && c.anchor - 1 <= i).flatMap((c) => c.ids);
          await hold(`line ${b.line}`, b.tokens.slice(start, i + 1).join(' '), ids);
          start = i + 1;
        }
      }
      for (const e of (b.events || [])) {
        const t = e.tag;
        if (t.kind === 'quote' && S.sources[t.src]) {
          const r = await asked(t.src);
          if (!r.text) warnings.push(`quote not verified: ${t.src} ${r.why}; a person confirms "${t.text.slice(0, 70)}"`);
          else if (!r.norm.includes(norm(t.text))) issues.push(`quote not found on ${t.src}: "${t.text.slice(0, 70)}"`);
        }
        if (S.meta.edition) continue; // its numbers are held to the built page, above
        const cited = near.cites.flatMap((c) => c.ids);
        if (['fig', 'over'].includes(t.kind)) await hold(`line ${b.line}: ${t.kind}`, `${t.value} | ${t.label || ''}`, cited);
        if (t.kind === 'chart' && t.type !== 'timeline' && t.type !== 'flow') for (const r of t.rows) await hold(`line ${b.line}: chart "${t.title}"`, r.show || [r.ra, r.rb].filter((x) => x !== null && x !== undefined).join(' '), t.srcs, t.unit);
      }
    }
    for (const x of ours) if (!oursUsed.has(x)) warnings.push(`ours: names ${x}, which no sentence or shot uses`);
    for (const [id, r] of Object.entries(got)) if (!r.text) warnings.push(`${id} ${r.why}: ${S.sources[id].url}`);
  }
  if (!quiet) {
    if (issues.length) { console.error(`episode check: ${issues.length} issue(s)\n  ` + issues.join('\n  ')); }
    else console.log(`episode check: clean (${Object.keys(S.sources).length} sources, ${S.blocks.filter((b) => b.kind === 'p').length} paragraphs${ONLINE ? ', its quotes and numbers held to their sources' : ''})`);
    if (warnings.length) console.warn(`episode check: ${warnings.length} warning(s), not failing\n  ` + warnings.join('\n  '));
  }
  return issues;
}

// Why a frame shows a page shot as its quote card (pageView's verdicts), for the check's warning.
const CARD_WHY = { picture: 'a picture on the source touches its words, so text only', wide: 'the words\' block cannot be read whole at the frame\'s smallest type', small: 'the words\' block is a sliver of its page at the frame\'s largest type', unnamed: 'the words\' figures cannot be shown with the head that names them' };
/**
 * A page shot's capture, read without stopping (tools/cuts.mjs checkPage does the same for a cut list): the tag as
 * tools/capture.mjs parses it, its source in # Sources, its record under DIR/pages (named as the capture named it),
 * its words boxed, the author the page gives against the credit the label sets (fair dealing names the author the
 * source gives, ss. 29.1 and 29.2), and what each frame makes of it (pageView): the page, or the shot's quote card
 * where a picture touches the words or the frame cannot show them whole, said so a person knows what the film shows.
 * A refused capture is a warning, as in a cut list: the shot is a quote card of words nobody could read on the source.
 * Our own page is named as a cut list's is: changed since its capture (its built sha256 against dist/) a warning,
 * shot before grey text an issue, and a self shot naming no page of ours an issue here, where tools/capture.mjs
 * would refuse it under a name the check does not look for (an episode's stem is hashed with ep-<slug>).
 */
function checkPage(S, e, issues, warnings, used) {
  // The tag by its head and first phrase, whole, rather than cut at a count of characters mid-word.
  const where = `[[page: ${e.tag.body.split('|')[0].trim()}${e.tag.hls.length ? ` | hl: ${e.tag.hls[0]}` : ''}]]`;
  const urls = Object.fromEntries(Object.values(S.sources).map((s) => [s.id, s.url]));
  let shot;
  try { shot = parsePage(e.tag.body, urls); } catch (err) { issues.push(`${where}: ${err.message.replace(/^page:\s*/, '')}`); return; }
  if (shot.self && !shot.page) { issues.push(`${where}: an episode has no page of its own; name one of ours: self <slug>#<id>`); return; }
  if (!shot.self) { if (!S.sources[shot.src]) { issues.push(`${where}: ${shot.src} is not in # Sources`); return; } used.add(shot.src); }
  const file = path.join(DIR, 'pages', `${shotName(SLUG, shot)}.json`);
  if (!fs.existsSync(file)) { issues.push(`${where}: no capture yet (${file}); node tools/capture.mjs ${FILE} shoots every page tag of the script, --page "<tag>" one of them`); return; }
  const rec = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (rec.refused) { warnings.push(`${where}: the capture was refused (${rec.refusal}: ${String(rec.reason).slice(0, 80)}); the shot is a quote card of words nobody could read on the source, so a person confirms them before upload`); return; }
  if (!rec.ok || !rec.png) { issues.push(`${where}: the capture failed (${rec.error || 'no PNG'}); fix the tag and capture again`); return; }
  const lost = shot.hl.filter((h, i) => !(rec.hl?.[i]?.found && rec.hl[i].union && rec.hl[i].boxes?.length));
  if (lost.length) { issues.push(`${where}: "${lost.join('", "')}" not boxed in the capture`); return; }
  const ps = pageSource({ S }, rec, e.tag.by || null);
  if (ps.author && !namesAuthor(`${ps.by || ''} ${ps.pub}`, ps.author)) warnings.push(`${where}: the page gives its author as "${ps.author}" and its credit ("${ps.by ? `${ps.by}, ` : ''}${ps.pub}") does not name them; by: names the author the source gives`);
  // Our own page as built (tools/cuts.mjs checkPage holds the same): a capture older than the page shows the page
  // as it was, and one shot before tools/capture.mjs drew text grey carries Chromium's blue and orange fringes on
  // every glyph, colours the kit does not have.
  const ed = rec.self && rec.built?.sha256 ? edition(rec.page) : null;
  if (ed) {
    const f = path.join('dist', ed.path.replace(/^\//, ''), 'index.html');
    if (fs.existsSync(f) && rec.built.sha256 !== crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex')) warnings.push(`${where}: our page ${rec.page} changed since its capture (${rec.readAt.slice(0, 10)}); capture it again so the shot shows the page as built`);
  }
  if (rec.self && !rec.greyText) { issues.push(`${where}: our page ${rec.page}'s capture (${rec.readAt.slice(0, 10)}) predates grey text, so its type carries colours the kit does not have; capture it again (node tools/capture.mjs ${FILE} --page "${e.tag.body}")`); return; }
  for (const short of [false, true]) {
    const v = pageView(shotContext({ S, short, dir: DIR, slug: SLUG, capture: FILE, full: true }), rec, shot);
    if (v.error) issues.push(`${where}: ${v.error}`);
    else if (v.card) warnings.push(`${where}: the ${short ? 'Short' : 'film'} shows the shot's quote card (${CARD_WHY[v.card]})`);
  }
}

/* ---- paths ----------------------------------------------------------------- */
const S = parse(FILE);
const SLUG = S.meta.slug || path.basename(FILE, '.md');
const DIR = path.join('brand/youtube', `ep-${SLUG}`);
// What every shot is built from: the script, the frame with its margins and type sizes, the footage folder, and the
// pages tools/capture.mjs shot for this script (DIR/pages).
const C = shotContext({ S, short: SHORT, dir: DIR, slug: SLUG, capture: FILE, full: true });
const FOOT = C.FOOT;
fs.mkdirSync(FOOT, { recursive: true });
const SEED = (S.meta.date || '').replace(/-/g, '').slice(2) || '0';

/* ---- the timeline ---------------------------------------------------------- */
/** Every event with its time in the finished film; clips push everything after them later. */
function timeline() {
  const N = JSON.parse(fs.readFileSync(path.join(DIR, 'narration.json'), 'utf8'));
  let shift = 0, pending = [];
  const events = [], clips = [], chapters = [], words = [];
  N.blocks.forEach((nb, i) => {
    const b = S.blocks[i];
    if (b.kind === 'h2') { chapters.push({ text: b.text, block: i }); return; }
    if (b.kind === 'tags') {
      // A line of tags alone is a beat of its own when it cuts (a title drop, a statement card): it holds in
      // silence for `hold` seconds (default three beats) and pushes everything after it later, like a clip.
      const cutTags = b.events.filter((e) => CUTS.includes(e.tag.kind)).map((e) => e.tag);
      if (!cutTags.length) { pending.push(...b.events.map((e) => e.tag)); return; }
      const t = nb.start + shift, dur = +(cutTags[0].hold || 2.7);
      for (const c of chapters) if (c.t === undefined) c.t = t;
      clips.push({ at: nb.start, t, dur, tag: { kind: 'hold' }, f: null });
      events.push(...b.events.map((e) => ({ t, tag: e.tag })));
      shift += dur + 0.3;
      return;
    }
    if (b.kind === 'clip') {
      const f = footageFile(C, b.tag.id);
      if (f && !f.still) {
        // A clip is cut by its length, so a file that cannot state one, or that starts past its own end, stops the render
        // here with the file's name, not an hour later with ffmpeg's "whole_dur out of range" (both found 2026-10-03).
        if (!(f.len > 0)) { console.error(`episode: ${path.basename(f.file)} reports no duration (a stream dump or a cut-off download); remux it first: ffmpeg -i <file> -c copy <file>.mp4`); process.exit(1); }
        if (f.inPoint >= f.len) { console.error(`episode: ${path.basename(f.file)} starts at ${f.inPoint} s but the file runs ${f.len.toFixed(1)} s`); process.exit(1); }
      }
      // A still named as a clip is a card held while its words are said, not one frame.
      // A clip runs to its out-point where its file names one, else to its end, twelve seconds at most.
      const dur = b.tag.dur || (f && !f.still ? Math.max(1 / FPS, Math.min(12, (f.outPoint ?? f.len) - f.inPoint)) : Math.max(3, (b.tag.say || '').split(' ').length / 2.6));
      const t = nb.start + shift;
      for (const c of chapters) if (c.t === undefined) c.t = t;
      clips.push({ at: nb.start, t, dur, tag: b.tag, f });
      events.push({ t, tag: b.tag, clip: true }, ...pending.map((tag) => ({ t, tag })));
      pending = [];
      shift += dur + 0.3;
      return;
    }
    const tw = nb.words || [];
    const at = (anchor) => {
      const k = tw.length === b.tokens.length ? anchor : Math.round((anchor * tw.length) / b.tokens.length);
      return (k < tw.length ? tw[k].s : nb.end) + shift;
    };
    for (const tag of pending) events.push({ t: nb.start + shift, tag });
    pending = [];
    for (const e of b.events) events.push({ t: at(e.anchor), tag: e.tag });
    for (const w of tw) words.push({ ...w, s: w.s + shift, e: w.e + shift });
    for (const c of chapters) if (c.t === undefined) c.t = nb.start + shift;
  });
  // The edition close: the body ends where the record's lead begins (generate-film's 0.3 s), the record shows while
  // its line is read, the dove from 0.6 s after it to the end of the voice's own silence after it; otherwise the body
  // runs 0.6 s past the voice and the end card holds 3.6 s.
  const last = N.blocks[N.blocks.length - 1];
  const record = S.blocks[S.blocks.length - 1]?.kind === 'record' ? { t: last.start + shift - 0.3, end: last.end + shift } : null;
  const total = record ? record.t : N.duration + shift + 0.6;
  const end = record ? N.duration + shift : total + 3.6;
  events.sort((a, b) => a.t - b.t);
  const cuts = events.filter((e) => CUTS.includes(e.tag.kind));
  // The first cut owns the lead-in silence; a blank opens the film only when nothing is cut before the first two seconds.
  if (!cuts.length || cuts[0].t > 2) cuts.unshift({ t: 0, tag: { kind: 'blank' } });
  cuts[0].t = 0;
  if (record) cuts.push({ t: record.t, tag: { kind: 'record', E: S.E, sections: S.E.contents.length, sources: S.built.sources } }, { t: record.end + 0.6, tag: { kind: 'dove' } });
  // The last cut ends where the body does and the end card takes over. From 26 Oct to 23 Dec 2026 it ran on to the
  // film's end instead, which laid the end card past the last frame: the PJM film rendered in between had none.
  const shots = cuts.map((c, i) => ({ ...c, end: i + 1 < cuts.length ? cuts[i + 1].t : record ? end : total }));
  if (!record) shots.push({ t: total, end, tag: { kind: 'end' } });
  const gap = shots.findIndex((s, i) => Math.abs(s.end - (shots[i + 1]?.t ?? end)) > 0.5 / FPS);
  if (gap >= 0) { console.error(`episode: the ${shots[gap].tag.kind} at ${shots[gap].t.toFixed(2)} s ends at ${shots[gap].end.toFixed(2)} s, not where the next shot starts`); process.exit(1); }
  const all = events.map((e) => e.t).concat([total]);
  const next = (e) => Math.min(...all.filter((x) => x > e.t + 0.01));
  const overs = events.filter((e) => e.tag.kind === 'over').map((e) => ({ ...e, end: overEnd(e, next(e), words) }));
  // A pop lands on its word and leaves once the word is said and read (popEnd), never past the next tag.
  const pops = events.filter((e) => e.tag.kind === 'pop').map((e) => ({ ...e, end: popEnd(e, next(e), words) }));
  return { N, shots, overs, pops, clips, chapters, words, total, end, record };
}

/* ---- sheet: what the owner finds ------------------------------------------ */
function sheet(T) {
  const want = [];
  const seen = new Set();
  const add = (tag, dur, t) => { if (seen.has(tag.id)) return; seen.add(tag.id); want.push({ tag, dur, t }); };
  if (T) for (const s of T.shots) { if (OWNER.includes(s.tag.kind)) add(s.tag, s.end - s.t, s.t); }
  else for (const b of S.blocks) {
    if (b.kind === 'clip') add(b.tag, b.tag.dur || 6, null);
    for (const e of (b.events || [])) if (OWNER.includes(e.tag.kind)) add(e.tag, null, null);
  }
  const mmss = (x) => `${Math.floor(x / 60)}:${String(Math.floor(x % 60)).padStart(2, '0')}`;
  const lines = [`# Footage for "${S.meta.title}"`, '',
    `Name each file exactly as below (any video extension, or a still: jpg, png) and attach it to the GitHub Release \`footage-${SLUG}\` (or drop it in \`${FOOT}/\` on your own machine). To start a clip partway in, add -at-seconds: \`${want[0]?.tag.id || 'id'}-at-72.5.mp4\`; to name where the stretch you watched ends, add -to-seconds as well: \`${want[0]?.tag.id || 'id'}-at-72.5-to-80.mp4\` plays 72.5 to 80 s as one piece, its own cuts in place, and the render stops if the shot outgrows it.`,
    'Footage and gags are graded to the channel look and play silent; clips play WITH their sound and the narration waits for them.',
    'Missing files render as a slate, so you can render at any point and see what is still needed.', ''];
  for (const kind of ['clip', 'footage', 'gag']) {
    const rows = want.filter((w) => w.tag.kind === kind);
    if (!rows.length) continue;
    lines.push(`## ${kind === 'clip' ? 'Clips (sound on: a person saying it)' : kind === 'gag' ? 'Gags (the exclamation marks)' : 'Footage (silent, graded)'}`, '');
    for (const { tag, dur, t } of rows) {
      const have = footageFile(C, tag.id);
      lines.push(`- [${have ? 'x' : ' '}] **${tag.id}**${dur ? ` · ${dur.toFixed(1)} s` : ''}${t !== null && t !== undefined ? ` · at ${mmss(t)}` : ''}`);
      lines.push(`  ${tag.desc}`);
      const past = dur ? pastOutPoint(have, dur) : null;
      if (have && !have.still && have.inPoint >= have.len) lines.push(`  In hand, but ${path.basename(have.file)} starts at ${have.inPoint} s and the file runs ${have.len.toFixed(1)} s: lower the -at- number.`);
      else if (past) lines.push(`  In hand, but ${past}.`);
      else if (have && !have.still && tag.kind !== 'clip' && dur && have.len - have.inPoint < dur) lines.push(`  In hand, ${(have.len - have.inPoint).toFixed(1)} s from its in-point for a ${dur.toFixed(1)} s shot, so it repeats; a longer file or an earlier -at-.`);
      if (tag.say) lines.push(`  Says: "${tag.say}"`);
      if (tag.find) lines.push(`  Find: ${tag.find}`);
    }
    lines.push('');
  }
  lines.push('Credits: list each file\'s source in footage/credits.txt, one line per file ("id: source, licence"); the description carries them.', '');
  fs.writeFileSync(path.join(DIR, 'shots.md'), lines.join('\n'));
  console.log(lines.join('\n'));
  console.log(`episode sheet: ${want.length} shot(s) to find, ${want.filter((w) => footageFile(C, w.tag.id)).length} in hand -> ${DIR}/shots.md`);
}

/* ---- narrate ----------------------------------------------------------------- */
const NARRATE_AS = process.env.NARRATOR || NARRATOR; // the channel's voice unless NARRATOR overrides it
const spoken = () => JSON.stringify({ voice: 'am_michael', narrator: NARRATE_AS, speed: +(S.meta.speed || 1.05), seed: SEED, blocks: S.blocks.map((b, i) => ({ i, kind: b.kind, text: b.text || '', read: b.read })) }, null, 1) + '\n';
/** The narration on disk is stale when the words, the block order, the speed or the narrator changed since it was spoken. */
const stale = () => !fs.existsSync(path.join(DIR, 'narration.json')) || !fs.existsSync(path.join(DIR, 'script.json')) || fs.readFileSync(path.join(DIR, 'script.json'), 'utf8') !== spoken();

function narrate() {
  fs.writeFileSync(path.join(DIR, 'script.json'), spoken());
  const r = spawnSync('uv', ['run', '-q', 'tools/narrate.py', DIR], { stdio: 'inherit', env: { ...process.env, NARRATOR: NARRATE_AS } });
  if (r.status !== 0) { console.error('episode: narration failed'); process.exit(r.status === 75 ? 75 : 1); }
  pace();
}

/**
 * `pace: 0.3 1.1` in the front matter: the pause a sentence keeps, in seconds, and the tempo (tools/pace.py). It is
 * made after the voice has spoken and is no part of script.json, so changing it never speaks a word again: the voice
 * as spoken is kept beside the paced one and paced afresh from there. The channel's voice reads at about 120 words a
 * minute as spoken, a quarter of it silence, and ElevenLabs' guide says Eleven v4 does not apply its speed setting.
 */
const VOICE_PACE = (() => { const m = /^(\d*\.?\d+)\s+(\d*\.?\d+)$/.exec(S.meta.pace || ''); return m ? { gap: +m[1], tempo: +m[2] } : null; })();
function pace() {
  const has = JSON.parse(fs.readFileSync(path.join(DIR, 'narration.json'), 'utf8')).pace || null;
  if (has ? VOICE_PACE && has.gap === VOICE_PACE.gap && has.tempo === VOICE_PACE.tempo : !VOICE_PACE) return;
  const want = VOICE_PACE || { gap: 0, tempo: 1 }; // no pace asked for: the voice as spoken, put back
  const r = spawnSync('uv', ['run', '-q', 'tools/pace.py', DIR, '--gap', String(want.gap), '--tempo', String(want.tempo)], { stdio: 'inherit' });
  if (r.status !== 0) { console.error('episode: pacing the narration failed'); process.exit(1); }
}

/* ---- render ------------------------------------------------------------------ */
/**
 * The Short's pieces: the chapters named in `short:` (the first by default) cut from the tall render, then the end
 * card, inside YouTube's three-minute ceiling. Planned before a frame is rendered, so an unknown chapter or a list
 * that overruns the cap is said at the start; a piece the cap leaves empty is dropped, because `-ss x -to x` is an
 * ffmpeg error at the end of the render (found 2026-10-03).
 */
function shortPlan(T) {
  const named = T.chapters.filter((c) => c.t !== undefined);
  const want = (S.meta.short || named[0]?.text || '').split(',').map((x) => x.trim().toLowerCase()).filter(Boolean);
  const unknown = want.filter((w) => !named.some((c) => c.text.toLowerCase() === w));
  if (unknown.length) { console.error(`episode: short: names no chapter "${unknown.join('", "')}"; chapters are: ${named.map((c) => c.text).join(', ')}`); process.exit(1); }
  const segs = [];
  for (const [k, c] of named.entries()) if (want.includes(c.text.toLowerCase())) segs.push([k === 0 ? 0 : c.t, k + 1 < named.length ? named[k + 1].t : T.total]);
  const cap = 179 - (T.end - T.total);
  const asked = segs.reduce((n, [a, b]) => n + b - a, 0);
  let room = cap;
  for (const sg of segs) { const len = Math.min(sg[1] - sg[0], Math.max(0, room)); sg[1] = sg[0] + len; room -= len; }
  const kept = segs.filter(([a, b]) => b - a >= 1 / FPS);
  if (asked > cap) warnOnce(`episode: the Short's named chapters run ${asked.toFixed(0)} s against a cap of ${cap.toFixed(0)} s before the end card; cut at ${(cap).toFixed(1)} s${kept.length < segs.length ? `, ${segs.length - kept.length} chapter(s) dropped entirely` : ''}; name fewer chapters in short:`);
  kept.push([T.total, T.end]);
  return kept;
}

/** A shot the Short does not use: a plain field in Void, its exact frames long, encoded as every segment is. */
function holdPlace(C, work, s, i) {
  const n = Math.max(1, Math.round(s.end * FPS) - Math.round(s.t * FPS)), out = path.join(work, `${String(i).padStart(3, '0')}.mp4`);
  ff(['-f', 'lavfi', '-i', `color=c=${VOID.replace('#', '0x')}:s=${C.W}x${C.H}:r=${FPS}`, '-frames:v', String(n), '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '16', '-pix_fmt', 'yuv420p', '-r', String(FPS), '-an', out], 'a place held');
  return out;
}

/**
 * The credits as a viewer needs them: each source once. credits.txt puts our shot ids in front ("board-floor: 'The Big
 * Board' (1958), ..."), which mean nothing outside this repo and took a tenth of YouTube's 5,000 bytes (23 Dec 2026).
 */
function foldCredits(lines) {
  return [...new Set(lines.map((l) => (/^[a-z0-9][a-z0-9-]*(?:, [a-z0-9-]+)*:\s*(.+)$/.exec(l) || [null, l])[1]))];
}

/**
 * The upload's description: the hook, the chapters, every source, the footage credits, the voice, the music.
 * Written once here so it can be measured before a frame is rendered: YouTube takes 5,000 bytes and the first
 * description that carried a full credits list ran 5,489 (found 2026-10-03).
 * Chapters only as YouTube shows them (support.google.com/youtube/answer/9884579): three or more, the first at 0:00,
 * none under ten seconds; otherwise the list is left out and said, because a list YouTube ignores is noise.
 */
function describe(T, bedLine) {
  const mmss = (x) => `${Math.floor(x / 60)}:${String(Math.floor(x % 60)).padStart(2, '0')}`;
  const chapters = T.chapters.filter((c) => c.t !== undefined);
  const entries = !chapters.length ? [] : chapters[0].t < 10 ? chapters.map((c, i) => ({ t: i ? c.t : 0, text: c.text })) : [{ t: 0, text: 'Cold open' }, ...chapters.map((c) => ({ t: c.t, text: c.text }))];
  const brief = entries.filter((c, i) => (entries[i + 1]?.t ?? T.total) - c.t < 10);
  let chapterLines = [];
  if (entries.length && entries.length < 3) warnOnce(`episode: ${entries.length} chapter(s); YouTube shows chapters from three, so the description lists none`);
  else if (brief.length) warnOnce(`episode: chapter(s) under ten seconds (${brief.map((c) => c.text).join(', ')}); YouTube then shows no chapters at all, so the description lists none; move or merge the heading`);
  else chapterLines = entries.map((c) => `${mmss(c.t)} ${c.text}`);
  const creditsFile = path.join(FOOT, 'credits.txt');
  const credits = fs.existsSync(creditsFile) ? fs.readFileSync(creditsFile, 'utf8').trim().split('\n').filter(Boolean) : [];
  const bad = credits.filter((l) => /[<>]/.test(l));
  if (bad.length) { console.error(`episode: footage/credits.txt holds < or >, which YouTube refuses in a description: "${bad[0].slice(0, 70)}"`); process.exit(1); }
  // Every file in use is credited or named here; the first episode's footage sheet never said where the credits go.
  const inUse = [...new Set(T.shots.filter((s) => OWNER.includes(s.tag.kind) && footageFile(C, s.tag.id)).map((s) => s.tag.id))];
  const uncredited = inUse.filter((id) => !credits.some((l) => l.toLowerCase().startsWith(`${id.toLowerCase()}:`)));
  if (uncredited.length) warnOnce(`episode: ${uncredited.length} file(s) in use with no line in footage/credits.txt ("id: source, licence"): ${uncredited.join(', ')}`);
  const text = descriptionText({ chapterLines, credits, voice: `${T.N.model} ${T.N.voice}`, bedLine });
  const bytes = Buffer.byteLength(text);
  if (bytes > 5000) { console.error(`episode: the description runs ${bytes.toLocaleString('en')} bytes and YouTube takes 5,000; shorten the source titles or the credits lines`); process.exit(1); }
  return text;
}

/** The description's own words, so `check` can measure them before a word is voiced (measuredDescription). */
function descriptionText({ chapterLines, credits, voice, bedLine }) {
  const firstP = S.blocks.find((x) => x.kind === 'p');
  return [
    // An edition film's description opens with the edition's link, as the edition films' do (owner, 20 Oct 2026).
    ...(S.E ? [SITE.origin + S.E.path] : []),
    S.meta.hook || firstP.text,
    '',
    ...chapterLines, ...(chapterLines.length ? [''] : []),
    'Sources:',
    ...Object.values(S.sources).map((s, i) => `${i + 1}. ${s.pub}, ${s.title} (${s.date}) ${s.url}`),
    '',
    ...(credits.length ? ['Footage:', ...foldCredits(credits), ''] : []),
    `Voice: synthetic, ${voice}. Quotes are the speakers' own words, cited above.`,
    bedLine,
    SITE.origin,
  ].join('\n');
}

/**
 * Shots whose words outrun the stretch of footage somebody watched, from the script alone. The render stops on one
 * (pastOutPoint), but only after the voice is bought, and one at a time: the SoftBank film had four (2026-12-23).
 * The stretch is the file's own name, on disk or in the fetch manifest; the length is the words at PACE, the
 * channel's voice over four public films, 11.3 to 12.5 with their silences, so a near thing is a warning and only a
 * clear overrun fails.
 */
const PACE = 12; // characters a second, spaces included
function overlongShots() {
  const manifest = FILE.replace(/\.md$/, '.fetch.json');
  const named = fs.existsSync(manifest) ? JSON.parse(fs.readFileSync(manifest, 'utf8')).items || [] : [];
  const cuts = []; let at = 0, waiting = [];
  for (const b of S.blocks) {
    if (b.kind === 'tags') { waiting.push(...b.events); continue; }
    if (b.kind === 'clip') { cuts.push({ tag: b.tag, at }); at += b.tag.dur || 6; cuts.push({ tag: { kind: 'after' }, at }); continue; }
    if (b.kind !== 'p') continue;
    const events = [...waiting.map((e) => ({ ...e, anchor: 0 })), ...b.events]; waiting = [];
    for (const e of events) if (CUTS.includes(e.tag.kind)) cuts.push({ tag: e.tag, at: at + b.tokens.slice(0, e.anchor).join(' ').length / PACE });
    at += b.text.length / PACE + 0.55;
  }
  return cuts.flatMap(({ tag, at: t }, i) => {
    const file = ['footage', 'gag'].includes(tag.kind) && (footageFile(C, tag.id)?.file || named.find((x) => x.id === tag.id)?.file);
    const m = file && /-at-([\d.]+)-to-([\d.]+?)\.[a-z0-9]+$/i.exec(file);
    const needs = (cuts[i + 1]?.at ?? at) - t;
    // Past six beats a shot with no out-point is cut into pieces from the whole rest of the file, watched or not.
    if (!m) return tag.kind === 'footage' && file && needs > 5.4 && !/\.(jpe?g|png|webp|tiff?)$/i.test(file) ? [{ over: 0, text: `${tag.id}: its words run about ${needs.toFixed(1)} s and ${path.basename(file)} names no out-point, so later pieces come from anywhere in the rest of the file; name the stretch somebody watched (-at-A-to-B)` }] : [];
    const has = m[2] - m[1];
    return needs > has * 0.95 ? [{ over: needs / has - 1, text: `${tag.id}: its words run about ${needs.toFixed(1)} s and the stretch chosen is ${has.toFixed(1)} s; cut to something else sooner, or choose a longer stretch by eye` }] : [];
  });
}

/**
 * The description's size before anything is spoken: the render measures it too, but only once the voice is paid for,
 * and the SoftBank script ran 686 bytes over when its fetched footage got its credit lines (2026-12-23). The credits
 * are the ones on disk, or the first source's of every shot the fetch manifest names; the owner's own are unknown.
 */
function measuredDescription() {
  const file = path.join(FOOT, 'credits.txt'), manifest = FILE.replace(/\.md$/, '.fetch.json');
  const credits = fs.existsSync(file) ? fs.readFileSync(file, 'utf8').trim().split('\n').filter(Boolean) : [];
  if (fs.existsSync(manifest)) for (const it of JSON.parse(fs.readFileSync(manifest, 'utf8')).items || []) {
    if (it.sources?.[0]?.credit && !credits.some((l) => l.toLowerCase().startsWith(`${it.id.toLowerCase()}:`))) credits.push(`${it.id}: ${it.sources[0].credit}`);
  }
  const heads = S.blocks.filter((x) => x.kind === 'h2');
  return Buffer.byteLength(descriptionText({
    chapterLines: heads.length > 2 ? [...heads.map((h) => `00:00 ${h.text}`), ''] : [], credits,
    voice: `eleven_v4_turbo ${NARRATE_AS.split(':').pop()}`, bedLine: 'Music: computed from r = cos(kθ), seed 20261223; no third-party audio.',
  }));
}

async function render() {
  const issues = await check(S, { quiet: true });
  if (issues.length) { await check(S); console.error('episode: fix the check before rendering'); process.exit(1); }
  // The Short is cut from the film's narration; speaking it again here could only change the voice or spend the quota.
  if (stale() && SHORT) { console.error('episode: the narration is stale or missing for this narrator; render the film first, then the Short'); process.exit(1); }
  if (stale()) narrate(); else pace();
  const FFx = findFfmpeg();
  if (FFx.codec !== 'libx264') { console.error('episode: needs an ffmpeg with libx264'); process.exit(1); }
  const T = timeline();
  // Said before the first frame: the Short's plan, the description's length, the chapters YouTube will show, the credits.
  const music = arg('--music', 'bed');
  const bedLine = (bedFile) => bedFile === null ? 'Music: none.' : music === 'bed' ? `Music: computed from r = cos(kθ), seed ${SEED}; no third-party audio.` : `Music: ${path.basename(bedFile)} (add the licence credit here)`;
  const keep = SHORT ? shortPlan(T) : null;
  // What the Short's chapters leave out is never drawn: 43 of the PJM film's 58 tall shots were rendered, graded and
  // encoded to be thrown away (23 Dec 2026). A plain field of the same length holds each one's place, so every time in
  // the film still means what it meant and the cut below is unchanged.
  const wanted = (x) => !keep || keep.some(([a, b]) => x.t < b && x.end > a);
  if (!SHORT) describe(T, bedLine(music === 'none' ? null : music));
  // The pops, planned before the first frame too. popEnd ends one at the next tag, so one left under half a second
  // before it cannot be read and stops the render, as the re-cut refuses it (tools/cuts.mjs MIN), and two at once (two
  // on one word, which the check names too) would land on each other; one over a shot or an overlay that spends Acid
  // is Flash, one over a shot that spends none is Acid (one Acid at a time, as tools/cuts.mjs decides it; a slate's
  // key line is Acid too, so a pop over a slate turns Acid once the footage arrives). A quote with hl: counts even
  // where quoteHtml finds the phrase nowhere in its text and draws no bar, so that pop is Flash over a card with no
  // Acid on it: the safe side, never a second Acid.
  const spends = (s) => ACID_KINDS.has(s.tag.kind) || (s.tag.kind === 'quote' && !!s.tag.hl) || (OWNER.includes(s.tag.kind) && !footageFile(C, s.tag.id));
  const meets = (a, b) => a.t < b.end && a.end > b.t;
  for (const o of T.pops) {
    if (o.end - o.t < 0.5) { console.error(`episode: pop "${o.tag.text}" at ${o.t.toFixed(2)} s is left ${(o.end - o.t).toFixed(2)} s before the tag after it, too short to read; move it or give it room`); process.exit(1); }
    const other = T.pops.find((p) => p !== o && meets(p, o));
    if (other) { console.error(`episode: two pops on screen at once ("${o.tag.text}" at ${o.t.toFixed(2)} s and "${other.tag.text}" at ${other.t.toFixed(2)} s); one leaves before the next lands`); process.exit(1); }
    o.acid = !o.tag.logo && !T.shots.some((s) => meets(s, o) && spends(s)) && !T.overs.some((v) => meets(v, o)); // a logo is Flash always
  }
  const work = path.join(DIR, SHORT ? 'work-short' : 'work'); fs.rmSync(work, { recursive: true, force: true }); fs.mkdirSync(work, { recursive: true });
  const t0 = Date.now();

  // Footage past a named out-point was never looked at: stop here, before the first frame, not at that shot.
  // Every one of them, so they are mended in one go.
  const past = T.shots.filter((s) => OWNER.includes(s.tag.kind)).map((s) => [s, pastOutPoint(footageFile(C, s.tag.id), Math.max(1, Math.round(s.end * FPS) - Math.round(s.t * FPS)) / FPS)]).filter(([, p]) => p);
  for (const [s, p] of past) console.error(`episode: at ${s.t.toFixed(1)} s, ${p}`);
  if (past.length) process.exit(1);
  // Brand check over every computed surface we typed; quoted words are someone else's and are checked by --online, not by the kit.
  const b = await browser();
  const { ctx, page: pg, show, shot } = await openContext(b, C.F, { frame: 'png' });
  const brandDir = path.join(work, 'brand'); fs.mkdirSync(brandDir);

  // Each shot to its own segment on the frame grid (tools/lib/shots.mjs); R carries what runs across shots.
  const segs = [];
  const missing = new Set();
  const R = { work, brandDir, words: T.words, pg, show, shot, missing, lastChart: null, flowRing: null };
  for (let i = 0; i < T.shots.length; i++) segs.push(...(wanted(T.shots[i]) ? await renderSegment(C, R, T.shots[i], i) : [holdPlace(C, work, T.shots[i], i)]));
  // Overlays: one transparent still each, cut in and out on the word.
  const overs = [];
  for (const [j, o] of T.overs.entries()) if (wanted(o)) overs.push(await renderOverlay(C, R, o, j));
  // Pops: four stills each, three landing and the landed word (tools/lib/shots.mjs renderPop), Acid or Flash as planned above.
  const pops = [];
  for (const [j, o] of T.pops.entries()) if (wanted(o)) pops.push(await renderPop(C, R, o, j));
  // Thumbnails: a frame of the named shot, graded, with two lines of type. Up to three variants for YouTube's
  // Test & Compare (thumb/thumbframe, thumb2/thumbframe2, thumb3/thumbframe3; a variant without its own frame
  // uses the first one's): thumb.png, thumb-b.png, thumb-c.png.
  const thumbs = [['', 'thumb.png'], ['2', 'thumb-b.png'], ['3', 'thumb-c.png']]
    .filter(([n]) => S.meta[`thumb${n}`])
    .map(([n, file]) => ({ n, file, text: S.meta[`thumb${n}`], frame: S.meta[`thumbframe${n}`] || S.meta.thumbframe || '' }));
  const { W, H, M } = C;
  for (const v of SHORT ? [] : thumbs) {
    const [line1, line2 = ''] = v.text.split('/').map((x) => x.trim());
    const tm = /^(.*?)(?:(?:@|-at-)([\d.]+))?$/.exec(v.frame);
    const tid = tm[1], tat = tm[2] || '0';
    const tf = tid ? footageFile(C, tid) : null;
    let bg = '';
    if (tf) {
      const jpg = path.join(work, `thumb${v.n}-bg.jpg`);
      const tfit = tf.h > tf.w && W > H ? `scale=-2:${H},pad=${W}:${H}:(ow-iw)/2:0:color=${VOID}` : `scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H}`;
      ff([...(tf.still ? [] : ['-ss', String(tf.inPoint + +tat)]), '-i', tf.file, '-frames:v', '1', '-vf', `${tfit},${GRADE.replace(/,noise=[^,]+$/, '')}`, jpg], 'thumbnail frame');
      bg = `<img src="data:image/jpeg;base64,${fs.readFileSync(jpg).toString('base64')}" style="position:absolute;inset:0;width:${W}px;height:${H}px">`;
    }
    const th = page(C, `${bg}<div class="big" style="bottom:${M + 190}px;font-size:${fit(C, line1, line1.length > 8 ? 330 : 420)}px;color:${ACID}">${esc(line1)}</div><div class="big" style="bottom:${M}px;font-size:${fit(C, line2, 170)}px;color:${FLASH}">${esc(line2)}</div>`);
    fs.writeFileSync(path.join(brandDir, `thumb${v.n}.html`), th.replace(/<img[^>]+>/, ''));
    await show({ id: `thumb${v.n}`, html: th });
    fs.writeFileSync(path.join(work, `thumb${v.n}-1080.png`), await shot({ type: 'png' }));
    ff(['-i', path.join(work, `thumb${v.n}-1080.png`), '-vf', 'scale=1280:720', path.join(DIR, v.file)], 'thumbnail');
  }
  await ctx.close(); await b.close();
  const brand = spawnSync('node', ['tools/check-brand.cjs', brandDir], { encoding: 'utf8' });
  if (brand.status !== 0) { console.error(brand.stdout + brand.stderr); console.error('episode: a computed shot breaks the kit'); process.exit(1); }

  // Picture: concat, then the overlays.
  fs.writeFileSync(path.join(work, 'list.txt'), segs.map((s) => `file '${path.resolve(s)}'`).join('\n'));
  const body = path.join(work, 'body.mp4');
  ff(['-f', 'concat', '-safe', '0', '-i', path.join(work, 'list.txt'), '-c', 'copy', body], 'concat');

  // Sound: the narration, opened at each clip for the clip's own sound, then the bed under all of it.
  // The narration is levelled to -16 LUFS once, in two passes (measure, then apply with the measured values, linear
  // where the peaks allow), and each clip is levelled to the same figure on its own above. One dynamic loudnorm over
  // the finished track did neither well: it left a quiet clip at -50 and, once clips were levelled, lifted them 7 dB
  // above the voice as its gain trailed the speech around them (measured 2026-10-03).
  const raw = path.join(DIR, 'narration.wav');
  const meas = spawnSync('ffmpeg', ['-hide_banner', '-i', raw, '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], { encoding: 'utf8', maxBuffer: 1 << 26 });
  // The report is the last {...} on stderr, read to its own closing brace: ffmpeg 8 prints its stats line after it, and
  // reading to the end of stderr failed the PJM render after every shot was cut (ubuntu-latest's 8.0.1, 21 Dec 2026).
  const open = meas.stderr.lastIndexOf('{');
  const mj = JSON.parse(meas.stderr.slice(open, meas.stderr.indexOf('}', open) + 1));
  const narr = path.join(work, 'narration-16.wav');
  ff(['-i', raw, '-af', `loudnorm=I=-16:TP=-1.5:LRA=11:measured_I=${mj.input_i}:measured_TP=${mj.input_tp}:measured_LRA=${mj.input_lra}:measured_thresh=${mj.input_thresh}:offset=${mj.target_offset}:linear=true,aresample=48000`, '-ar', '48000', narr], 'narration level');
  const ins = ['-i', narr];
  const parts = [];
  let from = 0;
  T.clips.forEach((c, k) => {
    parts.push(`[0:a]atrim=${from}:${c.at},asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=mono[n${k}]`);
    // Each clip is trimmed to its length in the graph too (`-t 0` would mean unlimited) and levelled to the voice's
    // -16 LUFS on its own: the one loudnorm over the whole track pulled loud clips down but left a quiet one under
    // the bed (measured -50.6 LUFS against -16, 2026-10-03).
    if (c.f && hasAudio(c.f.file)) { ins.push('-ss', String(c.f.inPoint), '-t', String(c.dur), '-i', c.f.file); parts.push(`[${ins.filter((x) => x === '-i').length - 1}:a]aresample=48000,aformat=channel_layouts=mono,atrim=0:${c.dur},loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000,apad=whole_dur=${c.dur + 0.3}[c${k}]`); }
    else parts.push(`anullsrc=r=48000:cl=mono,atrim=0:${c.dur + 0.3}[c${k}]`);
    from = c.at;
  });
  parts.push(`[0:a]atrim=${from},asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=mono[nz]`);
  const order = T.clips.map((_, k) => `[n${k}][c${k}]`).join('') + '[nz]';
  parts.push(`${order}concat=n=${T.clips.length * 2 + 1}:v=0:a=1,apad=whole_dur=${T.end}[v]`);
  const voice = path.join(work, 'voice.wav');
  ff([...ins, '-filter_complex', parts.join(';'), '-map', '[v]', '-ar', '48000', voice], 'voice');

  // The sounds on the cuts (tools/sfx.py), where the script says `sfx: on`: a whoosh into a title or a gag, a thud under
  // a figure or a statement card (a slam under the one on Flash), a tick on a quote, a page, a chart, a map or a snap, a blip
  // where a chart's point lands on its word, a pop on a pop. Footage cuts get none: nineteen a minute would be noise.
  // Two within a fifth of a second are one moment, and the heavier sound has it.
  let sfxFile = null;
  if (S.meta.sfx === 'on') {
    const fx = [];
    for (const s of T.shots.filter(wanted)) {
      const k = s.tag.kind;
      if (s.t < 0.5) { /* the film's first frame lands on nothing */ }
      else if (k === 'title' || k === 'gag') fx.push({ t: s.t, kind: 'whoosh' });
      else if (k === 'card' || k === 'fig') fx.push({ t: s.t, kind: s.tag.ground === 'flash' ? 'slam' : 'thud' });
      else if (['quote', 'page', 'chart', 'map'].includes(k)) fx.push({ t: s.t, kind: 'tick' });
      if (k === 'chart' && s.landMs != null) fx.push({ t: s.t + s.landMs / 1000, kind: 'blip' });
      for (const x of s.snapAt || []) fx.push({ t: s.t + x, kind: 'tick' });
    }
    for (const o of T.pops.filter(wanted)) fx.push({ t: o.t, kind: 'pop' });
    const weight = ['tick', 'blip', 'pop', 'whoosh', 'thud', 'slam'];
    fx.sort((a, b) => a.t - b.t);
    const events = fx.filter((e, i) => !fx.some((o, j) => j !== i && Math.abs(o.t - e.t) < 0.2 && (weight.indexOf(o.kind) > weight.indexOf(e.kind) || (weight.indexOf(o.kind) === weight.indexOf(e.kind) && j < i))));
    const sd = path.join(work, 'sfx'); fs.mkdirSync(sd);
    fs.writeFileSync(path.join(sd, 'sfx.json'), JSON.stringify({ duration: T.end, events }));
    if (spawnSync('uv', ['run', '-q', 'tools/sfx.py', sd], { stdio: 'inherit' }).status === 0) sfxFile = path.join(sd, 'sfx.wav');
    else console.warn('episode: the sounds could not be made (tools/sfx.py), so this render has none');
  }

  let bedFile = null;
  if (music === 'bed') {
    const bd = path.join(work, 'bed'); fs.mkdirSync(bd);
    // bed.py ends the bed 0.6 s after a record block and fades before it, so the dove is silent, as in an edition film.
    fs.writeFileSync(path.join(bd, 'narration.json'), JSON.stringify({ duration: T.total, blocks: T.record ? [{ kind: 'record', end: T.record.end }] : [] }));
    fs.writeFileSync(path.join(bd, 'script.json'), JSON.stringify({ seed: SEED }));
    if (spawnSync('uv', ['run', '-q', 'tools/bed.py', bd], { stdio: 'inherit' }).status === 0) bedFile = path.join(bd, 'bed.wav');
  } else if (music !== 'none') bedFile = music;

  const film = SHORT ? path.join(work, 'full-tall.mp4') : path.join(DIR, `${SLUG}.mp4`);
  const fin = ['-i', body, '-i', voice];
  if (bedFile) fin.push('-i', bedFile);
  if (sfxFile) fin.push('-i', sfxFile);
  const firstStill = 2 + (bedFile ? 1 : 0) + (sfxFile ? 1 : 0); // the inputs before it are the picture and the sound
  const ov = [];
  let last = '0:v';
  // Each overlay's still is read once and its one frame held (overlay's eof_action is repeat), shown between its times.
  // Looped, it was decoded again for every frame of the film: about 8 s of a minute's encode apiece (measured 26 Oct 2026).
  overs.forEach((o, j) => {
    fin.push('-i', o.png);
    const idx = firstStill + j;
    ov.push(`[${last}][${idx}:v]overlay=0:0:enable='between(t,${o.t.toFixed(3)},${o.end.toFixed(3)})'[o${j}]`);
    last = `o${j}`;
  });
  // The pops as one sparse layer over everything (as tools/cuts.mjs composes them): each still one frame at its first
  // frame, held until the next, a transparent frame between, at 24 a second so every time lands on a frame. One input
  // for all of them, where a looped PNG input is decoded again for every frame of the film.
  const pieces = pops.flatMap((p) => p.pieces).sort((a, b) => a.t - b.t);
  if (pieces.length) {
    const clear = path.join(work, 'clear.png');
    ff(['-f', 'lavfi', '-i', `color=c=black@0.0:s=${W}x${H},format=rgba`, '-frames:v', '1', clear], 'a transparent frame');
    const total = Math.round(T.end * FPS);
    const lines = ['ffconcat version 1.0'], put = (png, n) => { if (n > 0) lines.push(`file '${path.resolve(png)}'`, `option framerate ${FPS}`, `duration ${(n / FPS).toFixed(6)}`); };
    let at = 0;
    for (const x of pieces) { const a = Math.round(x.t * FPS), e = Math.min(total, Math.round(x.end * FPS)); put(clear, a - at); put(x.png, e - a); at = Math.max(at, e); }
    put(clear, Math.max(1, total - at));
    fs.writeFileSync(path.join(work, 'pops.ffconcat'), lines.join('\n') + '\n');
    fin.push('-f', 'concat', '-safe', '0', '-i', path.join(work, 'pops.ffconcat'));
    ov.push(`[${last}][${firstStill + overs.length}:v]overlay=0:0:eof_action=repeat:format=auto[pl]`);
    last = 'pl';
  }
  const graph = [...ov];
  // The voice, the bed under it at 0.35, and the sounds at the level tools/sfx.py made them (peaks near -12 dBFS).
  const under = [];
  if (bedFile) { graph.push(`[2:a]aresample=48000,volume=0.35,apad=whole_dur=${T.end}[b]`); under.push('[b]'); }
  if (sfxFile) { graph.push(`[${bedFile ? 3 : 2}:a]aresample=48000,apad=whole_dur=${T.end}[x]`); under.push('[x]'); }
  graph.push(under.length ? `[1:a]${under.join('')}amix=inputs=${under.length + 1}:normalize=0:duration=first[a]` : '[1:a]anull[a]');
  ff([...fin, '-filter_complex', graph.join(';'), '-map', ov.length ? `[${last}]` : '0:v', '-map', '[a]',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-maxrate', '8M', '-bufsize', '16M', '-pix_fmt', 'yuv420p', '-r', String(FPS),
    '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-t', String(T.end), film], 'final mix');

  // Captions from the words; a clip's own words as one cue.
  const cues = [];
  let sent = [];
  const emit = () => { if (!sent.length) return; const k = Math.ceil(sent.length / 8), size = Math.ceil(sent.length / k); for (let i = 0; i < sent.length; i += size) { const c = sent.slice(i, i + size); cues.push({ s: c[0].s, e: c[c.length - 1].e, text: c.map((w) => w.w).join(' ') }); } sent = []; };
  for (const w of T.words) { sent.push(w); if (/[.?!]["”’)]*$/.test(w.w)) emit(); }
  emit();
  for (const c of T.clips) if (c.tag.say) cues.push({ s: c.t, e: c.t + c.dur, text: c.tag.say });
  cues.sort((a, b) => a.s - b.s);
  const ts = (x) => { const h = Math.floor(x / 3600), m = Math.floor((x % 3600) / 60), s = Math.floor(x % 60), ms = Math.round((x % 1) * 1000); return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')},${String(ms).padStart(3, '0')}`; };
  const srt = (list) => list.map((c, i) => `${i + 1}\n${ts(c.s)} --> ${ts(c.e)}\n${c.text}\n`).join('\n');
  const sources = Object.values(S.sources).map((s, i) => `${i + 1}. ${s.pub}, ${s.title} (${s.date}) ${s.url}`);
  const firstP = S.blocks.find((x) => x.kind === 'p');

  if (SHORT) {
    // The Short: the chapters named in `short:` (the first chapter by default), then the end card, cut from the
    // tall render with voice and bed cut the same way, inside YouTube's three-minute ceiling for Shorts.
    const segs = shortPlan(T);
    const cutFrames = (x) => (Math.round(x * FPS) / FPS).toFixed(4);
    // One input per piece, seeked to it: trimming several pieces from one input makes ffmpeg hold every decoded frame
    // between them in memory (a 1080x1920 film ran the sandbox out of it on 2026-09-26).
    const ins = segs.flatMap(([a, b]) => ['-ss', cutFrames(a), '-to', cutFrames(b), '-i', film]);
    const g = segs.map((_, k) => `[${k}:v]setpts=PTS-STARTPTS[v${k}];[${k}:a]asetpts=PTS-STARTPTS[a${k}]`).join(';')
      + ';' + segs.map((_, k) => `[v${k}][a${k}]`).join('') + `concat=n=${segs.length}:v=1:a=1[v][a]`;
    const short = path.join(DIR, `${SLUG}-short.mp4`);
    ff([...ins, '-filter_complex', g, '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-maxrate', '8M', '-bufsize', '16M',
      '-pix_fmt', 'yuv420p', '-r', String(FPS), '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', short], 'the Short');
    const remap = (x) => { let acc = 0; for (const [a, b] of segs) { if (x >= a && x < b) return acc + (x - a); acc += b - a; } return null; };
    const shortCues = cues.map((c) => ({ ...c, s: remap(c.s), e: remap(Math.min(c.e, segs.find(([a, b]) => c.s >= a && c.s < b)?.[1] ?? c.e) - 0.001) })).filter((c) => c.s !== null && c.e !== null);
    fs.writeFileSync(path.join(DIR, 'captions-short.srt'), srt(shortCues));
    const len = segs.reduce((n, [a, b]) => n + b - a, 0);
    const description = [...(S.E ? [SITE.origin + S.E.path] : []), S.meta.hook || firstP.text, '', 'The full film is on the channel.', '', 'Sources:', ...sources, '', `Voice: synthetic, ${T.N.model} ${T.N.voice}.`, SITE.origin].join('\n');
    fs.writeFileSync(path.join(DIR, 'meta-short.json'), JSON.stringify({
      kind: 'short', slug: SLUG, title: S.meta.title, description, file: path.basename(short), captions: 'captions-short.srt',
      thumbnail: null, categoryId: '28', licence: 'youtube', madeForKids: false, duration: Math.round(len),
    }, null, 1) + '\n');
    fs.writeFileSync(path.join(DIR, 'sheet-short.txt'), `Title: ${S.meta.title}\n\nDescription:\n${description}\n\nCaptions: captions-short.srt (English). Licence: Standard YouTube Licence. YouTube files it as a Short by its shape and length.\n`);
    console.log(`episode: ${short} ${len.toFixed(1)} s from ${segs.length - 1} chapter(s) and the ${T.record ? 'record and the dove' : 'end card'}, ${Math.round(fs.statSync(short).size / 1048576)} MB, ${((Date.now() - t0) / 60000).toFixed(1)} min wall`);
    if (missing.size) console.log(`episode: ${missing.size} shot(s) still slates: ${[...missing].join(', ')}`);
    longHolds({ shots: T.shots.filter(wanted) });
    return;
  }
  fs.writeFileSync(path.join(DIR, 'captions.srt'), srt(cues));

  const description = describe(T, bedLine(bedFile));
  fs.writeFileSync(path.join(DIR, 'meta.json'), JSON.stringify({
    kind: 'film', slug: SLUG, title: S.meta.title, description, file: path.basename(film), captions: 'captions.srt',
    thumbnail: S.meta.thumb ? 'thumb.png' : null, categoryId: '28', licence: 'youtube', madeForKids: false, duration: Math.round(T.end),
    variants: { titles: [S.meta.title, S.meta.title2, S.meta.title3].filter(Boolean), thumbnails: thumbs.map((v) => v.file) },
  }, null, 1) + '\n');
  // Test & Compare takes up to three titles and three thumbnails; the sheet lists every variant the script names.
  const titleVariants = [S.meta.title, S.meta.title2, S.meta.title3].filter(Boolean);
  const variantLines = titleVariants.length > 1 || thumbs.length > 1
    ? `\n\nTest & Compare (Studio, the video's Details, "A/B testing"):\n${titleVariants.map((t, i) => `  Title ${'ABC'[i]}: ${t}`).join('\n')}\n${thumbs.map((v, i) => `  Thumbnail ${'ABC'[i]}: ${v.file}`).join('\n')}`
    : '';
  fs.writeFileSync(path.join(DIR, 'sheet.txt'), `Title: ${S.meta.title}\n\nDescription:\n${description}\n\nCaptions: captions.srt (English). Thumbnail: thumb.png. Licence: Standard YouTube Licence.${variantLines}\n`);
  sheet(T);
  console.log(`episode: ${film} ${(T.end / 60).toFixed(1)} min, ${T.shots.length} shots, ${overs.length} overlays, ${pops.length} pops (${pops.filter((p) => p.acid).length} Acid, ${pops.filter((p) => !p.acid).length} Flash), ${Math.round(fs.statSync(film).size / 1048576)} MB, ${((Date.now() - t0) / 60000).toFixed(1)} min wall`);
  if (missing.size) console.log(`episode: ${missing.size} shot(s) still slates: ${[...missing].join(', ')}`);
  longHolds(T);
}

/** The page tags with no good capture under DIR/pages, one a line, as tools/cuts.mjs `pages` names a cut list's; a refusal is asked again. */
function pages() {
  const urls = Object.fromEntries(Object.values(S.sources).map((s) => [s.id, s.url])), named = new Set();
  for (const b of S.blocks) for (const e of (b.events || [])) {
    if (e.tag.kind !== 'page') continue;
    let name;
    try { name = shotName(SLUG, parsePage(e.tag.body, urls)); } catch { continue; } // `check` says what is wrong with it
    const file = path.join(DIR, 'pages', `${name}.json`);
    if (named.has(name) || (fs.existsSync(file) && JSON.parse(fs.readFileSync(file, 'utf8')).ok)) continue;
    named.add(name);
    console.log(e.tag.body.replace(/\s+/g, ' ').trim());
  }
}

/** A computed surface that holds past four beats of four is a static screen: say where, so the script gets another cut. */
/**
 * A static screen past four bars of four beats (14.4 s) gets another cut. Static is counted from when the picture
 * stops changing: a chart building in step with the voice, or a highlighter sweeping, is not a held screen, so after
 * a render the build (s.builtMs) is taken off; before one (sheet), the whole shot counts.
 */
function longHolds(T) {
  const held = (s) => s.end - s.t - (s.builtMs || 0) / 1000;
  const long = T.shots.filter((s) => !OWNER.includes(s.tag.kind) && !['end', 'blank', 'record', 'dove'].includes(s.tag.kind) && held(s) > 14.4);
  for (const s of long) console.warn(`episode: long hold, ${held(s).toFixed(1)} s of ${s.tag.kind} standing still${s.builtMs ? ` after ${(s.builtMs / 1000).toFixed(1)} s of build` : ''} at ${Math.floor(s.t / 60)}:${String(Math.floor(s.t % 60)).padStart(2, '0')} (${s.tag.title || s.tag.value || s.tag.text || s.tag.by || ''}); add a cut`);
}

if (STEP === 'check') { const issues = await check(S); process.exit(issues.length ? 1 : 0); }
if (STEP === 'pages') pages();
if (STEP === 'sheet') sheet(stale() ? null : timeline());
if (STEP === 'narrate') { if ((await check(S)).length) process.exit(1); narrate(); }
if (STEP === 'render' || STEP === 'all') await render();
