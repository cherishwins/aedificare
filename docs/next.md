# Next: where to pick up

The handoff, rewritten at the end of every session (standing rule, owner,
21 Dec 2026: "leave everything the best we can with notes on how to best
continue... always"). Read it after CLAUDE.md and `docs/asks.md`. Keep it
to one screen: what is true now, what waits on whom, and the next move.

Last written: 1 Jan 2027, evening.

## State

- **Site**: live on `main`, Vercel deploys every merge. Nothing on it
  changed today.
- **Channel**: 10 films linked, all public, few views. The owner's verdict
  on them (1 Jan): "the video quality sucks", and the ask is Fireship
  grade. Those ten are readings of essays over a rose; the episode format
  is the answer, and today was the first day any episode had a voice.
- **The calls on the films are the builder's** (owner, 1 Jan, "go wild";
  CLAUDE.md, Decisions log): pace, sounds, gags, what a film shows. Not
  delegated: nothing goes public on YouTube by a machine. Every render is
  dispatched with `upload=no` and filed on its release for the owner.
- **Voice credits**: the pipeline's ElevenLabs account (secret `PLUTO`,
  holds the channel's voice) is on Creator, 121,006 credits, renewing 31
  Jan. Spent today: 4,150 (3,404 on three films, 746 on the Truth Terminal
  episode).
- **Three episodes are voiced and filed**, 1 Jan, each with `pace: 0.25
  1.12` (about 150 words a minute) and `sfx: on`:
  - `film-ep-pjm-data-centres`: film and Short. Complete.
  - `film-ep-softbank-975`: film and Short. Complete.
  - `film-ep-cleanspark-meta`: **six slates in the film** (the USGS map
    server answered 504 and VOA's address redirected to a host the fetcher
    did not know). The fetcher is fixed; render it again (no credits: the
    voice is in `main`'s cache).
- **The Truth Terminal episode** (`source/episodes/countersign-pilot.md`,
  version 4) is the one built to be watched: the real pages on screen,
  logos that land on names, eleven public-domain gags (Metropolis's robot,
  Chaplin, Keaton, a 1957 rocket), a NASA rover, about five and a half
  minutes, and a Short. A skeptic read it against the page and every
  source, and seventeen of its findings changed the script (CLAUDE.md,
  Decisions log, 1 Jan). **Voiced and filed 1 Jan, 15:36 UTC**, on the
  release `film-ep-countersign-pilot` (run 53154626140): 4.8 minutes, 86
  shots, all twelve clips arrived, 24 pages captured, a Short of 132 s.
  Frames were pulled from the filed file and looked at; the owner was sent
  both in chat. Its footage fetch took 35 minutes (3.7 GB from the Internet
  Archive), which is why the fetcher should learn to fetch only the
  seconds it needs (next moves, 6).
- **The SpaceX Short is not voiced**: its script tells 31 Dec and January
  as still to come and `check` refuses it. It needs its three filings read
  again first.
- **Code landed today**: the `logo` shot, larger page shots in an episode's
  film, `| in: h1` guidance, the fetcher's retry and pixel squaring, the
  Google Business Profile pack (`tools/generate-social.mjs --only google`).

## Waiting on the owner (shortest first)

0. **Watch the films and say what is wrong.** Releases tab on GitHub:
   `film-ep-countersign-pilot` first (the flagship), then PJM and
   SoftBank. One sentence each is enough: too slow, too dense, the gags,
   the voice, the sounds. The next film is built from that answer.
1. **"Upload" for any film you like.** It goes up private; you press
   publish. If YouTube shows a copyright claim on the Truth Terminal film
   (Metropolis's restoration is the likely one), say so and the clip is
   swapped.
2. **Two lines on The Countersign's page are the edition's own faults**,
   found by the film's skeptic: "$22M+ ... 21 Jan 2025" is Decrypt's
   valuation at 23 Jan prices, not what the sale fetched; and "within
   four months" runs two days past four months for the billion. Say
   "correct them" and the page gets both with a dated note.
3. **The Google Business Profile pack** (sent 1 Jan): a yes on the
   description, the profile's name ("ÆDiFiπcαre" against Aedificare), the
   category.
4. **Which Firecrawl account is Aedificare's**, or none (`docs/asks.md`).
5. Still open from before: "go" on the channel settings; whether The
   Floor's re-cut replaces the public film; the YouTube Analytics API
   button (retention data is what tells us which second loses people);
   Bing Webmaster Tools; the repo's About website; The Grade's ten lines;
   the Studio checklist; fitforgov.com.

## The builder's next moves, in order

1. **On the owner's notes about the Truth Terminal film**, change it and
   render again; the voice is cached on `main`, so only changed paragraphs
   cost credits.
2. **Read CleanSpark's second run**, 53154633623 (dispatched 14:52 UTC on
   `main` ae1a5f6, still fetching footage an hour later): its log for
   "still slates", and the release's asset times. If it timed out or still
   has slates, find which source was slow (VOA's file is the suspect) and
   fix that before a third run.
3. **SpaceX Short**: read its three SEC sources again for anything on or
   after 31 Dec (Google's notice right, the fourth quarter), reword the
   timeline, set `read:`, a skeptic over the change, then voice it. It
   names Anthropic: figures from filings only, no characterisation.
4. **On the owner's notes**, rebuild the next episode to them. The ten
   public films are the backlog: each edition wants an episode script like
   the Truth Terminal one (five minutes, its pages on screen), not a
   reading. Order by what Analytics says once the API is on; without it,
   start with The Supply Cabinet (the story still drawing views).
5. **Before any upload**: PJM refuses after 12 Jan until its sources are
   read again (`read:` plus 21 days); SoftBank and CleanSpark have their
   own lists in their scripts' comments.
6. **Builds still owed**: the footage fetcher fetching only the stretch a
   file's name asks for (ffmpeg over range requests, every redirect hop
   still checked against the archives; a film then costs megabytes, not
   800); a scrolling page shot and a code shot (notes in
   the previous handoff are in git history, `docs/next.md` of 30 Dec); a
   higher-density capture for headlines, which would let a headline fill
   the frame sharp where today it is enlarged.
7. Older owner items: the Tie-In verdict list, The Night Pin's View, title
   and NCSL counts, The Middleman's title, LOADOUT's full pass, NS-03 and
   Edition 12 (`docs/ledger.md`).
