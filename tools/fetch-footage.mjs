#!/usr/bin/env node
/**
 * The public-domain footage an episode can fetch for itself (CLAUDE.md,
 * Decisions log, 29 Oct 2026). Until then every shot was the owner's to
 * find and attach to the Release footage-<slug>, and no episode had any:
 * the footage lists traced most shots to a file URL on NASA, the Library of
 * Congress or archive.org, and nobody downloaded them. A shot whose file sits
 * on one of those archives is now fetched by the episode workflow from
 * source/episodes/<slug>.fetch.json; the owner supplies only what this may
 * not fetch (anything on YouTube, a network's recording, a film still under
 * copyright).
 *
 *   node tools/fetch-footage.mjs <manifest.json> <footage dir>
 *
 * The manifest, typed once per episode beside its script:
 *
 *   { "items": [ { "id": "pjm-night", "file": "pjm-night.jpg",
 *       "crop": "2320:1305:3990:1050",                       optional (ffmpeg w:h:x:y); a video is encoded
 *                                                            again, its times unmoved, so black bars baked
 *                                                            into a file never reach the film
 *       "sources": [ { "url": "https://…", "credit": "NASA …, public domain" }, … ] } ] }
 *
 * What it holds to:
 * - A file the footage dir already has for the id (the owner's, from the
 *   Release) wins, matched as tools/lib/shots.mjs matches it: <id>.ext,
 *   <id>@N.ext or <id>-at-N.ext, case-blind, spaces and underscores as hyphens.
 * - Only https, and only the archives below, on every hop of a redirect, so a
 *   file cannot arrive from anywhere else. YouTube and Google's video hosts are
 *   refused by name: their terms bar downloading, and the owner fetches those.
 * - The bytes must be an image or a video by their content type and must
 *   decode (ffprobe finds a video stream), under 1.5 GB.
 * - Sources are tried in order; the first that passes is kept and its credit
 *   line goes into credits.txt, which the episode's description reads. A shot
 *   none of them supplies is left out and renders as a slate, with a warning,
 *   never a failure: a slate is how an early render shows what is missing.
 *
 * Downloads go through curl, which reads the proxy and the CA bundle a
 * sandbox gives it; Node's fetch reads neither.
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const ARCHIVES = [
  'archive.org',            // the Internet Archive, its *.us.archive.org data hosts included
  'images-assets.nasa.gov', 'images.nasa.gov', 'eol.jsc.nasa.gov', 'wvs.earthdata.nasa.gov',
  'assets.science.nasa.gov', // NASA Science's own image server, the Earth Observatory's pictures among them (22 Dec 2026)
  'tile.loc.gov',           // the Library of Congress
  'live.staticflickr.com',  // a government account's photographs (DOE posts as United States Government Work)
  'mediasvc.eurekalert.org',
  'www.energy.gov',         // the Energy Department's own pages: its photographs are US government work (23 Dec 2026)
  'imagery.nationalmap.gov', // the US Geological Survey's National Map: the NAIP aerials, public domain (23 Dec 2026)
  'svs.gsfc.nasa.gov',      // NASA's Scientific Visualization Studio at Goddard
  'voa-video-ns.akamaized.net', // where Voice of America, whose own video is public domain, keeps its programmes
  'voa-video.voanews.eu',   // VOA's own host, where that address redirects a GitHub runner (four slates in a film, 1 Jan 2027)
  'd34w7g4gy10iej.cloudfront.net', // where DVIDS, the military's public-domain library, keeps its video files
];
const REFUSED = /(^|\.)(youtube\.com|youtu\.be|googlevideo\.com|ytimg\.com)$/i;
const MAX = 1.5 * 2 ** 30;

const [manifestPath, dir] = process.argv.slice(2);
if (!manifestPath || !dir) {
  console.error('usage: node tools/fetch-footage.mjs <manifest.json> <footage dir>');
  process.exit(2);
}
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
fs.mkdirSync(dir, { recursive: true });

const gh = !!process.env.GITHUB_ACTIONS;
const warn = (m) => console.log(gh ? `::warning::${m}` : `warning: ${m}`);
const norm = (s) => s.toLowerCase().replace(/[\s_]+/g, '-');

function allowed(u) {
  let url;
  try { url = new URL(u); } catch { return 'not a URL'; }
  if (url.protocol !== 'https:') return 'not https';
  if (REFUSED.test(url.hostname)) return `${url.hostname} is never fetched here (the owner downloads from YouTube)`;
  if (!ARCHIVES.some((h) => url.hostname === h || url.hostname.endsWith(`.${h}`))) return `${url.hostname} is not one of the public-domain archives this fetches from`;
  return null;
}

/**
 * One request, picked up where it broke. archive.org drops long transfers (four in one afternoon, 23 Dec 2026: a 1.4 GB
 * reel stopped at 137 MB, a White House recording at 120), and a shot given up on the first drop is a slate in the film.
 * Only a broken connection is asked again; an answer, a refusal included, is final.
 */
const BROKE = new Set([7, 16, 18, 28, 35, 52, 55, 56, 92]);
function curl(url, out) {
  let error = '';
  for (let go = 0; go < 6; go++) {
    const have = go && fs.existsSync(out) ? fs.statSync(out).size : 0;
    if (go) spawnSync('sleep', [String(2 ** go)]);
    const r = spawnSync('curl', ['-sS', '--proto', '=https', '--max-time', '1800', '--max-filesize', String(MAX), ...(have ? ['-C', String(have)] : []),
      '-o', out, '-w', '%{http_code}\t%{content_type}\t%{redirect_url}', url], { encoding: 'utf8' });
    if (r.status === 0) { const [code, type, next] = r.stdout.split('\t'); return { code: +code === 206 ? 200 : +code, type, next }; }
    error = (r.stderr || `curl exited ${r.status}`).trim();
    // 33: the server cannot resume, so what came down is dropped and the next try starts again.
    if (r.status === 33) { fs.rmSync(out, { force: true }); continue; }
    if (!BROKE.has(r.status)) break;
  }
  return { error };
}

