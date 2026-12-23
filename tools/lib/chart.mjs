/**
 * Charts for the episodes (CLAUDE.md, override 8): the screen time carries the
 * argument, so a number that has a context is shown in it. Built from the
 * dataviz method (form by job, emphasis over categorical, one axis, thin
 * recessive chrome, direct labels, the source on screen) in the brand's own
 * palette, and computed like everything else: the tag's data becomes SVG, and
 * window.__frame(ms) builds it up so the context lands first and the one
 * point the story is about lands last, on the word that says it.
 *
 * Narration in step with the picture is the largest single effect in Mayer's
 * review of multimedia learning (source/channel/brief-2026-09-26.md, 6), so
 * the render finds the word in the narration that speaks the starred value
 * and passes its time as `landMs`: the point's mark finishes and its value
 * appears on that word, and the context builds before it. Without a spoken
 * match the chart keeps its own timing (context over one beat, the point over
 * the next).
 *
 * A chart that comes back (the same bars or range after a cutaway, one row
 * added) does not build its context twice: rows already on screen in the
 * film's previous chart of the same form, same label and same value, are
 * `held` and drawn from the first frame, so only what is new builds and the
 * point lands on its word. The viewer has seen those bars; redrawing them
 * spends a beat on nothing.
 *
 * Every row lands on its own word, not only the point (2026-10-26): a row
 * whose label (a flow's or timeline's text, a bar's label) or the `@ phrase`
 * its tag gives is said while the chart is up finishes its mark and shows its
 * value on that word (`spoken`, ms per row from the render, findSaid); a row
 * nobody says keeps the chart's own clock, and land() leaves a row on its
 * word where the voice put it. The point lands on its value first, and on
 * its words where it carries none ("SIGN-OFF*" lands on "sign-off"). A
 * timeline's row shows no sooner than its axis reaches its mark, so a word
 * said in the first beat does not put a dot on an axis still drawing.
 *
 * A flow keeps its places (2026-10-26): parties sit on an ellipse at
 * 2π·i/n, so a loop that returned with one more party moved every box. Now
 * a party keeps the angle the film's earlier flows gave it (`ring`, name to
 * angle, carried across the script's flows by the render and returned from
 * here), and a newcomer takes the middle of the widest gap, among every angle
 * the ring holds, beside a party it has an edge with, so the diagram reads as
 * the same picture with one new box. The ring holds one diagram: a flow
 * sharing no party with it is a new diagram, laid out fresh, and starts the
 * ring again, so no two parties of a flow can share an angle (the first
 * version placed a newcomer among the flow's own parties only and a fresh
 * diagram over the ring's angles, and a later flow drew one box over another,
 * review of 26 Oct). Nothing goes outside the ring: the frame has no room
 * past it, and six edges at most never fill it. Where two boxes would still
 * overlap at their places (a tall frame's ellipse is narrow: 36° apart its
 * boxes touch), that flow is laid out evenly in the ring's order, so
 * neighbours stay neighbours, and the pair is reported (`overlap`) for the
 * render and `check` to say; the ring keeps the places for the flows after
 * it. An edge label wider than its edge is long breaks onto two lines, as a
 * timeline's text does, because the clear that keeps a label off its curve
 * is half the label's width along the normal, and a wide label on a short
 * edge stood 400 px off it, across another edge's label.
 *
 * A timeline keyed to the minute (2024-10-10 22:11) places its rows by the
 * clock, so a day's events spread across the axis instead of stacking at the
 * 90 px minimum beside an empty one; on one day the rows read as times, the
 * first with its day, across days as the day and the time. A text wider than
 * its room breaks onto two lines before it shrinks, so the point keeps its
 * size (2026-10-26), measured in the face's own advances (LABEL_ADV): one
 * constant per character wrapped text that fit.
 *
 * Colour is emphasis, never categorical: the point the story is about is
 * Acid, everything else Malachite, gridlines Bottle, text Flash and Malachite
 * mono. Validated with the dataviz skill's validator on Void (2026-09-26):
 * CVD separation ΔE 24.1, normal vision 28.3, both marks above 3:1. The
 * lightness-band check fails for Acid by design: that band keeps categorical
 * slots equally loud, and emphasis exists to make one slot louder.
 *
 * Departures from the dashboard specs, all because this is video: bars are
 * 52 px (64 in a Short), not 24, and labels and values 40 px, because a phone
 * shows 1080p at a third of its size and there is no hover to rescue a thin
 * mark or a small label; data-ends are square with the kit's 2 px radius cap
 * instead of 4 px. There is no tooltip and no table view; the values are all
 * direct-labelled, the source is on screen, and the description lists every
 * source. The source line sits above the bottom 12 percent of a 16:9 frame,
 * where captions and the player's controls sit; a Short keeps its lower
 * quarter and its right 120 px clear for YouTube's own title and buttons.
 *
 * Forms, by the job the data does:
 *   bars      compare magnitudes, one of them the point          Label=9.75*
 *   range     low-to-high per row (rates of an issue, a band)     Jun 2021=2.125..5.25
 *   stack     parts of one whole                                  Coupons 2034=438.75*
 *   timeline  dated events, the last one the point                2026-10-01=$10B to OpenAI*
 *             to the minute, a day's events by the clock           2024-10-10 22:11=The joke
 *   flow      money or control between parties                    SoftBank > OpenAI=$30B*
 *   line      one series over time, optional reference line       2024-01=5.1
 * A value may carry display text in brackets: Week of sale=400 (400+)*.
 * `@ phrase` after a value, outside the brackets, names the word the row lands on: Ayrey > X=SIGNS @ approval.
 */
const ACID = '#CCFF00', MAL = '#00B24F', BOTTLE = '#063B22', VOID = '#050A06', FLASH = '#FFFFFF';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

export const CHART_TYPES = ['bars', 'range', 'stack', 'timeline', 'flow', 'line'];

/** Parse the data parts of a chart tag. Returns { rows, errors }. */
export function parseChart(type, parts) {
  const rows = [], errors = [];
  for (const p of parts) {
    const star = /\*\s*$/.test(p);
    const body = p.replace(/\*\s*$/, '').trim();
    if (/\*\s+@\s/.test(body)) { errors.push(`the star goes last, after the @ phrase, or it is printed on the chart: "${p}"`); continue; }
    const eq = body.indexOf('=');
    if (eq < 0) { errors.push(`chart data "${p}" has no =`); continue; }
    const key = body.slice(0, eq).trim();
    let val = body.slice(eq + 1).trim();
    // `@ phrase` names the word the row lands on (rowPhrase); without it the row's own text or label is the cue. The
    // phrase runs to the end and holds no bracket, so an @ inside display text ("9.75 (sold @ par)") is not one.
    const at = /\s@\s+([^()]*\S)\s*$/.exec(val);
    const on = at ? at[1].trim() : null;
    if (at) val = val.slice(0, at.index).trim();
    if (type === 'flow') {
      const m = /^(.+?)\s*>\s*(.+)$/.exec(key);
      if (!m) { errors.push(`flow edge "${p}" must be "From > To=label"`); continue; }
      rows.push({ from: m[1].trim(), to: m[2].trim(), text: val, hot: star, on });
      continue;
    }
    if (type === 'timeline') {
      const d = /^(\d{4})-(\d{2})(?:-(\d{2})(?:[ T](\d{2}):(\d{2}))?)?$/.exec(key);
      if (!d || (d[4] && (+d[4] > 23 || +d[5] > 59))) { errors.push(`timeline date "${key}" must be YYYY-MM, YYYY-MM-DD or YYYY-MM-DD HH:MM`); continue; }
      rows.push({ t: Date.UTC(+d[1], +d[2] - 1, +(d[3] || 1), +(d[4] || 0), +(d[5] || 0)), date: `${d[3] ? +d[3] + ' ' : ''}${MONTHS[+d[2] - 1]} ${d[1]}`, time: d[4] ? `${d[4]}:${d[5]}` : null, text: val, hot: star, on });
      continue;
    }
    const v = /^(-?\d[\d,]*(?:\.\d+)?)(?:\s*\.\.\s*(-?\d[\d,]*(?:\.\d+)?))?\s*(?:\((.*)\))?$/.exec(val);
    if (!v) { errors.push(`chart value "${val}" must be a number, a..b, optionally (display text)`); continue; }
    const n = (s) => +s.replace(/,/g, '');
    // The number as typed (5.10 stays 5.10 on screen); the parsed value only places the mark.
    const row = { label: key, a: n(v[1]), b: v[2] !== undefined ? n(v[2]) : null, ra: v[1], rb: v[2] ?? null, show: v[3] || null, hot: star, on };
    if (type === 'line') {
      const d = /^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?$/.exec(key);
      if (!d) { errors.push(`line x "${key}" must be YYYY, YYYY-MM or YYYY-MM-DD`); continue; }
      row.t = Date.UTC(+d[1], +(d[2] || 1) - 1, +(d[3] || 1));
    }
    if (type === 'range' && row.b === null) { errors.push(`range row "${key}" needs low..high`); continue; }
    rows.push(row);
  }
  if (!rows.length) errors.push('chart has no data');
  if (type === 'flow' && rows.length > 6) errors.push('flow: six edges at most; a seventh is a second chart');
  if (['bars', 'range', 'stack'].includes(type) && rows.length > 7) errors.push(`${type}: seven rows at most; past that, fold or split`);
  return { rows, errors };
}

