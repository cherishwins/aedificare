/**
 * Read the channel's own settings and every upload's per-video fields, and
 * say where they differ from what the house sets. READ ONLY: nothing here
 * writes to YouTube. Written 21 Dec 2026, when the owner found the personal
 * channel's keywords ("love, life, struggles ...") still on the channel.
 *
 *   node tools/youtube-settings.mjs [--out brand/youtube/settings]
 *   node tools/youtube-settings.mjs --apply [--dry]
 *
 * --apply WRITES, and only what the owner approved after the settings audit
 * of 21 Dec 2026 (docs/channel-settings.md): the channel's keywords and
 * default language (every other writable brandingSettings field sent back
 * as read, because channels.update clears whatever a brandingSettings
 * update leaves out), and four public playlists, Editions (every linked
 * film, newest first) and one per thread in SERIES, built from
 * src/lib/editions.mjs and src/lib/films.json so they cannot disagree with
 * the site. It is idempotent: a playlist is found by its title, a film
 * already in it is left where it is, and a film no longer linked is taken
 * out. --dry prints the plan and writes nothing.
 *
 * Same OAuth client and refresh token as tools/upload-youtube.mjs (the
 * youtube.readonly scope is enough). About 5 quota units for a channel of
 * under 250 uploads. What the API cannot read (Studio's upload defaults,
 * permissions, community moderation, the third-party training switch,
 * feature eligibility) is named at the end, because a check that is silent
 * about what it cannot see reads as "all clear".
 */
import fs from 'node:fs';
import path from 'node:path';

const arg = (name, dflt) => { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : dflt; };
const OUT = arg('--out', 'brand/youtube/settings');
const APPLY = process.argv.includes('--apply');
const DRY = process.argv.includes('--dry');
const { YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN } = process.env;
if (!YT_CLIENT_ID || !YT_CLIENT_SECRET || !YT_REFRESH_TOKEN) { console.error('youtube-settings: YT_CLIENT_ID, YT_CLIENT_SECRET and YT_REFRESH_TOKEN must be set'); process.exit(1); }

const tok = await fetch('https://oauth2.googleapis.com/token', {
  method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' },
  body: new URLSearchParams({ client_id: YT_CLIENT_ID, client_secret: YT_CLIENT_SECRET, refresh_token: YT_REFRESH_TOKEN, grant_type: 'refresh_token' }),
});
if (!tok.ok) { console.error('youtube-settings: token refresh failed', tok.status, await tok.text()); process.exit(1); }
const auth = { authorization: `Bearer ${(await tok.json()).access_token}` };
const DATA = 'https://www.googleapis.com/youtube/v3';
async function get(url, what) {
  const r = await fetch(`${DATA}/${url}`, { headers: auth });
  if (!r.ok) { console.error(`youtube-settings: ${what} failed`, r.status, await r.text()); process.exit(1); }
  return r.json();
}

// What tools/upload-youtube.mjs sends with every upload: the house's values.
const HOUSE = { categoryId: '28', defaultLanguage: 'en', defaultAudioLanguage: 'en', license: 'youtube', embeddable: true, selfDeclaredMadeForKids: false };

const ch = (await get('channels?part=id,snippet,brandingSettings,status,topicDetails,localizations,contentDetails&mine=true', 'channels')).items?.[0];
if (!ch) { console.error('youtube-settings: this account has no channel'); process.exit(1); }
const b = ch.brandingSettings?.channel || {};
const lines = [];
const say = (s = '') => lines.push(s);

say(`# Channel settings, read ${new Date().toISOString().slice(0, 16)}Z`);
say();
say(`Channel: ${ch.snippet.title} (${ch.snippet.customUrl || 'no handle'}, ${ch.id})`);
say(`Created: ${ch.snippet.publishedAt}`);
say();
say('## Channel (brandingSettings, status)');
say();
const row = (k, v, note = '') => say(`- **${k}**: ${v === undefined || v === '' ? '(empty)' : '`' + String(v).replace(/\n/g, ' ⏎ ') + '`'}${note ? ` — ${note}` : ''}`);
row('Keywords', b.keywords, 'personal-channel leftovers if they read like a diary; YouTube gives them little weight');
row('Description (About)', b.description ? `${b.description.length} chars: ${b.description.slice(0, 140)}${b.description.length > 140 ? '…' : ''}` : '');
row('Country', b.country);
row('Default language', b.defaultLanguage, b.defaultLanguage === 'en' ? '' : 'house: en');
row('Unsubscribed trailer', b.unsubscribedTrailer);
row('Tracking/analytics account', b.trackingAnalyticsAccountId);
row('Made for kids (channel)', ch.status?.madeForKids, ch.status?.madeForKids === false ? '' : 'house: false');
row('Self-declared made for kids', ch.status?.selfDeclaredMadeForKids);
row('Long uploads', ch.status?.longUploadsStatus, ch.status?.longUploadsStatus === 'allowed' ? '' : 'films run past 15 minutes; needs allowed');
row('Privacy', ch.status?.privacyStatus);
row('Topic categories (YouTube\'s reading)', (ch.topicDetails?.topicCategories || []).map((u) => decodeURIComponent(u.split('/').pop())).join(', '));
row('Localizations', Object.keys(ch.localizations || {}).join(', '));