/** Follows redirects one hop at a time so that every hop is checked against the archives. */
const got = new Map(); // url -> a file on disk with its bytes: shots cut from one film ask the archive for it once
function download(url, out) {
  const asked = url;
  if (got.has(asked) && fs.existsSync(got.get(asked))) { fs.copyFileSync(got.get(asked), out); return null; }
  let tired = 0;
  for (let hop = 0; hop < 6; hop++) {
    const why = allowed(url);
    if (why) return why;
    const r = curl(url, out);
    if (r.error) return r.error;
    if (r.code >= 300 && r.code < 400 && r.next) { url = r.next; continue; }
    // A gateway's 502, 503 or 504 is the server out of breath, not its answer: the USGS map server timed out twice in
    // one run and both shots were slates in a filed film (1 Jan 2027). Asked again three times, a minute apart at most.
    if ([502, 503, 504].includes(r.code) && tired < 3) { spawnSync('sleep', [String(15 * 2 ** tired++)]); hop--; continue; }
    if (r.code !== 200) return `HTTP ${r.code}`;
    // DVIDS's own host answers octet-stream for its video: untyped bytes pass here and must still decode below.
    if (!/^(image|video)\/|^(application|binary)\/octet-stream/i.test(r.type)) return `answered ${r.type || 'no content type'}, not an image or a video`;
    got.set(asked, out);
    return null;
  }
  return 'too many redirects';
}

const decodes = (file) => spawnSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height',
  '-of', 'csv=p=0', file], { encoding: 'utf8' }).stdout.trim();

const have = fs.readdirSync(dir);
const credits = path.join(dir, 'credits.txt');
const credited = new Set((fs.existsSync(credits) ? fs.readFileSync(credits, 'utf8') : '').split('\n')
  .map((l) => norm(l.split(':')[0].trim())).filter(Boolean));
let fetched = 0, kept = 0, missing = 0;
const wholes = []; // the files crops were cut from, removed at the end
const cut = new Map(); // url and crop -> the file already cut that way

for (const it of manifest.items) {
  const id = norm(it.id);
  if (have.some((f) => [`${id}.`, `${id}@`, `${id}-at-`].some((p) => norm(f).startsWith(p)))) {
    console.log(`${it.id}: the owner's file is in place, kept`);
    kept++;
    continue;
  }
  let done = false;
  for (const src of it.sources) {
    const tmp = path.join(dir, `.part-${it.file}`);
    const why = download(src.url, tmp);
    if (why) { fs.rmSync(tmp, { force: true }); warn(`${it.id}: ${src.url} refused: ${why}`); continue; }
    const dims = decodes(tmp);
    if (!dims) { fs.rmSync(tmp, { force: true }); warn(`${it.id}: ${src.url} does not decode as a picture`); continue; }
    const out = path.join(dir, it.file);
    if (it.crop) {
      const key = `${src.url}|${it.crop}`;
      const moving = !/\.(jpe?g|png|webp|tiff?)$/i.test(it.file);
      if (moving && cut.has(key)) fs.copyFileSync(cut.get(key), out); // an earlier shot has cut this film to this crop already
      else {
        // Nothing past a named out-point is ever shown, so nothing past the last one this crop needs is encoded.
        const stops = manifest.items.filter((o) => o.crop === it.crop && o.sources.some((x) => x.url === src.url)).map((o) => /-to-([\d.]+?)\.[a-z0-9]+$/i.exec(o.file));
        const how = moving
          ? [...(stops.every(Boolean) ? ['-t', String(Math.max(...stops.map((m) => +m[1])) + 1)] : []), '-map', '0:v:0', '-map', '0:a:0?', '-c:v', 'libx264', '-crf', '16', '-preset', 'fast', '-pix_fmt', 'yuv420p', '-c:a', 'copy']
          : ['-q:v', '2'];
        const c = spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', tmp, '-vf', `crop=${it.crop},scale=trunc(iw*sar/2)*2:ih,setsar=1`, // and squares the pixels: an NTSC transfer's 8:9 drew a tape reel as an oval (1 Jan 2027)
          ...how, out]);
        if (c.status !== 0) { fs.rmSync(tmp, { force: true }); fs.rmSync(out, { force: true }); warn(`${it.id}: the crop ${it.crop} failed on ${dims}`); continue; }
        if (moving) cut.set(key, out);
      }
      // The whole file stays until the last shot is cut: four shots of the CleanSpark film come from one 635 MB
      // programme, and each crop used to throw it away, ask the archive for it again and encode it again (23 Dec 2026).
      if (got.get(src.url) === tmp) { const whole = path.join(dir, `.whole-${wholes.length}`); fs.renameSync(tmp, whole); wholes.push(whole); got.set(src.url, whole); } else fs.rmSync(tmp, { force: true });
    } else { fs.renameSync(tmp, out); got.set(src.url, out); }
    if (!credited.has(id)) fs.appendFileSync(credits, `${it.id}: ${src.credit}\n`);
    console.log(`${it.id}: ${it.file} (${dims.replace(',', ' x ')}${it.crop ? `, cropped ${it.crop}` : ''}) from ${new URL(src.url).hostname}`);
    fetched++;
    done = true;
    break;
  }
  if (!done) { warn(`${it.id}: no source supplied it, so it renders as a slate`); missing++; }
}
for (const w of wholes) fs.rmSync(w, { force: true });
console.log(`fetch-footage: ${fetched} fetched, ${kept} the owner's, ${missing} still to find`);