/* ---- the point and the word that says it ----------------------------------- */
/**
 * A number as a chart types it or the narration speaks it: digits and the
 * point only, a trailing point dropped, compared as a value ("9.75%" is 9.75,
 * "21,470." is 21470, "325" says 325.00). Null when there is no number.
 */
export const numKey = (s) => {
  const d = String(s).replace(/[^0-9.]/g, '').replace(/\.+$/, '');
  return /\d/.test(d) && Number.isFinite(+d) ? +d : null;
};

/** A bars or range row as the film shows it, for holding a row that is already on screen (chartBody's `held`). */
export const rowKey = (r) => `${r.label}=${r.ra}${r.rb !== null && r.rb !== undefined ? '..' + r.rb : ''}`;

/**
 * The values that say a chart's point: the starred row's value (both ends of
 * a range), the first number in a starred flow or timeline row's text, and a
 * line's last point, the one it labels. Empty when the point has no number.
 */
export function hotValues(type, rows) {
  if (type === 'line') { const last = rows.slice().sort((p, q) => p.t - q.t).pop(); return last ? [last.a] : []; }
  const hot = rows.filter((r) => r.hot);
  if (type === 'flow' || type === 'timeline') return hot.map((r) => /\d[\d,]*(?:\.\d+)?/.exec(r.text)).filter(Boolean).map((m) => numKey(m[0]));
  return hot.flatMap((r) => (r.b !== null ? [r.a, r.b] : [r.a]));
}

/**
 * The index of the first word ({ w }) that speaks one of `values`, or -1.
 * The scripts spell cents out so the voice reads them ("114 dollars and 50
 * cents"), so that phrase says 114.50 and matches on its first word.
 */
export function findSpoken(words, values) {
  if (!values.length) return -1;
  const says = (x) => x !== null && values.some((v) => Math.abs(v - x) < 1e-9);
  for (let i = 0; i < words.length; i++) {
    const n = numKey(words[i].w);
    if (n === null) continue;
    if (says(n)) return i;
    const [d, and, c, cents] = words.slice(i + 1, i + 5).map((x) => x.w.toLowerCase());
    if (Number.isInteger(n) && /^dollars?$/.test(d || '') && and === 'and' && /^\d{1,2}$/.test(c || '') && /^cents?\b/.test(cents || '') && says(n + +c / 100)) return i;
  }
  return -1;
}

/** A row's own words: the `@ phrase` its tag gives, else what it shows, a flow's or timeline's text or a row's label. */
export const rowPhrase = (type, r) => r.on || (type === 'flow' || type === 'timeline' ? r.text : r.label) || '';

/**
 * A word as a label and the narration agree on it: letters and digits, lowercase, a plural's or a verb's s dropped
 * ("HOLDS" says hold, "signs:" sign); a number by value. Two keys also agree when one begins the other and runs at
 * most two letters longer ("CHECKED" says check, "JUL" July), not more ("MIN" does not say minutes).
 */
const STOP = new Set('the and for with from that this per its into than then over under about after before'.split(' '));
const stem = (w) => String(w).toLowerCase().replace(/[^a-z0-9]+/g, '').replace(/s$/, '');
const keyOf = (w) => ({ k: stem(w), n: numKey(w) });
const agree = (a, b) => (a.n !== null || b.n !== null
  ? a.n !== null && b.n !== null && Math.abs(a.n - b.n) < 1e-9
  : a.k === b.k || (Math.abs(a.k.length - b.k.length) <= 2 && (a.k.startsWith(b.k) || b.k.startsWith(a.k))));
/**
 * The index of the first word ({ w }) that starts saying `phrase`, or -1: the phrase's words that carry meaning (a
 * number, or three letters or more and not a function word), its first one found and then at least half of them in
 * order, each within four words of the one before. Stricter than one shared word (spokenWord in shots.mjs, a page's
 * sweep) because two rows often share a first word ("July auction, as capped" and "July auction without the cap")
 * and a label's weak word is said in other sentences ("every"): a row drawn on the wrong word is worse than one on
 * the clock. A label of numbers alone still lands on half of them ("2025/26" on "mid-2025"); whether a year said in
 * passing should place a row is the owner's call, recorded in CLAUDE.md.
 */
export function findSaid(words, phrase) {
  const want = String(phrase || '').split(/[\s·\u2013\u2014/]+/).map(keyOf).filter((x) => x.n !== null || (x.k.length >= 3 && !STOP.has(x.k)));
  if (!want.length) return -1;
  const keys = words.map((w) => (/^\[\d+\]$/.test(w.w) ? null : keyOf(w.w))); // a citation mark is never said
  const need = Math.ceil(want.length / 2);
  for (let p = 0; p < keys.length; p++) {
    if (!keys[p] || !agree(keys[p], want[0])) continue;
    let q = p, got = 1;
    for (const x of want.slice(1)) { const j = keys.slice(q + 1, q + 5).findIndex((k) => k && agree(k, x)); if (j >= 0) { q += j + 1; got++; } }
    if (got >= need) return p;
  }
  return -1;
}

/**
 * The index of the word the chart's point lands on, or -1: a starred row's `@ phrase` when its tag gives one, else
 * the first word that says a starred value (findSpoken; a line's last point), else the first that says a starred
 * row's text or label (findSaid), so "SIGN-OFF*" lands on "sign-off" though it carries no number.
 */
export function findPoint(type, rows, words) {
  const hot = type === 'line' ? [] : rows.filter((r) => r.hot);
  for (const r of hot) if (r.on) { const i = findSaid(words, r.on); if (i >= 0) return i; }
  const i = findSpoken(words, hotValues(type, rows));
  if (i >= 0) return i;
  for (const r of hot) { const j = findSaid(words, rowPhrase(type, r)); if (j >= 0) return j; }
  return -1;
}
/** Whether a chart has a point to land: a starred value, a starred row's words, or a line's last point. */
export const hasPoint = (type, rows) => hotValues(type, rows).length > 0 || rows.some((r) => r.hot && rowPhrase(type, r));

/**
 * Where each party of a flow sits: its angle round the ellipse from the first party's place (the left in a wide
 * frame, the top in a tall one), clockwise. `ring` holds the parties the film's earlier flows placed, name to angle,
 * one diagram's worth; one of them keeps its angle. A flow with none of its parties in the ring is a new diagram:
 * it lays out fresh and evenly, as the first flow does, and the ring starts again with it, so no two parties of a
 * flow can hold one angle. Otherwise each new party, in the order the edges name it, takes the middle of the widest
 * gap between the ring's angles (every party the ring holds, in this flow or not) that ends at one it has an edge
 * with (any gap when none of its partners is placed). Returns the ring with this flow's parties in it.
 */
export function flowRing(names, rows, ring = null) {
  const TAU = 2 * Math.PI;
  if (!ring || !names.some((n) => ring.has(n))) return new Map(names.map((n, i) => [n, (TAU * i) / names.length]));
  const out = new Map(ring);
  for (const n of names.filter((x) => !out.has(x))) {
    const placed = [...out.keys()].sort((a, b) => out.get(a) - out.get(b));
    const partners = rows.filter((r) => r.from === n || r.to === n).map((r) => (r.from === n ? r.to : r.from)).filter((m) => out.has(m));
    const gaps = placed.map((m, i) => {
      const next = placed[(i + 1) % placed.length];
      const a = out.get(m), b = out.get(next) + (i + 1 < placed.length ? 0 : TAU);
      return { ends: [m, next], a, b, w: b - a };
    });
    const near = gaps.filter((g) => g.ends.some((m) => partners.includes(m)));
    const g = (near.length ? near : gaps).reduce((best, x) => (x.w > best.w ? x : best));
    out.set(n, ((g.a + g.b) / 2) % TAU);
  }
  return out;
}

