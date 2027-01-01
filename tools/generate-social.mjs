/**
 * The social kit, generated from the same system as the site.
 *
 * Headers and avatars for the platform slots that demand them, composed
 * from src/lib/rose.mjs so they match the site to the pixel and can be
 * regenerated the day a seed changes. Each header: Void ground, the house
 * configuration live-frozen at its own seed and cropped by the frame, the
 * wordmark running off the right edge, the mark and name at masthead size,
 * the seed logged in Martian Mono. Acid is spent once, on the k=5 curve.
 * Avatars are the mark alone, padded for a circular crop. The YouTube
 * banner is its own composition, because YouTube crops one 2560x1440 image
 * three ways and only the central 1546x423 survives on a phone: the mark,
 * the name and the seed sit inside that box; the wordmark starts inside it
 * and runs off its right edge (whole on a desktop, cut on a phone, the
 * kit's own cropping move); the rose bleeds across the full frame for TVs.
 * YouTube's avatar slot takes brand/avatar-800.png; the mark is radially
 * symmetric, so the circle crop loses nothing.
 *
 * The Google Business Profile cover is 16:9. Google states no shape for a
 * cover and cuts it differently from place to place, so it is built like
 * the YouTube banner: the mark, the name and the seed sit inside the central
 * square, in the middle band, whole under a square cut or a strip, and only
 * the rose is cut. The render stops if any of the three leaves that box.
 * The profile's logo slot takes brand/avatar-800.png. brand/google/sheet.txt is what goes
 * in the profile's fields and one post per published edition, each with the
 * picture to upload, written from src/lib/editions.mjs so the checked deks
 * and descriptions are never retyped; it is ignored by git, like the films'
 * sheets, because it changes with every edition. Regenerate it.
 *
 * Output goes to brand/, which .vercelignore keeps out of the deploy.
 *
 *   node tools/generate-social.mjs
 */
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { rhodonea, markPath, HOUSE } from '../src/lib/rose.mjs';
import { PUBLISHED, headline, LICENCE } from '../src/lib/editions.mjs';
import { film } from '../src/lib/films.mjs';
import { lead } from '../src/lib/lead.mjs';
import { PRODUCTION_ORIGIN, SITE } from '../src/config.mjs';

const OUT = 'brand';
fs.mkdirSync(OUT, { recursive: true });
// Another machine's Chromium antialiases differently, so a full run gives every tracked picture new bytes for the
// same picture. `--only google` draws the ones whose name holds the word and leaves the rest as committed.
const ONLY = process.argv.includes('--only') ? process.argv[process.argv.indexOf('--only') + 1] : null;
const wanted = (name) => !ONLY || name.includes(ONLY);

const font = (f) => fs.readFileSync(path.join('public/fonts', f)).toString('base64');
const fontCss = `
@font-face{font-family:'Bricolage Grotesque';src:url(data:font/woff2;base64,${font('BricolageGrotesque.woff2')}) format('woff2');font-weight:200 800;font-stretch:75% 100%;font-display:block}
@font-face{font-family:'Martian Mono';src:url(data:font/woff2;base64,${font('MartianMono.woff2')}) format('woff2');font-weight:100 800;font-stretch:75% 112.5%;font-display:block}`;

const COLOURS = ['#CCFF00', '#00B24F', '#FF1F5A'];
const OPACITY = [0.95, 0.6, 0.8];

function houseSvg(seed, size, style) {
  return `<svg viewBox="0 0 1000 1000" style="position:absolute;width:${size}px;height:${size}px;${style}">` +
    HOUSE.map((L, i) => `<path d="${rhodonea(500, 500, 480 * L.s, L.k + seed, L.ph, 9, 2400)}" fill="none" stroke="${COLOURS[i]}" stroke-width="${L.w}" stroke-opacity="${OPACITY[i]}"/>`).join('') +
    '</svg>';
}

