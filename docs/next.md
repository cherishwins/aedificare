# Next: where to pick up

The handoff, rewritten at the end of every session (standing rule, owner,
21 Dec 2026: "leave everything the best we can with notes on how to best
continue... always"). Read it after CLAUDE.md and `docs/asks.md`. Keep it
to one screen: what is true now, what waits on whom, and the next move.

Last written: 30 Dec 2026.

## State

- **Site**: live on `main`, Vercel deploys every merge. Every source on a
  published edition links its document (`src/components/Source.astro`);
  five entries questioned by that pass were checked on 22 Dec and three
  pages corrected (CLAUDE.md, Discoverability, "Sources are links").
- **Vercel**: the original connector sees the "solidarity" team again.
  Firewall on Vercel's defaults, no AI bots blocked (checked 22 Dec, nothing
  for the owner to do). Web Analytics: 63 visitors, 74 page views, 22 Nov to
  22 Dec. The four accounts the owner attached on 22 Dec (kjfamily, Panda,
  of8, Cherish/Jpanda) hold no Aedificare project.
- **Channel**: 10 films linked, all public, few views.
- **The Floor's re-cut is ready to watch** on the release `film-the-floor`
  (`recut.yml` run 51050887519, 22 Dec, on `main` f2c15b92): 146 inserts in
  the film, 12 in the Short, the two pops gone, Morse Micro's label dated
  11 Dec, the 42 self captures shot again with their source links. Every
  insert looked at on contact sheets, two full size; nothing regressed
  against the review of 21 Dec. Nothing on YouTube.
- **Four films are finished but for their voice.** Each was rendered whole
  with a silent stand-in and looked at on contact sheets on 23 Dec; each
  script's facts passed a skeptic and `check --online`; every shot comes
  from a public archive, so no clip waits on the owner.
  - *PJM* (`pjm-data-centres`), about 570 credits. It is news: rewritten
    around PJM's auction of 22 Dec. **The release
    `film-ep-pjm-data-centres` still holds that morning's outdated film: do
    not upload it.**
  - *SpaceX* (`short-spacex-google`), a Short, about 110 credits: a third of
    the quarter's revenue from one unnamed customer. It names Anthropic,
    with figures from its own S-1/A and no characterisation.
  - *SoftBank* (`softbank-975`), about 800 credits: read again on 23 Dec,
    one wrong chart and four lines corrected, two December items added.
  - *CleanSpark* (`cleanspark-meta`), about 800 credits: rewritten on 23 Dec.
    A bitcoin miner's notes, secured on Meta's rent, sold in September to
    yield 8.25%; a second data centre leased to Meta paid 9.6% in December
    (our arithmetic from both filings), and its power is not approved yet.
- **Film type fills the frame since 23 Dec** (`full` in `shotContext`):
  numbers to 620 px, longer charts at half as large again, a diagram's
  labels clear of its boxes. The re-cuts keep the old sizes until the owner
  has judged The Floor's.
- **The pipeline's ElevenLabs account has 51 credits left** (reset about 7
  Jan). A green `episode.yml` run is not a filed film; read the release's
  asset times.
- **`episode.mjs check` now fails before a credit is spent** on the faults
  that used to stop a render afterwards (CLAUDE.md, "A script is held to
  its sources"). Run it on a script first, always.
- **The Grade is checked** (Findings 0m): its thesis did not hold as
  printed, the draft is rewritten to what its sources carry, and it is held
  for the owner's yes on ten lines.
- **Titles are scored before publishing**
  (`research/narrative-survival/titles-2026-12-22.csv` for PJM, `titles-2026-12-23.csv`
  for SpaceX; A is title, B title2, C title3); add the video id and later
  the views.

## Waiting on the owner (shortest first)

0. **The video process** (`docs/video-process.md`, 24 Dec): four
   questions at its end. The first is to watch a silent test render the
   builder files in the week of 28 Dec. The channel check is now weekly,
   on Mondays (the owner, 24 Dec).

0b. **What Fireship-grade episodes need** (`docs/asks.md`, F1 to F6, 30
   Dec): a voice budget, retention data, a free Pexels key, a yes on five
   things the builder makes itself, an optional gag library, and a
   one-word publish.

1. **Voice credits**, about 2,350 for all four films (`docs/asks.md` 0a).
   PJM is news, so sooner is better; without them they wait for the reset,
   about 7 Jan.
2. **"Go" on the channel settings** (type "go"; no clicks).
3. **Whether The Floor's re-cut replaces the public film**: watch it on
   the release `film-the-floor`, then say "replace" (it goes up private
   beside the old one, which stays public until you publish the new).
4. **Enable the YouTube Analytics API**: one button (`docs/asks.md` 1).
5. **Bing Webmaster Tools** import from Search Console (`docs/asks.md` 3b).
6. **GitHub repo About → Website** (`docs/asks.md` 3c).
7. **A yes, line by line, on The Grade's ten reworded lines**
   (`research/the-grade/VERDICTS.md`); then it can be issued.
8. The Studio checklist in `docs/channel-settings.md`, items 2 to 9.
9. **fitforgov.com**: the owner's call outside this repo (`docs/asks.md` 2).

## The builder's next moves, in order

1. On "replace": `youtube.yml` with `upload --replace the-floor`, private,
   then relink once the owner publishes it.
2. On "go": apply the channel settings, read them back.
3. On a yes to The Grade: apply any wording the owner changes, flip
   `draft`, write and check the packaging (dek, seoTitle, description), add
   the print's canonical to `vercel.json`, and build.
4. Once Analytics is on: the retention curves pick which film to fix
   first. Then the Countersign pilot.
5. **When there are credits**: `episode.yml` with `slug=pjm-data-centres`
   and `upload=no`, look at the film and the Short, and send them to the
   owner; then `short-spacex-google`, `cleanspark-meta` and `softbank-975` the same
   way. **On "upload PJM"** after that: first read again the three things the script's own
   comment lists (FERC's ruling in ER27-454, the monitor's rerun of
   December, the board's answer to the states), then `episode.yml` with
   `slug=pjm-data-centres` and `upload=film`, which stages film and Short
   as private. After 12 Jan 2027 the upload refuses until the sources are
   read again (`read:` plus 21 days).
6. Before the SpaceX Short goes up, look for anything newer than 23 Dec: a
   notice from Google or SpaceX (the right to give one opens after 31 Dec)
   or the fourth quarter's report. Before SoftBank's: its ratings, its cost
   of insurance, OpenAI's filing. Before CleanSpark's: any newer notes on a
   Meta lease, Louisiana's ruling on Applied Digital's power contract, and
   CleanSpark's December quarter (due early February).
7. Older owner items still open: the Tie-In verdict list, The Night Pin's
   View, title and NCSL counts, The Middleman's title, LOADOUT's full pass, NS-03 and Edition 12 (`docs/ledger.md`).