/* ---- type and measure ---------------------------------------------------------- */
/**
 * Type sizes by frame, shared by the SVG and the CSS so the two never differ.
 * Wide: labels and values 40 px, mono 26, the source 24, the title 84. Tall
 * keeps the Short's own sizes and gives the point's value 56; two or three
 * bars take larger ones there (`few`, in chartBody), and the subtitle and the
 * source are 30 and 26 (26 and 22, about 8 pt on a phone, until 23 Dec 2026).
 */
export const chartSizes = (tall) => (tall
  ? { title: 96, sub: 30, foot: 26, label: 40, value: 40, hot: 56, mono: 26, name: 44, bar: 64, subGap: 36 }
  : { title: 84, sub: 26, foot: 24, label: 40, value: 40, hot: 40, mono: 26, name: 40, bar: 52, subGap: 26 });

/**
 * Martian Mono's advance per character, measured in Chromium (2026-09-26):
 * `cv` the values (wdth 90), `cm` the mono labels (wdth 75, .08em tracking),
 * `mono` the page's mono class (wdth 75, .14em). The face is monospaced, so
 * a value's width is known before the frame renders.
 */
const ADV = { cv: 0.66, cm: 0.68, mono: 0.74 };
const monoW = (s, size, cls = 'cv') => String(s).length * size * ADV[cls];
/**
 * The label face's advance per character (Bricolage Grotesque, opsz 32, wdth 90, wght 600: the `.cl` class), in
 * hundredths of an em, for the printable ASCII characters from the space to the tilde, then the marks a script
 * sets beyond them (the middle dot, the curled quotes, the dashes, the ellipsis), measured in Chromium
 * (2026-10-26); any other character counts as the mean. Their sum is a text's width to within half a percent (the
 * kerning left out), where one constant for every character wrapped a timeline's text that fit (softbank-975's
 * 1 July row, 550 px in 556 of room, read as 700) and read capitals 17 percent narrow.
 */
const LABEL_ADV = '21 25 31 57 55 87 69 15 29 29 39 45 16 29 18 32 57 30 52 52 54 53 56 44 56 56 20 18 45 45 45 38 87 59 59 59 60 51 49 61 62 25 33 59 44 81 66 62 56 62 58 56 49 62 58 86 59 56 49 30 32 29 50 49 28 51 55 50 55 51 34 52 54 24 25 51 24 81 54 53 55 55 38 48 34 54 50 76 50 53 44 32 24 31 45'.split(' ').map((x) => x / 100);
const LABEL_MARKS = { '·': 0.18, '\u2018': 0.17, '\u2019': 0.17, '\u201c': 0.34, '\u201d': 0.34, '\u2013': 0.45, '\u2014': 0.65, '\u2026': 0.65 };
const LABEL_MEAN = LABEL_ADV.reduce((a, b) => a + b, 0) / LABEL_ADV.length;
const labelW = (s, size) => [...String(s)].reduce((w, ch) => w + (LABEL_ADV[ch.charCodeAt(0) - 32] ?? LABEL_MARKS[ch] ?? LABEL_MEAN), 0) * size;
/**
 * A text wider than `room` (by `width`, px) broken onto two lines, else as it is: between two parts at the " · "
 * nearest its middle, the dot left out so no line ends on it (as a page shot's label breaks, shots.mjs), else at
 * the space nearest its middle. A text with no space stays one line, and the page shrinks it.
 */
function lines(s, width, room) {
  if (width(s) <= room) return [s];
  const mid = s.length / 2;
  const near = (re, w) => [...s.matchAll(re)].map((m) => ({ i: m.index, w })).sort((a, b) => Math.abs(a.i + a.w / 2 - mid) - Math.abs(b.i + b.w / 2 - mid))[0];
  const cut = near(/ · /g, 3) || near(/ /g, 1);
  return cut ? [s.slice(0, cut.i), s.slice(cut.i + cut.w)] : [s];
}
/**
 * Lines a string takes inside `maxW` at `adv` px per character, broken at
 * spaces only. Exact for the monospaced faces (a browser may also break after
 * a hyphen, so it never needs more); an estimate for the title, which the
 * page shrinks if it runs longer.
 */
function lineCount(s, adv, maxW) {
  const per = Math.max(1, Math.floor(maxW / adv));
  let lines = 1, n = 0;
  for (const w of String(s).split(/\s+/).filter(Boolean)) {
    const next = n ? n + 1 + w.length : w.length;
    if (next > per && n) { lines++; n = w.length; } else n = next;
  }
  return lines;
}

/** A tick step that reads: 1, 2 or 5 times a power of ten, about `n` ticks across. */
function niceStep(max, n = 5) {
  const raw = max / n, p = 10 ** Math.floor(Math.log10(raw)), f = raw / p;
  return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * p;
}
const trim = (x) => String(+x.toFixed(4));

/**
 * Re-time a build so its point lands at `landMs`: the point's value appears
 * then and its mark finishes then, its stage keeping its own length. The
 * context keeps its timing when there is room before that stage; short of
 * room it is compressed to fit, to no less than half a beat, and past that
 * both stages shrink in proportion. Durations stay linear (the kit). A row
 * on its own word (`on`) is the voice's and is not moved.
 */
function land(steps, landMs) {
  const hot = steps.filter((s) => s.hot), ctx = steps.filter((s) => !s.hot && !s.on);
  if (!hot.length) return false;
  const end = (s) => s.at + (s.kind === 'show' ? 0 : s.dur || 900);
  const h0 = Math.min(...hot.map((s) => s.at)), h1 = Math.max(...hot.map(end));
  const c1 = ctx.length ? Math.max(...ctx.map(end)) : 0;
  const lead = Math.max(0, h0 - c1) + (h1 - h0); // from the end of the context to the landing
  const c0 = Math.min(c1, 450);
  let ck = 1, hk = 1;
  if (landMs - lead < c1) {
    if (landMs - lead >= c0) ck = (landMs - lead) / c1;
    else { hk = landMs / (lead + c0); ck = c1 ? (hk * c0) / c1 : 1; }
  }
  for (const s of ctx) { s.at *= ck; if (s.kind !== 'show') s.dur = Math.max(1, (s.dur || 900) * ck); }
  for (const s of hot) {
    if (s.kind === 'show') s.at = landMs;
    else { s.at = landMs - hk * (h1 - s.at); s.dur = Math.max(1, (s.dur || 900) * hk); }
  }
  return true;
}

/**
 * A flow's labels, each at the place along its own arrow, on either side, that touches least: no box, no arrow's head, no other label,
 * nothing outside `bounds` (the source line is under it), and as few arrows as may be. Placed at the apex and no
 * further, they ran into each other wherever three arrows met one party: the Countersign pilot printed "THE COIN, 66
 * MIN" over a box, two labels across one another and one over the source line (seen 26 Oct, left until 2026-12-23).
 * The point's label is placed first, then the widest, on two lines (`narrow`) where that touches
 * less; `edges` are changed in place.
 */
function placeLabels(edges, boxes, bounds) {
  const at = (g, t) => [(1 - t) ** 2 * g.sx + 2 * t * (1 - t) * g.qx + t * t * g.ex, (1 - t) ** 2 * g.sy + 2 * t * (1 - t) * g.qy + t * t * g.ey];
  const samples = edges.map((g) => Array.from({ length: 41 }, (_, k) => at(g, k / 40)));
  const area = (p, q, m = 0) => Math.max(0, Math.min(p[2], q[2] + m) - Math.max(p[0], q[0] - m)) * Math.max(0, Math.min(p[3], q[3] + m) - Math.max(p[1], q[1] - m));
  const heads = edges.map((g) => [g.ex - 22, g.ey - 22, g.ex + 22, g.ey + 22]); // a label's own ground would cover an arrow's head
  const placed = [];
  for (const g of edges.slice().sort((a, b) => (b.hot ? 1 : 0) - (a.hot ? 1 : 0) || b.tw - a.tw)) {
    let best = null;
    for (const form of [g, g.narrow].filter(Boolean)) for (const t of [0.5, 0.42, 0.58, 0.34, 0.66, 0.26, 0.74, 0.18, 0.82]) for (const side of [1, -1]) for (const extra of [0, 16, 40]) {
      const [x, y] = at(g, t), dx = 2 * (1 - t) * (g.qx - g.sx) + 2 * t * (g.ex - g.qx), dy = 2 * (1 - t) * (g.qy - g.sy) + 2 * t * (g.ey - g.qy), n = Math.hypot(dx, dy) || 1;
      const nx = (-dy / n) * side, ny = (dx / n) * side, clear = 14 + extra + Math.abs(nx) * form.tw / 2 + Math.abs(ny) * form.th / 2;
      const mx = x + nx * clear, my = y + ny * clear, r = [mx - form.tw / 2, my - form.th / 2, mx + form.tw / 2, my + form.th / 2], own = form.tw * form.th;
      const crossed = samples.reduce((k, pts) => k + pts.filter(([px, py]) => px > r[0] && px < r[2] && py > r[1] && py < r[3]).length, 0);
      const cost = (x) => (x > 0.002 ? 15 + 60 * x : 0); // touching at all is worse than crossing an arrow
      const score = [...boxes, ...heads, ...placed].reduce((k, q) => k + cost(area(r, q, 8) / own), 0) + cost(1 - area(r, bounds) / own) + crossed + 4 * Math.abs(t - 0.5) + (side < 0 ? 0.6 : 0) + extra / 40 + (form === g ? 0 : 3);
      if (!best || score < best.score) best = { score, mx, my, r, form };
    }
    Object.assign(g, { mx: best.mx, my: best.my, ls: best.form.ls, tw: best.form.tw, th: best.form.th }); placed.push(best.r);
  }
}