/* ---- uploads -------------------------------------------------------------- */
const uploads = ch.contentDetails.relatedPlaylists.uploads;
const ids = [];
for (let page = ''; ;) {
  const j = await get(`playlistItems?part=contentDetails&playlistId=${uploads}&maxResults=50${page ? `&pageToken=${page}` : ''}`, 'playlistItems');
  ids.push(...(j.items || []).map((i) => i.contentDetails.videoId));
  if (!j.nextPageToken) break; page = j.nextPageToken;
}
const videos = [];
for (let i = 0; i < ids.length; i += 50) {
  const j = await get(`videos?part=snippet,status,contentDetails&id=${ids.slice(i, i + 50).join(',')}`, 'videos');
  videos.push(...(j.items || []));
}
const off = [];
for (const v of videos) {
  const s = v.snippet, st = v.status;
  const got = { categoryId: s.categoryId, defaultLanguage: s.defaultLanguage, defaultAudioLanguage: s.defaultAudioLanguage, license: st.license, embeddable: st.embeddable, selfDeclaredMadeForKids: st.selfDeclaredMadeForKids ?? st.madeForKids };
  const diff = Object.entries(HOUSE).filter(([k, want]) => got[k] !== want).map(([k, want]) => `${k} ${JSON.stringify(got[k])} (house ${JSON.stringify(want)})`);
  if (st.madeForKids) diff.push('madeForKids true');
  if (s.tags?.length) diff.push(`tags: ${s.tags.join(', ')}`);
  if (st.containsSyntheticMedia !== undefined) diff.push(`containsSyntheticMedia ${st.containsSyntheticMedia}`);
  off.push({ id: v.id, title: s.title, privacy: st.privacyStatus, published: s.publishedAt, diff });
}
say();
say(`## Uploads: ${videos.length}`);
say();
const clean = off.filter((o) => !o.diff.length);
say(`${clean.length} match the house values exactly. The rest, with what differs:`);
say();
for (const o of off.filter((x) => x.diff.length)) say(`- \`${o.id}\` ${o.privacy} ${o.published.slice(0, 10)} "${o.title.slice(0, 70)}": ${o.diff.join('; ')}`);

/* ---- playlists ------------------------------------------------------------ */
const pls = [];
for (let page = ''; ;) {
  const j = await get(`playlists?part=snippet,status,contentDetails&mine=true&maxResults=50${page ? `&pageToken=${page}` : ''}`, 'playlists');
  pls.push(...(j.items || []));
  if (!j.nextPageToken) break; page = j.nextPageToken;
}
say();
say(`## Playlists: ${pls.length}`);
say();
for (const p of pls) say(`- \`${p.id}\` ${p.status.privacyStatus} "${p.snippet.title}", ${p.contentDetails.itemCount} videos${p.snippet.description ? '' : ', no description'}`);

say();
say('## Not readable through the API (Studio only, checked by eye)');
say();
for (const s of ['Settings > Upload defaults (both tabs)', 'Settings > Channel > Advanced: third-party AI training, automatic captions and chapters, channel redirect', 'Settings > Channel > Feature eligibility (intermediate and advanced features)', 'Settings > Permissions (who holds the channel)', 'Settings > Community moderation', 'Customization > Layout (featured video for returning subscribers, featured sections)', 'Customization > Profile: links shown on the banner, business contact email', 'Monetization status'])
  say(`- ${s}`);

const md = lines.join('\n') + '\n';
fs.mkdirSync(OUT, { recursive: true });
const stamp = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(OUT, `${stamp}.md`), md);
fs.writeFileSync(path.join(OUT, `${stamp}.json`), JSON.stringify({ channel: ch, videos, playlists: pls }, null, 1));
process.stdout.write(md);

if (!APPLY) process.exit(0);

/* ---- apply (write) -------------------------------------------------------- */
const { EDITIONS, SERIES } = await import('../src/lib/editions.mjs');
const FILMS = JSON.parse(fs.readFileSync(new URL('../src/lib/films.json', import.meta.url)));
async function send(method, url, body, what) {
  if (DRY) { console.log(`DRY ${method} ${url.split('?')[0]} ${what}`); return null; }
  const r = await fetch(`${DATA}/${url}`, { method, headers: { ...auth, 'content-type': 'application/json' }, body: body && JSON.stringify(body) });
  if (!r.ok) { console.error(`youtube-settings: ${what} failed`, r.status, await r.text()); process.exit(1); }
  return r.status === 204 ? null : r.json();
}
console.log(`\n# Apply${DRY ? ' (dry: nothing is written)' : ''}\n`);