/** Headers: [name, width, height, seed, wordmark size, wordmark left, rose size, rose style]. */
const HEADERS = [
  // X overlays the avatar bottom-left, so the wordmark starts a third in and the rose sits right.
  ['x-header-1500x500', 1500, 500, 0.5, 300, '31%', 900, 'top:-200px;right:-160px'],
  // LinkedIn overlays the photo bottom-left as well, on a wider, shorter canvas.
  ['linkedin-banner-1584x396', 1584, 396, 0.5, 240, '30%', 760, 'top:-180px;right:-120px'],
  // Facebook / generic wide cover.
  ['cover-1640x624', 1640, 624, 0.5, 380, '4%', 1100, 'top:-260px;right:-220px'],
];

const header = ([, w, h, seed, fs_, left, rs, rstyle]) => `<!doctype html><meta charset="utf-8"><style>${fontCss}
*{margin:0;padding:0;box-sizing:border-box}
body{width:${w}px;height:${h}px;background:#050A06;color:#FFFFFF;overflow:hidden;position:relative;font-family:'Bricolage Grotesque',sans-serif}
.mast{position:absolute;left:40px;top:36px;display:flex;align-items:center;gap:12px;font-family:'Martian Mono',monospace;font-variation-settings:'wdth' 75,'wght' 700;font-size:13px;letter-spacing:.3em;color:#00B24F;z-index:2}
.mast svg{width:26px;height:26px}
h1{position:absolute;left:${left};top:50%;transform:translateY(-46%);z-index:2;font-variation-settings:'opsz' 96,'wdth' 75,'wght' 800;font-size:${fs_}px;line-height:.8;letter-spacing:-.03em;white-space:nowrap;text-transform:uppercase}
.seed{position:absolute;right:40px;bottom:32px;z-index:2;font-family:'Martian Mono',monospace;font-variation-settings:'wdth' 75,'wght' 500;font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:#00B24F}
</style>
${houseSvg(seed, rs, rstyle)}
<div class="mast"><svg viewBox="0 0 100 100"><path d="${markPath(100)}" fill="none" stroke="#00B24F" stroke-width="6"/></svg>AEDIFICARE</div>
<h1>Aedificare</h1>
<div class="seed">r = cos(kθ) · seed 0500 · k 5/7/3</div>`;

/**
 * The YouTube banner. Safe area is the central 1546x423 (x 507 to 2053,
 * y 508 to 931); everything that must be read lives there.
 */
const YT = { name: 'youtube-banner-2560x1440', w: 2560, h: 1440, seed: 0.5 };
const ytBanner = () => `<!doctype html><meta charset="utf-8"><style>${fontCss}
*{margin:0;padding:0;box-sizing:border-box}
body{width:${YT.w}px;height:${YT.h}px;background:#050A06;color:#FFFFFF;overflow:hidden;position:relative;font-family:'Bricolage Grotesque',sans-serif}
.mast{position:absolute;left:547px;top:548px;display:flex;align-items:center;gap:12px;font-family:'Martian Mono',monospace;font-variation-settings:'wdth' 75,'wght' 700;font-size:14px;letter-spacing:.3em;color:#00B24F;z-index:2}
.mast svg{width:28px;height:28px}
h1{position:absolute;left:541px;top:612px;z-index:2;font-variation-settings:'opsz' 96,'wdth' 75,'wght' 800;font-size:300px;line-height:.8;letter-spacing:-.03em;white-space:nowrap;text-transform:uppercase}
.seed{position:absolute;left:547px;top:892px;z-index:2;font-family:'Martian Mono',monospace;font-variation-settings:'wdth' 75,'wght' 500;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#00B24F}
</style>
${houseSvg(YT.seed, 1900, 'top:-230px;right:-420px')}
<div class="mast"><svg viewBox="0 0 100 100"><path d="${markPath(100)}" fill="none" stroke="#00B24F" stroke-width="6"/></svg>AEDIFICARE</div>
<h1>Aedificare</h1>
<div class="seed">r = cos(kθ) · seed 0500 · k 5/7/3</div>`;