/**
 * The chart as a body fragment for the episode page: SVG plus the build-up script.
 * `fmt` formats a value (unit, prefix); `W`, `H`, `M` are the frame and margin;
 * `landMs`, when the narration says the point, is when it lands, in ms from the
 * shot's first frame. `held` lists rowKey()s already on screen in the chart
 * before this one (bars and range only): those rows are drawn from the first
 * frame and take no build time. `spoken` is each row's own word, ms from the
 * shot's first frame or null, parallel to `rows` (the starred row's is
 * `landMs`); `ring` the parties earlier flows placed (flowRing). Returns
 * { body, animMs, landed, ring, overlap }, `ring` the flow's parties with their
 * angles and `overlap` the pairs of them whose boxes met at those places, so
 * the flow was laid out evenly instead (empty otherwise).
 */
export function chartBody({ type, title, sub, note, sourceLine, rows, fmt, W, H, M, ref, landMs = null, held = [], spoken = [], ring = null, full = false }) {
  const tall = H > W;
  const Z = chartSizes(tall);
  // A Short's right edge sits under YouTube's buttons: nothing a tall chart draws comes within 120 px of it
  // (128 here: a glyph's ink can overhang its advance by a few px).
  const X0 = M, X1 = tall ? W - 128 : W - M;
  // The header (title, then sub) and the foot (source, note) are measured first, so a long title or a
  // three-line source moves the plot instead of running into it.
  const titleH = lineCount(title.toUpperCase(), Z.title * 0.36, W - 2 * M) * Z.title * 0.9;
  const headBottom = M + titleH + (sub ? Z.subGap + lineCount(sub, Z.sub * ADV.mono, W - 2 * M) * Z.sub * 1.5 : 0);
  const top = Math.round(headBottom + (tall ? 80 : 50));
  const foot = sourceLine + (note ? ` · ${note}` : '');
  // Wide: the source clears the bottom 12 percent (burned-in captions, the player's controls). Tall: the lower quarter.
  const footBottom = tall ? Math.round(H * 0.24) : Math.ceil(H * 0.12) + 12;
  const footTop = H - footBottom - lineCount(foot, Z.foot * ADV.mono, X1 - X0) * Z.foot * 1.6;
  // A Short's lower quarter sits under YouTube's own title and buttons, so a tall chart ends by 72 percent of the frame.
  const bottom = Math.round(tall ? Math.min(H * 0.72, footTop - 60) : footTop - 44);
  const els = [];   // svg markup
  const steps = []; // { id, kind: 'grow'|'show'|'draw', at, dur?, hot } for the build-up
  let id = 0;
  const nid = () => `e${id++}`;
  // `fit` is the widest the text may run; the page shrinks that one label, and only it, if it runs wider.
  const text = (x, y, s, { cls = 'cl', fill = FLASH, anchor = 'start', size, fit } = {}) =>
    `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" class="${cls}" fill="${fill}" text-anchor="${anchor}"${size ? ` style="font-size:${size}px"` : ''}${fit ? ` data-fit="${Math.max(40, fit).toFixed(0)}"` : ''}>${esc(s)}</text>`;
  // Context first, the point last: context builds over one beat from 0, the hot marks over the next beat.
  const ctxAt = 0, hotAt = 900;
  // A row's two steps, its mark then its value a beat later (`gap`); on its own word (`spoken[i]`) the mark ends and
  // the value shows on that word, flagged `on` so land() leaves them where the voice put them. A held row is on
  // screen already and stays, said again or not.
  const rowSteps = (i, r, mark, kind, value, at, gap = 900, keep = false) => {
    const ms = r.hot || keep ? null : spoken[i];
    if (ms === null || ms === undefined) steps.push({ id: mark, kind, at, hot: r.hot, keep }, { id: value, kind: 'show', at: at + gap, hot: r.hot, keep });
    else { const a = Math.max(0, ms - 900); steps.push({ id: mark, kind, at: a, dur: ms - a, hot: false, on: true }, { id: value, kind: 'show', at: ms, hot: false, on: true }); }
  };
  let ringOut; // a flow's parties with their angles, for the next flow
  let overlap = []; // the pairs of a flow's boxes that met at the ring's places, so it was laid out evenly
  const blockTop = (blockH) => Math.round(top + Math.max(0, (bottom - top - blockH) / 2));
  const val = (r, which = 'a') => (r.show && (which === 'b' || r.b === null) ? r.show : fmt(r[which === 'a' ? 'ra' : 'rb'] ?? r[which]));
  const vsize = (r) => (r.hot ? Z.hot : Z.value);

  if (type === 'bars' || type === 'range') {
    const hi = Math.max(...rows.map((r) => (r.b ?? r.a)));
    const step = niceStep(hi);
    // Two or three bars in a Short: each number stands over its bar, large, and the longest bar runs the width. Beside
    // the bar, at the sizes five rows need, two rows were thin strips adrift in a tall black frame (the PJM Short,
    // 23 Dec 2026), and the number took a third of the bar's room. Where a long source leaves a row under 270 px the
    // number would be smaller than its label, so it stays beside the bar.
    const few = tall && type === 'bars' && rows.length <= 3 && (bottom - top) / rows.length >= 270;
    // Where that leaves a Short's rows too short (four of them, or a long source under three), the label and its number
    // share a line over the bar, the number at the right at up to 104 px, and the longest bar still runs the width.
    // The number gives way to a long label, down to 52 px; past that the label keeps a line of its own, as before.
    const lineV = Math.min(...rows.map((r) => (X1 - X0 - 28 - labelW(r.label, 44)) / (val(r).length * ADV.cv)));
    const lined = full && tall && type === 'bars' && !few && (bottom - top) / rows.length >= 160 && lineV >= 52;
    // The same in an episode's wide film (`full`): the label over its bar, the number beside it at up to 104 px, the rows
    // sharing the height the title and the source leave them.
    const roomy = full && !tall && type === 'bars' && rows.length <= 3;
    const bigH = Math.min(270, (bottom - top) / rows.length), bigBar = Math.max(52, Math.min(120, bigH - 58 - 44));
    const bigV = Math.min(104, bigBar, (0.32 * (X1 - X0)) / (Math.max(...rows.map((r) => val(r).length)) * ADV.cv));
    // Four rows and more keep the label beside the bar, in a column, at the largest size up to 52 px that a third of the
    // width holds; labels too long for that at the base size sit above their bars as before.
    const wideLab = full && !tall && type === 'bars' && !roomy ? Math.min(52, Math.floor((0.33 * (X1 - X0)) / (Math.max(...rows.map((r) => r.label.length)) * 0.5))) : 0;
    const rung = wideLab > Z.label;
    const vsize = (r) => (roomy ? Math.round(r.hot ? bigV : bigV * 0.82) : rung ? (r.hot ? 72 : 58) : r.hot ? Z.hot : Z.value);
    const max = few || lined || roomy ? hi : Math.ceil(hi / step) * step;
    const f = (v) => v / max;
    // Wide frames give short labels a column of their own (a range always has one), so five rows fit at full
    // size; long labels sit above their bar, where they have the width of the frame.
    const colLab = rung ? wideLab : Z.label, longest = Math.max(...rows.map((r) => r.label.length * colLab * 0.5));
    const column = rung || (!tall && !roomy && (type === 'range' || longest <= 0.24 * (X1 - X0)));
    const colW = column ? Math.min(Math.max(longest, 160), (rung ? 0.33 : 0.3) * (X1 - X0)) + 40 : 0;
    // The scale leaves room for every value label inside the margins: a bar's value right of its end, a
    // range's low value left of its first dot (clear of the label column) and its high value right of its last.
    let px0 = X0 + colW, px1 = X1;
    for (let k = 0; k < 3; k++) for (const r of rows) {
      if (few || lined) continue;
      if (type === 'bars') { if (f(r.a) > 0) px1 = Math.min(px1, px0 + (X1 - 18 - monoW(val(r), vsize(r)) - px0) / f(r.a)); continue; }
      const fa = f(r.a), fb = f(r.b);
      if (fb > 0) px1 = Math.min(px1, (X1 - 22 - monoW(val(r, 'b'), vsize(r)) - px0 * (1 - fb)) / fb);
      if (fa < 1) px0 = Math.max(px0, (X0 + colW + 22 + monoW(val(r, 'a'), vsize(r)) - px1 * fa) / (1 - fa));
    }
    const sx = (v) => px0 + (px1 - px0) * f(v);
    const band = type === 'range' ? 60 : 0; // a range's tick labels run under its rows
    const rowH = Math.min(few ? 350 : lined ? 240 : roomy ? 270 : rung ? 150 : column ? 120 : tall ? 230 : 150, (bottom - top - band) / rows.length);
    // Tall frames centre the block in the space they have; wide frames hang it under the title.
    const ptop = tall ? blockTop(rowH * rows.length + band) : top;
    const lab = roomy ? 50 : Z.label, above = lab * 0.8 + (roomy ? 18 : 16); // a label above its mark: its baseline, then the gap to the mark
    // Gridlines: hairline, solid, Bottle; tick labels mono Malachite along the bottom. Bars show no grid (every value is labelled).
    if (type === 'range') {
      for (let v = 0; v <= max + 1e-9; v += step) {
        els.push(`<line x1="${sx(v).toFixed(1)}" x2="${sx(v).toFixed(1)}" y1="${ptop}" y2="${ptop + rowH * rows.length}" stroke="${BOTTLE}" stroke-width="1"/>`);
        els.push(text(sx(v), ptop + rowH * rows.length + 44, fmt(+trim(v)), { cls: 'cm', fill: MAL, anchor: 'middle' }));
      }
    } else if (!few && !lined && !roomy) els.push(`<line x1="${px0}" x2="${px0}" y1="${ptop - 10}" y2="${ptop + rowH * rows.length - 10}" stroke="${BOTTLE}" stroke-width="2"/>`);
    rows.forEach((r, i) => {
      const y = ptop + rowH * i;
      const colour = r.hot ? ACID : MAL;
      const at = r.hot ? hotAt : ctxAt;
      const keep = !r.hot && held.includes(rowKey(r)); // on screen in the previous chart: drawn, not built
      const e = nid(), v = nid(), size = vsize(r);
      if (few) {
        // From the row's top: the label, the number, the bar, then the space to the next row, the number taking what
        // the rest leave it (its capitals are 0.72 of its size) and never more than the frame's width.
        const lab = 48, bh = Math.max(40, Math.min(76, rowH * 0.22)), room = (rowH - lab * 0.8 - bh - 32 - 36 - 52) / 0.72; // 36 under the number: a comma hangs a sixth of its size
        const vs = Math.min(room, r.hot ? 128 : 88, (X1 - px0) / (val(r).length * ADV.cv)), ny = y + lab * 0.8 + 32 + vs * 0.72, by = ny + 36, len = sx(r.a) - px0;
        els.push(text(px0, y + lab * 0.8, r.label, { fit: X1 - px0, size: lab }));
        els.push(`<g id="${v}">${text(px0, ny, val(r), { cls: 'cv', size: Math.round(vs) })}</g>`);
        els.push(`<rect id="${e}" x="${px0}" y="${by.toFixed(1)}" width="${len.toFixed(1)}" height="${bh.toFixed(0)}" rx="2" fill="${colour}" data-w="${len.toFixed(1)}"/>`);
        rowSteps(i, r, e, 'grow', v, at, 900, keep);
      } else if (lined) {
        const vs = Math.min(r.hot ? 104 : 84, (rowH - 116) / 0.72, lineV), base = y + vs * 0.72, bh = Math.max(40, Math.min(72, rowH - vs * 0.72 - 72));
        const by = base + 26, len = sx(r.a) - px0, vw = monoW(val(r), vs);
        els.push(text(px0, base, r.label, { fit: X1 - px0 - vw - 28, size: 44 }));
        els.push(`<g id="${v}">${text(X1, base, val(r), { cls: 'cv', anchor: 'end', size: Math.round(vs) })}</g>`);
        els.push(`<rect id="${e}" x="${px0}" y="${by.toFixed(1)}" width="${len.toFixed(1)}" height="${bh.toFixed(0)}" rx="2" fill="${colour}" data-w="${len.toFixed(1)}"/>`);
        rowSteps(i, r, e, 'grow', v, at, 900, keep);
      } else if (type === 'bars') {
        const bh = roomy ? bigBar : rung ? Math.min(84, rowH - 36) : Math.max(24, Math.min(Z.bar, column ? rowH - 36 : rowH - above - 24));
        const by = column ? y + (rowH - bh) / 2 : y + above, len = sx(r.a) - px0;
        if (column) els.push(text(X0, by + bh / 2 + colLab * 0.35, r.label, { fit: colW - 24, size: rung && colLab }));
        else els.push(text(px0, y + lab * 0.8, r.label, { fit: X1 - px0, size: roomy && lab }));
        els.push(`<rect id="${e}" x="${px0}" y="${by.toFixed(1)}" width="${len.toFixed(1)}" height="${bh}" rx="2" fill="${colour}" data-w="${len.toFixed(1)}"/>`);
        els.push(`<g id="${v}">${text(px0 + len + 18, by + bh / 2 + size * 0.36, val(r), { cls: 'cv', size: size !== Z.value && size })}</g>`);
        rowSteps(i, r, e, 'grow', v, at, 900, keep);
      } else {
        const ly = column ? y + rowH / 2 : y + above + 14 + Z.hot * 0.36;
        if (column) els.push(text(X0, ly + Z.label * 0.35, r.label, { fit: colW - 24 }));
        else els.push(text(X0, y + Z.label * 0.8, r.label, { fit: X1 - X0 }));
        const xa = sx(r.a), xb = sx(r.b);
        els.push(`<line id="${e}" x1="${xa.toFixed(1)}" x2="${xb.toFixed(1)}" y1="${ly}" y2="${ly}" stroke="${colour}" stroke-width="6" data-len="${(xb - xa).toFixed(1)}"/>`);
        const big = size !== Z.value && size;
        els.push(`<g id="${v}"><circle cx="${xa.toFixed(1)}" cy="${ly}" r="11" fill="${colour}" stroke="${VOID}" stroke-width="3"/><circle cx="${xb.toFixed(1)}" cy="${ly}" r="11" fill="${colour}" stroke="${VOID}" stroke-width="3"/>`
          + `${text(xa - 22, ly + size * 0.36, val(r, 'a'), { cls: 'cv', anchor: 'end', size: big })}${text(xb + 22, ly + size * 0.36, val(r, 'b'), { cls: 'cv', size: big })}</g>`);
        rowSteps(i, r, e, 'draw', v, at, 900, keep);
      }
    });
  }

  if (type === 'stack') {
    const total = rows.reduce((s, r) => s + r.a, 0);
    // An episode's film has the room for two or three rows at half as large again (`full`).
    const roomy = full && rows.length <= 3, lab = roomy ? (tall ? 54 : 60) : Z.label, vsize = (r) => (roomy ? (r.hot ? 84 : 60) : r.hot ? Z.hot : Z.value);
    const h = roomy ? (tall ? 240 : 190) : tall ? 120 : 96, gap = 2, key = Math.round(lab * 0.6);
    // Labels under the bar as a list with a key mark, so a thin segment never clips its own label.
    const first = h + 64 + Math.max(lab, roomy ? 84 : Z.hot) * 0.72; // the bar's top to the list's first baseline
    const ideal = Math.max(lab, roomy ? 84 : Z.hot) + 40;
    const y = tall ? blockTop(first + ideal * (rows.length - 1) + 20) : top + 10;
    const sp = Math.min(ideal, (bottom - y - first) / Math.max(1, rows.length - 1));
    let x = X0;
    const usable = X1 - X0 - gap * (rows.length - 1);
    rows.forEach((r, i) => {
      const w = (usable * r.a) / total, e = nid(), v = nid(), size = vsize(r);
      const colour = r.hot ? ACID : MAL, op = r.hot ? 1 : i % 2 ? 0.62 : 1;
      els.push(`<rect id="${e}" x="${x.toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="${h}" rx="2" fill="${colour}" fill-opacity="${op}" data-w="${w.toFixed(1)}"/>`);
      const ly = y + first + i * sp, vw = monoW(val(r), size);
      els.push(`<g id="${v}"><rect x="${X0}" y="${(ly - key).toFixed(1)}" width="${key}" height="${key}" rx="2" fill="${colour}" fill-opacity="${op}"/>${text(X0 + key + 18, ly, r.label, { fit: X1 - vw - 32 - (X0 + key + 18), size: roomy && lab })}${text(X1, ly, val(r), { cls: 'cv', anchor: 'end', size: size !== Z.value && size })}</g>`);
      const at = (i * 900) / rows.length;
      rowSteps(i, r, e, 'grow', v, r.hot ? hotAt : at, 450);
      x += w + gap;
    });
  }

  if (type === 'timeline') {
    const t0 = Math.min(...rows.map((r) => r.t)), t1 = Math.max(...rows.map((r) => r.t));
    const span = Math.max(1, t1 - t0);
    const axis = nid();
    const sorted = rows.slice().sort((p, q) => p.t - q.t);
    // Rows timed to the minute on one day read by the clock, the first with its day; across days a timed row keeps
    // its day and adds the time; dated to the day, the day. A text wider than its room (in the face's own advances,
    // labelW) breaks onto two lines, each fitted on its own, so the point keeps its size where one line would shrink.
    const day = (t) => Math.floor(t / 864e5);
    const oneDay = rows.every((r) => r.time) && new Set(rows.map((r) => day(r.t))).size === 1;
    const when = (r) => (oneDay ? (r === sorted[0] ? `${r.date} · ${r.time}` : r.time) : r.time ? `${r.date} · ${r.time}` : r.date);
    const wrap = (s, size, room) => lines(s, (x) => labelW(x, size), room);
    // A row shows on its own word when it has one, else on the chart's clock, the point after every other row. On its
    // word it waits for the axis, which draws over the first beat, to reach its mark (`reach`, ms): a word said in
    // that beat put a dot past the end of a half-drawn axis (review, 26 Oct).
    const showAt = (r, i, reach = 0) => {
      const ms = r.hot ? null : spoken[i];
      return ms === null || ms === undefined ? { at: r.hot ? 900 + rows.length * 450 : 900 + i * 450, hot: r.hot } : { at: Math.max(ms, reach), hot: false, on: true };
    };
    if (!tall) {
      // An episode's film (`full`) sets a timeline at half as large again: five dates stood adrift in a black frame.
      const T = full ? { label: 54, hot: 60, mono: 34, drop: 14 } : { ...Z, drop: 0 };
      const ay = top + (bottom - top) / 2, pad = full ? 230 : 200;
      const sx0 = (t) => X0 + pad + ((X1 - X0 - 2 * pad) * (t - t0)) / span;
      // Events days apart would touch: keep 90 px between neighbours, pushing later ones right (dates stay labelled, so no value is misread).
      const xs = new Map(); let prev = -Infinity;
      for (const r of sorted) { const x = Math.max(sx0(r.t), prev + 90); xs.set(r, x); prev = x; }
      els.push(`<line id="${axis}" x1="${X0}" x2="${X1}" y1="${ay}" y2="${ay}" stroke="${MAL}" stroke-width="2" data-len="${X1 - X0}"/>`);
      steps.push({ id: axis, kind: 'draw', at: 0, hot: false });
      rows.forEach((r, i) => {
        // Above and below the axis in turn; a label may run as wide as the room to its same-side neighbours and the frame.
        const k = sorted.indexOf(r), x = xs.get(r), up = k % 2 === 0, e = nid();
        const room = Math.min(2 * (x - 0.8 * M), 2 * (W - 0.8 * M - x), ...[sorted[k - 2], sorted[k + 2]].filter(Boolean).map((o) => Math.abs(xs.get(o) - x) - 32));
        const colour = r.hot ? ACID : MAL, size = r.hot ? T.hot : T.label;
        const ls = wrap(r.text, size, room), lh = size * 1.05;
        // The text's baseline (its last line's above the axis, its first below); the date sits on the far side of it.
        const ty = up ? ay - 80 : ay + 84 + T.drop + size * 0.95;
        const dy = up ? ty - (ls.length - 1) * lh - size * 0.95 - 16 : ay + 76 + T.drop / 2;
        els.push(`<g id="${e}"><line x1="${x.toFixed(1)}" x2="${x.toFixed(1)}" y1="${ay}" y2="${up ? ay - 60 : ay + 44}" stroke="${colour}" stroke-width="2"/><circle cx="${x.toFixed(1)}" cy="${ay}" r="12" fill="${colour}" stroke="${VOID}" stroke-width="3"/>`
          + `${text(x, dy, when(r), { cls: 'cm', fill: MAL, anchor: 'middle', size: full && T.mono, fit: room })}${ls.map((l, j) => text(x, up ? ty - (ls.length - 1 - j) * lh : ty + j * lh, l, { anchor: 'middle', size: (full || size !== Z.label) && size, fit: room })).join('')}</g>`);
        steps.push({ id: e, kind: 'show', ...showAt(r, i, Math.ceil((900 * (x - X0)) / (X1 - X0))) });
      });
    } else {
      // Two or three rows have the whole frame, so each is set half as large again (the SpaceX Short, 2026-12-23), as
      // two or three bars are.
      const big = sorted.length <= 3 ? 1.5 : 1, when2 = Math.round(Z.mono * big);
      const ax = X0 + 20, gapY = Math.round((110 + Z.hot / 2) * big);
      const sy0 = (t) => top + 20 + ((bottom - top - 80) * (t - t0)) / span;
      // Same rule as the wide axis: room for a date and the point's label between neighbours (a second line of text
      // adds its height), pushed down, then pulled back up if the last would pass the end, which a second line of
      // the last row's text brings up by its height.
      const room = X1 - ax - 44, size = (r) => Math.round((r.hot ? Z.hot : Z.label) * big);
      const wrapped = new Map(sorted.map((r) => [r, wrap(r.text, size(r), room)]));
      const extra = (r) => (wrapped.get(r).length - 1) * size(r) * 1.05;
      const need = (r) => gapY + extra(r);
      const ys = sorted.map((r) => sy0(r.t));
      for (let i = 1; i < ys.length; i++) ys[i] = Math.max(ys[i], ys[i - 1] + need(sorted[i - 1]));
      const end = bottom - 90 * big - extra(sorted[sorted.length - 1]);
      if (ys[ys.length - 1] > end) { ys[ys.length - 1] = end; for (let i = ys.length - 2; i >= 0; i--) ys[i] = Math.min(ys[i], ys[i + 1] - need(sorted[i])); }
      const at = new Map(sorted.map((r, i) => [r, ys[i]]));
      els.push(`<line id="${axis}" x1="${ax}" x2="${ax}" y1="${top}" y2="${bottom}" stroke="${MAL}" stroke-width="2" data-len="${bottom - top}"/>`);
      steps.push({ id: axis, kind: 'draw', at: 0, hot: false });
      rows.forEach((r, i) => {
        const y = at.get(r), e = nid(), colour = r.hot ? ACID : MAL, ls = wrapped.get(r);
        els.push(`<g id="${e}"><circle cx="${ax}" cy="${y.toFixed(1)}" r="14" fill="${colour}" stroke="${VOID}" stroke-width="3"/>${text(ax + 44, y + (big > 1 ? 14 : -12), when(r), { cls: 'cm', fill: MAL, size: big > 1 && when2, fit: room })}${ls.map((l, j) => text(ax + 44, y + (big > 1 ? 36 : 22) + size(r) * 0.72 + j * size(r) * 1.05, l, { size: size(r) !== Z.label && size(r), fit: room })).join('')}</g>`);
        steps.push({ id: e, kind: 'show', ...showAt(r, i, Math.ceil((900 * (y - top)) / (bottom - top))) });
      });
    }
  }

  if (type === 'flow') {
    const names = [];
    for (const r of rows) for (const n of [r.from, r.to]) if (!names.includes(n)) names.push(n);
    // Two or three parties in an episode's film have the room to be read from across one (`full`).
    // In a Short, three run down the page, left, right, left, with their arrows between: on the narrow ellipse the lower
    // two stood 30 px apart with an arrow in the gap (SoftBank's and CleanSpark's, 23 Dec 2026).
    // The names shrink together until every box stands in the frame and each arrow has 40 px to run before it turns
    // down; a label is never under 30 px in a Short, so past 32 the ellipse stays.
    const runW = (n, size) => Math.max(200, Math.round(n.length * size * 0.5 + 64)), wide = X1 - X0;
    const clears = (size) => { const [a, b, c] = names.map((n) => runW(n, size)); return Math.max(a, b, c) <= wide && Math.max(a, c) + b / 2 + 54 <= wide && b + Math.max(a, c) / 2 + 54 <= wide; };
    const runName = full && tall && names.length === 3 ? [56, 52, 48, 44, 40, 36, 32].find(clears) : undefined;
    const run = runName !== undefined;
    const T = run ? { name: runName, hot: 66, mono: 38 } : !full || tall || names.length > 4 ? Z : names.length > 3 ? { name: 50, hot: 58, mono: 34 } : { name: 60, hot: 64, mono: 36 };
    const boxW = (s) => Math.max(200, Math.round(s.length * T.name * 0.5 + 64)), boxH = Math.round(T.name * 1.9);
    const half = Math.max(...names.map(boxW)) / 2;
    // A flow has no subtitle band to keep clear: it takes the frame from under the title to above the source line.
    const ftop = top - (tall ? 60 : 40), cx = (X0 + X1) / 2, cy = ftop + (bottom - ftop) / 2;
    const rx = tall ? (X1 - X0) / 2 - half : Math.min(640, (X1 - X0) / 2 - half - 40), ry = tall ? (bottom - ftop) / 2 - 110 : (bottom - ftop) / 2 - 50;
    // Parties on an ellipse, the first at the left (wide) or the top (tall), clockwise; a party an earlier flow of the
    // film placed keeps its angle, a newcomer takes a gap beside a party it joins (flowRing). Where two boxes would
    // meet at those places (the tall ellipse is 308 px wide and a box 264: 36° apart they touch), this flow is laid
    // out evenly in the ring's order instead, so neighbours stay neighbours, and the pairs are reported (`overlap`);
    // the ring keeps the places for the flows after it.
    ringOut = flowRing(names, rows, ring);
    const at = (a) => { const t = (tall ? -Math.PI / 2 : Math.PI) + a; return [cx + rx * Math.cos(t), cy + ry * Math.sin(t)]; };
    let pos = names.map((n) => at(ringOut.get(n)));
    const box = (i) => { const [x, y] = pos[i], w = boxW(names[i]); return [x - w / 2, y - boxH / 2, x + w / 2, y + boxH / 2]; };
    const meets = (p, q) => p[0] < q[2] + 8 && q[0] < p[2] + 8 && p[1] < q[3] + 8 && q[1] < p[3] + 8;
    if (run) pos = names.map((n, i) => [i === 1 ? X1 - boxW(n) / 2 : X0 + boxW(n) / 2, ftop + 40 + boxH / 2 + (i * (bottom - ftop - 40 - boxH)) / 2]);
    else if (ring && names.some((n) => ring.has(n))) {
      for (let i = 0; i < names.length; i++) for (let j = i + 1; j < names.length; j++) if (meets(box(i), box(j))) overlap.push([names[i], names[j]]);
      if (overlap.length) { const order = names.slice().sort((a, b) => ringOut.get(a) - ringOut.get(b)); pos = names.map((n) => at((2 * Math.PI * order.indexOf(n)) / names.length)); }
    }
    names.forEach((n, i) => {
      const [x, y] = pos[i], w = boxW(n);
      els.push(`<rect x="${(x - w / 2).toFixed(1)}" y="${(y - boxH / 2).toFixed(1)}" width="${w}" height="${boxH}" rx="2" fill="${VOID}" stroke="${FLASH}" stroke-width="2"/>${text(x, y + T.name * 0.33, n, { cls: 'cn', anchor: 'middle', fit: w - 32, size: T !== Z && T.name })}`);
    });
    els.unshift(`<defs><marker id="ha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="${ACID}"/></marker><marker id="hm" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="${MAL}"/></marker></defs>`);
    const edges = [];
    const geo = rows.map((r) => {
      const a = pos[names.indexOf(r.from)], b = pos[names.indexOf(r.to)];
      const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1;
      // Down the page (`run`) an arrow leaves its box by the side and lands square on the next one's top or bottom, so
      // its head is never under a box; between the two at the left it runs straight, 40 px off centre each way.
      const side = run && Math.abs(names.indexOf(r.from) - names.indexOf(r.to)) === 1, up = Math.sign(dy);
      const shift = run && !side ? 40 * up : 0;
      const elbow = side ? { sx: a[0] + (Math.sign(dx) * boxW(r.from)) / 2 + Math.sign(dx) * 14, sy: a[1], qx: b[0], qy: a[1], ex: b[0], ey: b[1] - up * (boxH / 2 + 16) }
        : { sx: Math.min(a[0], b[0]) + shift, sy: a[1] + up * (boxH / 2 + 14), qx: Math.min(a[0], b[0]) + shift, qy: (a[1] + b[1]) / 2, ex: Math.min(a[0], b[0]) + shift, ey: b[1] - up * (boxH / 2 + 16) };
      // Leave the boxes: start and end short of the centres; bend to the left of travel so A>B and B>A never overlap.
      const ux = dx / len, uy = dy / len, nx = -uy, ny = ux;
      // Leave each box at its edge in the direction of travel (half its width going sideways, half its height going up or down).
      const exit = (name) => Math.min(boxW(name) / 2 / Math.max(1e-6, Math.abs(ux)), boxH / 2 / Math.max(1e-6, Math.abs(uy))) + 16;
      const off = (d) => Math.min(len / 3, exit(d === 'a' ? r.from : r.to));
      const bend = Math.min(170, Math.max(70, len * 0.24));
      const { sx, sy, ex, ey, qx, qy } = run ? elbow : { sx: a[0] + ux * off('a') + nx * 22, sy: a[1] + uy * off('a') + ny * 22,
        ex: b[0] - ux * off('b') + nx * 22, ey: b[1] - uy * off('b') + ny * 22, qx: (a[0] + b[0]) / 2 + nx * bend, qy: (a[1] + b[1]) / 2 + ny * bend };
      // The point's label is a value, set large in mono; the others are small mono labels. A label wider than its
      // edge is long breaks onto two lines (lines()): the clear below is half the label's width along the normal,
      // and a wide label on a short edge stood 400 px off it, across another edge's label ("THE COIN, 66 MIN" on the
      // stranger's edge to X, review of 26 Oct).
      const cls = r.hot ? 'cv' : 'cm', size = r.hot ? T.hot : T.mono;
      const ls = lines(r.text, (s) => monoW(s, size, cls), len), lh = size * 1.5;
      // The label sits just outside the curve's apex, on the side it bends to, so a pair of opposite edges never share a
      // label spot: clear of the curve by its own half-extent along the bend, and kept inside the frame's margins.
      const tw = Math.max(80, Math.max(...ls.map((s) => monoW(s, size, cls))) + 28), th = Math.round(lh * ls.length);
      const clear = 14 + Math.abs(nx) * tw / 2 + Math.abs(ny) * th / 2;
      const mx = Math.min(X1 - tw / 2, Math.max(X0 + tw / 2, 0.25 * sx + 0.5 * qx + 0.25 * ex + nx * clear)), my = 0.25 * sy + 0.5 * qy + 0.25 * ey + ny * clear;
      const g = { sx, sy, qx, qy, ex, ey, cls, size, ls, lh, tw, th, mx, my, hot: r.hot };
      const two = lines(r.text, (s) => monoW(s, size, cls), monoW(r.text, size, cls) * 0.62); // the same on two lines, if it has two words
      if (two.length === 2 && ls.length === 1) g.narrow = { ls: two, tw: Math.max(80, Math.max(...two.map((s) => monoW(s, size, cls))) + 28), th: Math.round(lh * 2) };
      return g;
    });
    if (full) placeLabels(geo, names.map((n, i) => box(i)), [X0, ftop - 10, X1, bottom + 30]);
    rows.forEach((r, i) => {
      const { sx, sy, qx, qy, ex, ey, cls, size, ls, lh, tw, th, mx, my } = geo[i];
      const e = nid(), l = nid(), colour = r.hot ? ACID : MAL;
      edges.push(`<path id="${e}" d="M${sx.toFixed(1)},${sy.toFixed(1)}Q${qx.toFixed(1)},${qy.toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)}" fill="none" stroke="${colour}" stroke-width="${r.hot ? 5 : 3}" marker-end="url(#${r.hot ? 'ha' : 'hm'})"/>`
        + `<g id="${l}"><rect x="${(mx - tw / 2).toFixed(1)}" y="${(my - th / 2).toFixed(1)}" width="${tw.toFixed(1)}" height="${th}" rx="2" fill="${VOID}"/>${ls.map((s, j) => text(mx, my + (j - (ls.length - 1) / 2) * lh + size * 0.36, s, { cls, fill: r.hot ? ACID : FLASH, anchor: 'middle', size: (r.hot || T !== Z) && size })).join('')}</g>`);
      rowSteps(i, r, e, 'draw', l, r.hot ? 900 * rows.length : 900 * i);
    });
    // Edges under the boxes, so an arrow never crosses a name.
    els.splice(1, 0, ...edges);
  }

  if (type === 'line') {
    const pts = rows.slice().sort((p, q) => p.t - q.t);
    const t0 = pts[0].t, t1 = pts[pts.length - 1].t;
    const hi = Math.max(...pts.map((p) => p.a), ref ? ref.v : -Infinity), lo = Math.min(0, ...pts.map((p) => p.a));
    const step = niceStep(hi - lo), max = Math.ceil(hi / step) * step;
    const ticks = [];
    for (let v = lo; v <= max + 1e-9; v += step) ticks.push(v);
    const last = pts[pts.length - 1], size = Z.hot;
    const refText = ref ? `${fmt(ref.r ?? ref.v)} ${ref.label}` : '';
    // Tick labels left of the plot, the last value and the reference's label right of it, each measured.
    const px0 = X0 + 24 + Math.max(...ticks.map((v) => monoW(fmt(+trim(v)), Z.mono, 'cm')));
    const px1 = X1 - Math.max(22 + monoW(val(last), size), ref ? 16 + monoW(refText, Z.mono, 'cm') : 0);
    const sx = (t) => px0 + ((px1 - px0) * (t - t0)) / Math.max(1, t1 - t0);
    const sy = (v) => bottom - 40 - ((bottom - 40 - top) * (v - lo)) / (max - lo);
    for (const v of ticks) {
      els.push(`<line x1="${px0}" x2="${px1}" y1="${sy(v).toFixed(1)}" y2="${sy(v).toFixed(1)}" stroke="${BOTTLE}" stroke-width="1"/>${text(px0 - 20, sy(v) + Z.mono * 0.36, fmt(+trim(v)), { cls: 'cm', fill: MAL, anchor: 'end' })}`);
    }
    const yr = (t) => new Date(t).getUTCFullYear();
    els.push(text(px0, bottom + 10, `${MONTHS[new Date(t0).getUTCMonth()]} ${yr(t0)}`, { cls: 'cm', fill: MAL }), text(px1, bottom + 10, `${MONTHS[new Date(t1).getUTCMonth()]} ${yr(t1)}`, { cls: 'cm', fill: MAL, anchor: 'end' }));
    if (ref) {
      const r = nid();
      // The reference's label moves off the last value's line when the two would touch.
      const clear = (size + Z.mono) * 0.6, dv = sy(ref.v) - sy(last.a);
      const ry = Math.abs(dv) < clear ? sy(last.a) + (dv >= 0 ? clear : -clear) : sy(ref.v);
      els.push(`<g id="${r}"><line x1="${px0}" x2="${px1}" y1="${sy(ref.v).toFixed(1)}" y2="${sy(ref.v).toFixed(1)}" stroke="${MAL}" stroke-width="2"/>${text(px1 + 16, ry + Z.mono * 0.36, refText, { cls: 'cm', fill: FLASH })}</g>`);
      steps.push({ id: r, kind: 'show', at: 0, hot: false });
    }
    const d = pts.map((p, i) => `${i ? 'L' : 'M'}${sx(p.t).toFixed(1)},${sy(p.a).toFixed(1)}`).join('');
    const e = nid(), v = nid();
    els.push(`<path id="${e}" d="${d}" fill="none" stroke="${ACID}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`);
    els.push(`<g id="${v}"><circle cx="${sx(last.t).toFixed(1)}" cy="${sy(last.a).toFixed(1)}" r="11" fill="${ACID}" stroke="${VOID}" stroke-width="3"/>${text(sx(last.t) + 22, sy(last.a) + size * 0.36, val(last), { cls: 'cv', size: size !== Z.value && size })}</g>`);
    // The series is the story: the line draws, and its last value lands.
    steps.push({ id: e, kind: 'draw', at: 0, dur: 1800, hot: true }, { id: v, kind: 'show', at: 1800, hot: true });
  }

  // Held rows are complete before the first frame; only the rest builds.
  const building = steps.filter((s) => !s.keep);
  for (const s of steps) if (s.keep) { s.at = -1e6; s.dur = 1; }
  // On the spoken word when there is one; otherwise the chart's own timing, as before.
  const landed = landMs > 0 ? land(building, landMs) : false;
  const animMs = landed
    ? Math.max(...building.map((s) => s.at + (s.kind === 'show' ? 0 : s.dur || 900)))
    : Math.max(...building.map((s) => s.at + (s.dur || 900)), 900);
  const head = `<div class="ch-h" data-max="${top - 24}"><div class="ch-t" style="font-size:${Z.title}px">${esc(title)}</div>${sub ? `<div class="ch-s mono">${esc(sub)}</div>` : ''}</div>`;
  const footEl = `<div class="ch-f mono" style="bottom:${footBottom}px;max-width:${X1 - X0}px">${esc(foot)}</div>`;
  const svg = `<svg class="chart" viewBox="0 0 ${W} ${H}">${els.join('')}</svg>`;
  // The build-up: linear, no easing (the kit), everything placed before the first frame so nothing reflows.
  // Placing waits for the faces: a label is measured in the face it is set in, and shrunk only if it runs past its room
  // (in steps, remeasured each time: the face's advances do not scale exactly with its size).
  const script = `<script>(()=>{const S=${JSON.stringify(steps.map(({ hot, keep, on, ...s }) => s))};const E=S.map(s=>[s,document.getElementById(s.id)]);
for(const[s,e]of E){if(s.kind==='draw'){const L=e.getTotalLength?e.getTotalLength():0;e.style.strokeDasharray=L;e.dataset.L=L;}}
window.__frame=(ms)=>{for(const[s,e]of E){const p=Math.max(0,Math.min(1,(ms-s.at)/(s.dur||900)));
if(s.kind==='grow')e.setAttribute('width',(+e.dataset.w*p).toFixed(1));
else if(s.kind==='draw')e.style.strokeDashoffset=(+e.dataset.L*(1-p));
else e.style.opacity=ms>=s.at?1:0;}};
Promise.all([document.fonts.load("800 40px 'Bricolage Grotesque'"),document.fonts.load("600 40px 'Martian Mono'")]).then(()=>{
for(const t of document.querySelectorAll('[data-fit]')){const m=+t.dataset.fit;let z=parseFloat(getComputedStyle(t).fontSize),L=t.getComputedTextLength();
while(L>m&&z>12){z=Math.max(12,Math.min(z-0.5,(z*m)/L));t.style.fontSize=z.toFixed(1)+'px';L=t.getComputedTextLength();}}
const h=document.querySelector('.ch-h'),t=h.querySelector('.ch-t');let z=parseFloat(t.style.fontSize);
while(h.getBoundingClientRect().bottom>+h.dataset.max&&z>40){z-=2;t.style.fontSize=z+'px';}
window.__frame(0);window.__ready=true;});})();</script>`;
  return { body: head + svg + footEl + script, animMs, landed, ring: ringOut, overlap };
}

