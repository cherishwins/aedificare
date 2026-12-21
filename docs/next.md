# Next: where to pick up

The handoff, rewritten at the end of every session (standing rule, owner,
21 Dec 2026: "leave everything the best we can with notes on how to best
continue... always"). Read it after CLAUDE.md and `docs/asks.md`. Keep it
to one screen: what is true now, what waits on whom, and the next move.

Last written: 21 Dec 2026, end of session.

## State

- **Site**: live on `main`. Vercel deploys every merge again (since 21 Dec).
  CI and `verify-live` are green.
- **Channel**: 10 films linked on the site, all public. 158 subscribers,
  few views. The owner's verdict: the films "are just audio" and do not land.
- **Channel settings**: audited 21 Dec (`docs/channel-settings.md`).
  Advanced features read **Enabled**, per the owner on 21 Dec. That was
  the one that mattered: description chapters and clickable links depend
  on it.

## Waiting on the owner (shortest first)

1. **Say "go" on the channel settings** (no clicks). The builder then
   dispatches `youtube.yml action=settings set=apply`. The dry run is
   clean. It writes new keywords and the English default language, and
   creates four public playlists: Editions, Navier-Stokes, Haven, Agents.
2. **Enable the YouTube Analytics API**: one button in project
   `gen-lang-client-0610780259` ("music"). The link and the reason are in
   `docs/asks.md` item 1. Until then there are no retention numbers.
3. **The Studio checklist** in `docs/channel-settings.md`, items 2 to 9.
   No rush. Item 2 (hide the old personal subscriptions and likes) matters
   most.
4. **fitforgov.com**: expired, in its redemption period at GoDaddy, and
   the most urgent item, though not this repo's (`docs/asks.md` item 2).

## The builder's next moves, in order

1. On "go": apply the settings, then re-run `action=settings` to read them
   back.
2. Once Analytics is on: dispatch `youtube.yml action=analytics` and find
   where each film loses its viewers (the retention curves). That picks
   which film fix comes first.
3. **Make the films more than audio.** The work is already built and
   waiting:
   - The Floor's re-cut (`source/film/the-floor.cuts.md`, `recut.yml`)
     takes the rose from 66 percent of the screen time to 5.
   - The Countersign pilot (`source/episodes/countersign-pilot.md`) is a
     4:52 film written for the screen.
   - The PJM episode (`pjm-data-centres`) has 9 of its 12 public-domain
     shots fetched.

   The builder's recommendation to the owner: publish these before paying
   for any AI video. Runway-style footage is seasoning later, never an
   event or a real person faked, and realistic AI footage needs YouTube's
   disclosure.
4. Older owner items still open: the Tie-In verdict list, The Night Pin's
   View, title and NCSL counts, The Middleman's title, The Grade's sample
   audit, LOADOUT's full pass, and finding NS-03 and Edition 12
   (`docs/ledger.md`).