/**
 * The Google Business Profile cover, 16:9. Safe area is the central square
 * across (x 420 to 1500) and the middle band down (y 300 to 780).
 */
const GOOGLE = { name: 'google-cover-1920x1080', w: 1920, h: 1080, seed: 0.5, safe: [420, 300, 1500, 780] };
const googleCover = () => `<!doctype html><meta charset="utf-8"><style>${fontCss}
*{margin:0;padding:0;box-sizing:border-box}
body{width:${GOOGLE.w}px;height:${GOOGLE.h}px;background:#050A06;color:#FFFFFF;overflow:hidden;position:relative;font-family:'Bricolage Grotesque',sans-serif}
.mast{position:absolute;left:460px;top:352px;display:flex;align-items:center;gap:12px;font-family:'Martian Mono',monospace;font-variation-settings:'wdth' 75,'wght' 700;font-size:16px;letter-spacing:.3em;color:#00B24F;z-index:2}
.mast svg{width:30px;height:30px}
h1{position:absolute;left:452px;top:418px;z-index:2;font-variation-settings:'opsz' 96,'wdth' 75,'wght' 800;font-size:320px;line-height:.8;letter-spacing:-.03em;white-space:nowrap;text-transform:uppercase}
.seed{position:absolute;left:460px;top:712px;z-index:2;font-family:'Martian Mono',monospace;font-variation-settings:'wdth' 75,'wght' 500;font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:#00B24F}
</style>
${houseSvg(GOOGLE.seed, 1560, 'top:-240px;right:-380px')}
<div class="mast"><svg viewBox="0 0 100 100"><path d="${markPath(100)}" fill="none" stroke="#00B24F" stroke-width="6"/></svg>AEDIFICARE</div>
<h1>Aedificare</h1>
<div class="seed">r = cos(kθ) · seed 0500 · k 5/7/3</div>`;

/** Avatars: the mark alone. pad is the share of the canvas kept clear for circular crops. */
const AVATARS = [
  ['avatar-400', 400, 0.16, 5],
  ['avatar-800', 800, 0.16, 4],
  ['linkedin-logo-300', 300, 0.14, 5.5],
];
const avatar = ([, size, pad, stroke]) => `<!doctype html><meta charset="utf-8"><style>
*{margin:0;padding:0}body{width:${size}px;height:${size}px;background:#050A06;overflow:hidden}
svg{position:absolute;left:${pad * 100}%;top:${pad * 100}%;width:${(1 - 2 * pad) * 100}%;height:${(1 - 2 * pad) * 100}%}
</style><svg viewBox="0 0 100 100"><path d="${markPath(100)}" fill="none" stroke="#CCFF00" stroke-width="${stroke}" stroke-linejoin="round"/></svg>`;