/** CSS for the chart page, added to the episode page's own. */
export const chartCss = (W, H, M) => {
  const Z = chartSizes(H > W);
  return `
svg.chart{position:absolute;inset:0;width:${W}px;height:${H}px}
.ch-h{position:absolute;left:${M - 4}px;top:${M}px;width:${W - 2 * M}px}
.ch-t{line-height:.9;letter-spacing:-.02em;text-transform:uppercase;font-variation-settings:'opsz' 96,'wdth' 75,'wght' 800;color:${FLASH}}
.ch-s{margin:${Z.subGap}px 0 0 4px;font-size:${Z.sub}px;line-height:1.5;color:${MAL}}
.ch-f{position:absolute;left:${M}px;font-size:${Z.foot}px;line-height:1.6;color:${MAL}}
svg.chart .cl{font-family:'Bricolage Grotesque';font-size:${Z.label}px;font-variation-settings:'opsz' 32,'wdth' 90,'wght' 600}
svg.chart .cv{font-family:'Martian Mono';font-size:${Z.value}px;font-variation-settings:'wdth' 90,'wght' 600}
svg.chart .cm{font-family:'Martian Mono';font-size:${Z.mono}px;letter-spacing:.08em;font-variation-settings:'wdth' 75,'wght' 500}
svg.chart .cn{font-family:'Bricolage Grotesque';font-size:${Z.name}px;font-variation-settings:'opsz' 32,'wdth' 80,'wght' 800}
`;
};
