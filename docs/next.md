# Next: where to pick up

The handoff, rewritten at the end of every session (standing rule, owner,
21 Dec 2026: "leave everything the best we can with notes on how to best
continue... always"). Read it after CLAUDE.md and `docs/asks.md`. Keep it
to one screen: what is true now, what waits on whom, and the next move.

Last written: 22 Dec 2026.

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
- **The PJM episode is rendered and filed** on the release
  `film-ep-pjm-data-centres` (run 51043909919, 22 Dec): 5:44 in the
  channel's voice (509 credits), nine of its twelve footage shots fetched
  from public-domain archives and looked at frame by frame. Three are still
  slates: `control-room`, `ferc-bowring` and `wh-pledge`. The Short shows
  the `ferc-bowring` slate for about 17 s, so neither film can go up until
  those clips arrive. Nothing is on YouTube. The voice is in the Actions
  cache, so a render costs no credits while the cache lives (GitHub drops
  an entry after 7 idle days, so until about 29 Dec).

## Waiting on the owner (shortest first)

1. **"Go" on the channel settings** (type "go"; no clicks).
2. **Whether The Floor's re-cut replaces the public film**: watch it on
   the release `film-the-floor`, then say "replace" (it goes up private
   beside the old one, which stays public until you publish the new).
3. **Enable the YouTube Analytics API**: one button (`docs/asks.md` 1).
4. **Bing Webmaster Tools** import from Search Console (`docs/asks.md` 3b).
5. **GitHub repo About → Website** (`docs/asks.md` 3c).
6. The Studio checklist in `docs/channel-settings.md`, items 2 to 9.
7. **fitforgov.com**: the owner's call outside this repo (`docs/asks.md` 2).
8. **Three clips for the PJM episode**, attached to a published release
   named `footage-pjm-data-centres`: `ferc-bowring-at-6300.mp4`,
   `wh-pledge-at-100.mp4` and `control-room-at-<seconds>.mp4`. Where each
   is and what to cut is in `source/episodes/pjm-data-centres-footage.md`.
   They are on YouTube, which the builder does not download.

## The builder's next moves, in order

1. On "replace": `youtube.yml` with `upload --replace the-floor`, private,
   then relink once the owner publishes it.
2. On "go": apply the channel settings, read them back.
3. The Grade's sources (a draft, typed as tuples) get links with its check.
4. Once Analytics is on: the retention curves pick which film to fix
   first. Then the Countersign pilot.
5. **When the PJM clips arrive**: dispatch `episode.yml` with
   `slug=pjm-data-centres` and `upload=no`, look at the three new shots
   and the Short, and put it to the owner before anything is uploaded (the
   `upload` input defaults to `film`). One weakness to fix first if it
   bites again: `check --online` reads a 200 page that is not the article
   (PR Newswire answered one once on 22 Dec, and one re-run passed) as
   "quote not found", where it should call the source unverifiable.
6. Older owner items still open: the Tie-In verdict list, The Night Pin's
   View, title and NCSL counts, The Middleman's title, The Grade's sample
   audit, LOADOUT's full pass, NS-03 and Edition 12 (`docs/ledger.md`).