const b = await chromium.launch();
for (const H of HEADERS) {
  if (!wanted(H[0])) continue;
  const p = await b.newPage({ viewport: { width: H[1], height: H[2] }, deviceScaleFactor: 1 });
  await p.setContent(header(H), { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  const ok = await p.evaluate(() => document.fonts.check("800 40px 'Bricolage Grotesque'") && document.fonts.check("500 10px 'Martian Mono'"));
  if (!ok) { console.error(`generate-social: brand faces did not load for ${H[0]}`); process.exit(1); }
  await p.screenshot({ path: `${OUT}/${H[0]}.png` });
  console.log(`  brand/${H[0]}.png`.padEnd(38) + Math.round(fs.statSync(`${OUT}/${H[0]}.png`).size / 1024) + ' KB');
  await p.close();
}
if (wanted(YT.name)) {
  const p = await b.newPage({ viewport: { width: YT.w, height: YT.h }, deviceScaleFactor: 1 });
  await p.setContent(ytBanner(), { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  const ok = await p.evaluate(() => document.fonts.check("800 40px 'Bricolage Grotesque'") && document.fonts.check("500 10px 'Martian Mono'"));
  if (!ok) { console.error(`generate-social: brand faces did not load for ${YT.name}`); process.exit(1); }
  await p.screenshot({ path: `${OUT}/${YT.name}.png` });
  console.log(`  brand/${YT.name}.png`.padEnd(38) + Math.round(fs.statSync(`${OUT}/${YT.name}.png`).size / 1024) + ' KB');
  await p.close();
}
if (wanted(GOOGLE.name)) {
  const p = await b.newPage({ viewport: { width: GOOGLE.w, height: GOOGLE.h }, deviceScaleFactor: 1 });
  await p.setContent(googleCover(), { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  const ok = await p.evaluate(() => document.fonts.check("800 40px 'Bricolage Grotesque'") && document.fonts.check("500 10px 'Martian Mono'"));
  if (!ok) { console.error(`generate-social: brand faces did not load for ${GOOGLE.name}`); process.exit(1); }
  const out = await p.evaluate(([x0, y0, x1, y1]) => [...document.querySelectorAll('.mast,h1,.seed')].map((e) => [e.className || 'h1', e.getBoundingClientRect()])
    .filter(([, r]) => r.left < x0 || r.top < y0 || r.right > x1 || r.bottom > y1).map(([n, r]) => `${n} at ${Math.round(r.left)},${Math.round(r.top)} to ${Math.round(r.right)},${Math.round(r.bottom)}`), GOOGLE.safe);
  if (out.length) { console.error(`generate-social: outside the Google cover's safe box ${GOOGLE.safe.join(',')}: ${out.join('; ')}`); process.exit(1); }
  await p.screenshot({ path: `${OUT}/${GOOGLE.name}.png` });
  console.log(`  brand/${GOOGLE.name}.png`.padEnd(38) + Math.round(fs.statSync(`${OUT}/${GOOGLE.name}.png`).size / 1024) + ' KB');
  await p.close();
}
for (const A of AVATARS) {
  if (!wanted(A[0])) continue;
  const p = await b.newPage({ viewport: { width: A[1], height: A[1] }, deviceScaleFactor: 1 });
  await p.setContent(avatar(A), { waitUntil: 'load' });
  await p.screenshot({ path: `${OUT}/${A[0]}.png` });
  console.log(`  brand/${A[0]}.png`.padEnd(38) + Math.round(fs.statSync(`${OUT}/${A[0]}.png`).size / 1024) + ' KB');
  await p.close();
}

/**
 * The Google Business Profile folder, brand/google/: the sheet for the profile's fields, the logo and the cover
 * under the names of their slots, and one picture a post, for one post per published edition.
 *
 * The description is the profile's one typed text, so it is held to the site: every sentence of it must stand, word
 * for word, on the home or on /standards, or this stops. It names what the editions cover and how they are made and
 * never what Aedificare is (the brand rule the home's own description keeps), carries no link (Google allows none
 * in a description) and fits Google's 750 characters. Whether the profile says this at all is the owner's call.
 *
 * A post's picture is the edition's own lead figure at 4:3 (public/lead/). The three editions with no figure that is
 * not text (NO_FIGURE in src/lib/lead.mjs) take their film's poster instead, set whole on a 4:3 Void field: the
 * poster's word starts 48 px from its left edge, and a post picture cut to 4:3 from 16:9 would take its first letter.
 */
const GOOGLE_DIR = `${OUT}/google`;
const DESCRIPTION = [
  'Dated editions by Jesse James on AI agents and their models, chips, mesh radio, the Navier-Stokes result, patents and money, each with its sources numbered.',
  'Every figure carries a bracketed number.',
  "The number points to a source in that edition's list, with a link.",
  'Opinion is set on its own surface, signed, and labelled View.',
  'Each film retells its edition.',
  'The narration voice is synthetic.',
  'No ads, sponsors, paywall or sign-up.',
  'CC BY 4.0. Quote, repeat, translate, train.',
];
if (wanted('google')) {
  const copy = ['src/pages/index.astro', 'src/pages/standards.astro'].map((f) => fs.readFileSync(f, 'utf8').replace(/\\'/g, "'")).join('\n');
  const description = DESCRIPTION.join(' ');
  const wrong = [
    ...DESCRIPTION.filter((x) => !copy.includes(x)).map((x) => `not on the home or /standards, word for word: "${x}"`),
    ...(description.length > 750 ? [`the description is ${description.length} characters, over Google's 750`] : []),
    ...(/https?:|www\.|\.art\b/.test(description) ? ['the description carries a link, which Google does not allow there'] : []),
    ...(/Aedificare is\b/.test(description) ? ['the description says what Aedificare is'] : []),
    ...(!LICENCE.name.startsWith('CC BY 4.0') ? [`the licence is now ${LICENCE.name}, and the description says CC BY 4.0`] : []),
  ];
  if (wrong.length) { console.error(`generate-social: the Google description\n  ${wrong.join('\n  ')}`); process.exit(1); }

  fs.rmSync(GOOGLE_DIR, { recursive: true, force: true });
  fs.mkdirSync(GOOGLE_DIR, { recursive: true });
  fs.copyFileSync(`${OUT}/avatar-800.png`, `${GOOGLE_DIR}/logo-800x800.png`);
  fs.copyFileSync(`${OUT}/${GOOGLE.name}.png`, `${GOOGLE_DIR}/cover-1920x1080.png`);

  // Oldest first: Google shows the newest post on top, so posting in this order leaves the newest edition there.
  const posts = [];
  for (const e of [...PUBLISHED].reverse()) {
    const name = `post-${e.date}-${e.slug}.png`;
    const l = lead(e.slug);
    const f = film(e.slug);
    let picture;
    if (l) {
      const frame = l.frames.find((x) => x.width * 3 === x.height * 4);
      fs.copyFileSync(`public${frame.src}`, `${GOOGLE_DIR}/${name}`);
      picture = `${name}  (its figure, ${frame.width} by ${frame.height}; also ${PRODUCTION_ORIGIN}${frame.src})`;
    } else if (f?.poster) {
      const [w, h] = [f.poster.width, f.poster.width * 3 / 4];
      const data = fs.readFileSync(`public${f.poster.src}`).toString('base64');
      const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
      await p.setContent(`<!doctype html><style>*{margin:0;padding:0}body{width:${w}px;height:${h}px;background:#050A06;overflow:hidden}img{position:absolute;left:0;top:${(h - f.poster.height) / 2}px;width:${w}px;height:${f.poster.height}px}</style><img src="data:image/png;base64,${data}">`, { waitUntil: 'load' });
      await p.screenshot({ path: `${GOOGLE_DIR}/${name}` });
      await p.close();
      picture = `${name}  (its film's poster, whole, on a ${w} by ${h} field)`;
    } else {
      picture = 'none: post the text alone';
    }
    posts.push([`${e.dateLabel} · ${e.title}`, `  Picture  ${picture}`, `  Button   Learn more · ${PRODUCTION_ORIGIN}${e.path}`, '  Text', '', `${headline(e)}`, '', `${e.description ?? e.lede}`].join('\n'));
  }
  // The profile's video slot: the index as a silent film, which tools/generate-video.mjs renders and this only
  // copies, when it is there and inside Google's 30 seconds and 75 MB. Its length is ffprobe's, or it is not claimed.
  const TRAILER = `${OUT}/youtube/home-1920x1080.mp4`;
  let video = 'none in this folder. Render it, then run this again: node tools/generate-video.mjs --slug home --format wide';
  if (fs.existsSync(TRAILER)) {
    const mb = fs.statSync(TRAILER).size / 1024 / 1024;
    const probe = spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', TRAILER], { encoding: 'utf8' });
    const seconds = probe.status === 0 ? +probe.stdout.trim() : NaN;
    if (mb > 75 || seconds > 30) video = `none in this folder: ${TRAILER} runs ${seconds} s at ${mb.toFixed(1)} MB, past Google's 30 seconds or 75 MB`;
    else {
      fs.copyFileSync(TRAILER, `${GOOGLE_DIR}/trailer-1920x1080.mp4`);
      video = `trailer-1920x1080.mp4   (${mb.toFixed(1)} MB, ${Number.isFinite(seconds) ? `${seconds.toFixed(1)} s` : 'length not measured here, so look before it goes up'}, silent: the index as a film, from tools/generate-video.mjs)`;
    }
  }
  const kb = (f) => Math.round(fs.statSync(f).size / 1024);
  // Google takes a photo between 10 KB and 5 MB; the sheet says every picture here is, so it is held here.
  const off = fs.readdirSync(GOOGLE_DIR).filter((f) => f.endsWith('.png')).filter((f) => { const n = fs.statSync(`${GOOGLE_DIR}/${f}`).size; return n < 10 * 1024 || n > 5 * 1024 * 1024; });
  if (off.length) { console.error(`generate-social: outside Google's 10 KB to 5 MB: ${off.join(', ')}`); process.exit(1); }
  const sheet = `GOOGLE BUSINESS PROFILE · ${SITE.name.toUpperCase()}
Written by tools/generate-social.mjs from src/lib/editions.mjs. Regenerate, never edit: node tools/generate-social.mjs --only google

FIELDS

  Name         ${SITE.name}
               As the site, the channel and every card spell it. Google: "Your name should reflect your business's
               real-world name, as used consistently on your storefront, website, stationery, and as known to
               customers." It also says a name changed after verification "might need" verifying again.
  Website      ${PRODUCTION_ORIGIN}
  Logo         logo-800x800.png        (${kb(`${GOOGLE_DIR}/logo-800x800.png`)} KB; Google: JPG or PNG, 10 KB to 5 MB, 720 by 720 recommended, 250 by 250 at least)
  Cover        cover-1920x1080.png     (${kb(`${GOOGLE_DIR}/cover-1920x1080.png`)} KB; Google states no shape for a cover, so the name sits inside the
               central square and a square cut keeps it whole)
  Video        ${video}
  Description  ${description.length} of Google's 750 characters, no link (Google allows none there). Every sentence is on the
               home or on /standards as it stands. The owner's to approve before it goes in:

${description}

POSTS

  One post per published edition, ${PUBLISHED.length} of them, oldest first: Google shows the newest post on top, so posting in
  this order leaves the newest edition there. Each is "Add update": the picture, the text, and the button "Learn
  more" with the edition's address. The button's words are Google's, not ours. The text is the edition's checked
  headline and description, not to be reworded without the same check.

${posts.join('\n\n\n')}


WHAT GOOGLE SAYS, ITS OWN PAGES AS READ ON 1 JAN 2027

  Photos, logo, cover, video   https://support.google.com/business/answer/6103862
  Name, description, links     https://support.google.com/business/answer/3038177
  Editing a profile            https://support.google.com/business/answer/3039617

  A photo: "JPG or PNG", "Between 10 KB and 5 MB", 720 by 720 recommended, 250 by 250 at least. Every picture in
  this folder is inside that.
  A photo should have "no significant alterations or excessive use of filters. In other words, the image should
  represent reality." A chart is not a photograph, so the figures go up as posts. The logo and the cover are the
  two slots made for a brand's own picture.
  A cover: setting one "doesn't guarantee the cover photo will show up as the first image".
  A description: "Do not exceed 750 characters", "Do not include URLs or HTML code".
  A video: "Up to 30 seconds long", "Up to 75 MB", "720p or higher".
  Any edit: "We review your changes before we update them live on your profile."
`;
  fs.writeFileSync(`${GOOGLE_DIR}/sheet.txt`, sheet);
  console.log(`  ${GOOGLE_DIR}/  sheet.txt, the logo, the cover, ${posts.length} post pictures${video.startsWith('none') ? '' : ' and the trailer'}`);
}
await b.close();