// The channel. Space-separated, multi-word terms quoted (the API's format), 500 characters at most.
// Every term names a subject a published edition covers; checked by the audit's skeptic, 21 Dec 2026.
const KEYWORDS = 'Aedificare "AI agents" "artificial intelligence" "AI infrastructure" "data centers" "power grid" semiconductors GPU NVIDIA "Wi-Fi HaLow" "mesh networking" "location data" "data brokers" surveillance privacy cryptocurrency "Navier-Stokes" mathematics "technology documentary" "tech news" "science and technology"';
if (KEYWORDS.length > 500) { console.error('youtube-settings: keywords over 500 characters'); process.exit(1); }
const WRITABLE = ['country', 'description', 'defaultLanguage', 'keywords', 'trackingAnalyticsAccountId', 'unsubscribedTrailer'];
const next = Object.fromEntries(WRITABLE.filter((k) => b[k] !== undefined).map((k) => [k, b[k]]));
Object.assign(next, { keywords: KEYWORDS, defaultLanguage: 'en' });
for (const k of WRITABLE) if (JSON.stringify(b[k]) !== JSON.stringify(next[k])) console.log(`channel ${k}: ${JSON.stringify(b[k] ?? null)} -> ${JSON.stringify(next[k])}`);
if (WRITABLE.some((k) => JSON.stringify(b[k]) !== JSON.stringify(next[k]))) {
  await send('PUT', 'channels?part=brandingSettings', { id: ch.id, brandingSettings: { channel: next } }, 'channel brandingSettings');
  if (!DRY) {
    const back = (await get('channels?part=brandingSettings&mine=true', 'channels read-back')).items[0].brandingSettings.channel;
    const lost = WRITABLE.filter((k) => JSON.stringify(back[k]) !== JSON.stringify(next[k]));
    if (lost.length) { console.error(`youtube-settings: read back differs on ${lost.join(', ')}:`, JSON.stringify(back)); process.exit(1); }
    console.log('channel: written and read back');
  }
}

// The playlists, from the site's own lists.
const linked = EDITIONS.filter((e) => !e.draft && FILMS[e.slug]); // site order: newest first
const SITE = 'https://aedificare.art';
const wantLists = [
  { title: 'Editions', description: `Every edition's film, newest first. Each is read, in one synthetic voice, from a dated and sourced edition at ${SITE}`, ids: linked.map((e) => FILMS[e.slug].id) },
  ...Object.entries(SERIES).map(([key, name]) => ({
    title: name,
    description: `${name}: the editions on one thread, in the order they were issued. ${SITE}`,
    ids: linked.filter((e) => e.series === key).sort((x, y) => x.seriesOrder - y.seriesOrder).map((e) => FILMS[e.slug].id),
  })).filter((l) => l.ids.length >= 2), // a thread of one film is not a playlist yet (Data waits for The Night Pin's film)
];
for (const want of wantLists) {
  let pl = pls.find((p) => p.snippet.title === want.title);
  if (!pl) {
    console.log(`playlist "${want.title}": create, public, ${want.ids.length} films`);
    pl = await send('POST', 'playlists?part=snippet,status', { snippet: { title: want.title, description: want.description, defaultLanguage: 'en' }, status: { privacyStatus: 'public' } }, `create ${want.title}`);
  } else {
    const fix = pl.snippet.description !== want.description || pl.status.privacyStatus !== 'public';
    console.log(`playlist "${want.title}": exists (${pl.id})${fix ? ', description or privacy set' : ''}`);
    if (fix) await send('PUT', 'playlists?part=snippet,status', { id: pl.id, snippet: { title: want.title, description: want.description, defaultLanguage: 'en' }, status: { privacyStatus: 'public' } }, `update ${want.title}`);
  }
  const items = [];
  if (pl?.id) for (let page = ''; ;) {
    const j = await get(`playlistItems?part=snippet&playlistId=${pl.id}&maxResults=50${page ? `&pageToken=${page}` : ''}`, 'playlist items');
    items.push(...(j.items || []));
    if (!j.nextPageToken) break; page = j.nextPageToken;
  }
  for (const it of items.filter((i) => !want.ids.includes(i.snippet.resourceId.videoId))) {
    console.log(`  remove ${it.snippet.resourceId.videoId} (not a linked film)`);
    await send('DELETE', `playlistItems?id=${it.id}`, null, `remove ${it.snippet.resourceId.videoId}`);
  }
  const have = new Set(items.map((i) => i.snippet.resourceId.videoId));
  for (const [pos, id] of want.ids.entries()) {
    if (have.has(id)) continue;
    console.log(`  add ${id} at ${pos}`);
    if (pl?.id) await send('POST', 'playlistItems?part=snippet', { snippet: { playlistId: pl.id, position: pos, resourceId: { kind: 'youtube#video', videoId: id } } }, `add ${id} to ${want.title}`);
  }
}
console.log(DRY ? '\ndry: nothing written' : '\ndone');
