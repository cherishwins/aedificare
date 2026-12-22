# Next: where to pick up

The handoff, rewritten at the end of every session (standing rule, owner,
21 Dec 2026: "leave everything the best we can with notes on how to best
continue... always"). Read it after CLAUDE.md and `docs/asks.md`. Keep it
to one screen: what is true now, what waits on whom, and the next move.

Last written: 21 Dec 2026, evening; the PJM episode added 22 Dec.

## State

- **Site**: live on `main`, Vercel deploys every merge. Since 21 Dec it is
  checked in WebKit, Gecko and Chromium (`browsers.yml`), every source on a
  published edition links its document (580 links,
  `src/components/Source.astro`), and robots, `/ai.txt` and the llms files
  carry the AI-discoverability research (CLAUDE.md, Discoverability).
- **Channel**: 10 films linked, all public, few views. The owner's verdict:
  "just audio".
- **The Floor's re-cut is rendered and filed** on the release
  `film-the-floor` (run 50874238367): 148 inserts over the clean film, and
  a 71 s Short. The builder looked at every insert. Three nits, none
  blocking: the pop "ENTERPRISE" (cut list line 157) covers the top lines
  of the Cisco page under it; "THE CHANNEL" (40, 41) touches the page's
  label; the Morse Micro release-notes label reads "2 Sep 2026" while the
  page now shows the 11 Dec revision (same numbers). Nothing is on YouTube.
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

1. **"Go" on the channel settings** (no clicks; the dry run is clean).
2. **Whether The Floor's re-cut replaces the public film.** Watch it on
   the release first. On yes: `upload --replace`, private, published when
   the owner says.
3. **Enable the YouTube Analytics API**: one button (`docs/asks.md` 1).
4. **Bing Webmaster Tools** import from Search Console (`docs/asks.md` 3b).
5. **GitHub repo About → Website** (`docs/asks.md` 3c).
6. The Studio checklist in `docs/channel-settings.md`, items 2 to 9.
7. **fitforgov.com** redemption at GoDaddy (`docs/asks.md` 2).
8. **Three clips for the PJM episode**, attached to a published release
   named `footage-pjm-data-centres`: `ferc-bowring-at-6300.mp4`,
   `wh-pledge-at-100.mp4` and `control-room-at-<seconds>.mp4`. Where each
   is and what to cut is in `source/episodes/pjm-data-centres-footage.md`.
   They are on YouTube, which the builder does not download.

## The builder's next moves, in order

1. On "go": apply the settings, read them back.
2. The three re-cut nits in `source/film/the-floor.cuts.md`, before any
   upload (move two pops, date one label), then `recut.yml` again.
3. **Corrections the source-link pass turned up**, each to check and
   correct in place with a dated note: The Supply Cabinet [01] calls METR's
   report "91-page" and the PDF at its address has 8 pages; The Hand in the
   Water [24] dates a newsletter 9 Sep that is dated 8 Sep; The Snapshot
   Problem [06] carries an earlier arXiv version's title; The Markup [12]'s
   bill of materials is in no public vendor document (the vendor's lists
   are in its paid guide); The Markup [03]'s spec sheet Rev. R now answers
   404 (Rev. S is served).
4. The Grade's sources (a draft, typed as tuples) get links with its check.
5. Once Analytics is on: the retention curves pick which film to fix
   first. Then the Countersign pilot.
6. **When the PJM clips arrive**: dispatch `episode.yml` with
   `slug=pjm-data-centres` and `upload=no`, look at the three new shots
   and the Short, and put it to the owner before anything is uploaded (the
   `upload` input defaults to `film`). One weakness to fix first if it
   bites again: `check --online` reads a 200 page that is not the article
   (PR Newswire answered one once on 22 Dec, and one re-run passed) as
   "quote not found", where it should call the source unverifiable.
7. Older owner items still open: the Tie-In verdict list, The Night Pin's
   View, title and NCSL counts, The Middleman's title, The Grade's sample
   audit, LOADOUT's full pass, NS-03 and Edition 12 (`docs/ledger.md`).
