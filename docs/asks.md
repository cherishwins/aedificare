# Asks: what the builder needs from the owner

The standing rule (CLAUDE.md, Decisions log, 21 Dec 2026): whenever access,
a key, an account, a tool or clutter is slowing the work or making it
riskier, the builder says so here and in chat, with the reason and the
exact clicks, and asks for access to be taken away as readily as given.
Every session reads this file with CLAUDE.md; an ask that is done or
dropped leaves the list in the same commit, with one line under Done.

Newest first within each group. Last read: 30 Dec 2026.

## What Fireship-grade episodes need (30 Dec 2026)

The owner asked what tools would make the episodes like Fireship's. Measured
in October (`source/film/plan-2026-10-26.md`), the gap is pace, evidence on
screen and speed to the news. Most of it is budget and permission, not
software: the PJM film, news on 22 Dec, has waited since then for 570 voice
credits. In order of effect:

**Answered 30 Dec 2026: "Yes to both"**, to "will you top up the voice
credits and say yes to the five things I build myself?" F1 is agreed and
F4 approved. **The top-up went to an account without the channel's voice**
(item 0a below, which has the two ways out). F2, F3, F5 and F6 are still
open.

F1. **A voice budget that never runs dry.** Item 0a below, and question 2
   of `docs/video-process.md`. A script at Fireship's density is about
   1,100 words, some 700 credits; a film and a Short a week is about 4,500
   a month. Nothing else on this list matters while a finished film waits
   two weeks for its voice.
F2. **Retention data.** Item 1 below (one button), and the vidIQ connect
   link finished with the Aedificare channel picked. Pace is tuned on the
   second where viewers leave; without the curve it is tuned by guess.
F3. **Modern footage: a free Pexels API key**, stored as the repository
   secret `PEXELS_API_KEY` (pexels.com/api, sign up, copy the key; then the
   repo's Settings, Secrets and variables, Actions, New repository secret;
   never pasted in chat). The public archives give 1940s film, and a story
   about data centres wants a data centre. Pexels' licence allows
   commercial use without a fee; the builder reads the licence page again
   before the first clip and credits each one. It is a new class of source
   beside override 8's public domain, so it needs the owner's yes.
F4. **A yes on what the builder makes itself, no account needed**
   (approved 30 Dec 2026):
   (a) screen recordings of the real page (a filing scrolled, a repository,
   a price page), made with the Chromium already here, where a film now
   shows a still; (b) sound effects on cuts, made once and reused:
   **built the same day as `sfx: on`, and it needs the owner's ear**. Six
   sounds, computed like the bed, the same in every film (`tools/sfx.py`);
   a sheet of the six and 48 seconds of voice, bed and sounds went to the
   owner in chat. Until the owner says they sound right, no script turns
   them on. (c) the voice faster:
   **built the same day as `pace:`, and it needs the owner's ear**. The
   plan was ElevenLabs' speed 1.2, but its own guide says Eleven v4 does
   not apply that setting (v4 Turbo, the voice's model, is not named; a
   trial costs credits), and a quarter of a narration is silence anyway, so
   the pace is made after the voice has spoken, at no
   credit (`tools/pace.py`): pauses capped, tempo up to 1.2 with the pitch
   kept. Four samples of the same 173 words went to the owner in chat (A
   as spoken, 120 words a minute; B pauses capped, 145; C capped and 10
   percent faster, 159; D tighter and 15 percent, 173). **The owner picks
   one by ear; until then no script carries a `pace:` line.** (d) company
   logos (Simple Icons, CC0) and a code shot: not built yet; (e) a snap
   zoom: **built the same day** as `| snap: phrase` on a footage or gag
   tag, a cut closer on the word that says it, once or twice, never a
   glide (`source/episodes/FORMAT.md`). (a) is not built yet.
F5. **Optional: a gag library.** Fireship's memes are copyrighted clips
   used for a second or two. The builder does not download films or rip
   YouTube, so either the owner drops twenty or thirty favourites once on a
   Release named `gags`, reused in every film with the Content ID risk
   accepted per video (override 8), or the silent-film gags stay as the
   house signature, which no other channel has and nothing can claim.
F6. **A one-word publish.** News loses its value in days. The builder
   uploads private and sends the link; the owner answers "publish". Or a
   standing rule: scheduled public 24 hours after upload unless the owner
   says stop.

Not wanted: generated video (Runway, vidIQ and ElevenLabs can all make it
from here). It reads as slop, YouTube's inauthentic-content rule targets
it, and it is the opposite of showing the evidence.

## Blocking

0a. **Voice credits, on the account that holds the voice** (30 Dec 2026;
   about 2,400 for the four finished films: PJM 670, the SpaceX Short 110,
   CleanSpark 800, SoftBank 800). **The 40,000 the owner added on 30 Dec
   are on an account that cannot speak in the channel's voice.** Three
   ElevenLabs accounts are in play, read that day:
   - the pipeline's, behind the secret `PLUTO`: plan "payg", 9,994 of
     10,000 used, 6 left, reset 7 Jan 2027. It holds the channel's voice,
     `aedificare-husky-american`. Today's PJM render stopped there and
     filed nothing.
   - a Starter account connected to Claude: 0 of 40,000 used, reset 29 Jan.
     No voice of ours in it.
   - a Creator account connected to Claude: 106,310 of 131,000 used, reset
     22 Jan. No voice of ours in it; other shows use it.
   The voice is a designed one, and ElevenLabs shares those only inside
   their own workspace, never by link to another account (its help page
   "How do I share a voice?", read 23 and 30 Dec). Two ways out, and the
   million credits that are coming should land wherever this ends up:
   - **A. Put credits where the voice is.** Sign in to the ElevenLabs
     account whose Voices, My Voices lists `aedificare-husky-american`
     (its Subscription page says pay as you go, 10,000), and add the plan
     or the credits there. Nothing else changes; films render the same
     hour. If the million comes from ElevenLabs, ask them to credit that
     account, or to move the voice.
   - **B. Rebuild the same voice in the account with the 40,000.** Its
     design is on record: the description, the seed (20261017), the model
     and the three candidate recordings, on the release `voice-samples`,
     and the passage it was designed on is still what the tool sends
     (checked 30 Dec). In that account: Developers, API keys, create a
     key; in this repository: Settings, Secrets and variables, Actions,
     New repository secret named `ELEVENLABS_API_KEY_TEST`; never paste it
     in chat. The builder then runs the same design there and compares the
     three candidates with the three on record. If they are the same
     recordings, the voice can be saved there under a new id, proved
     against the old one on one line for the owner's ear, and the
     pipeline moved to that key. If they differ, ElevenLabs does not
     reproduce a design across accounts, B is dead, and nothing was
     changed. A design costs credits on that account (under 2,000, by
     October's run of the same tool). The builder never designs a different
     voice for the channel: ten public films speak in this one.
   Between 21 Dec 19:00 and 22 Dec 11:21 UTC the pipeline's account lost
   1,419 credits that no run in this repository spent, so something else
   uses it; its usage page says what.

0. **"Go" on the channel settings** (`docs/channel-settings.md`; the dry
   run of 21 Dec is clean): keywords, default language and four public
   playlists, written through `youtube.yml action=settings set=apply`. Only
   the owner's word is needed, no clicks.

1. **Turn on the YouTube Analytics API** in the Google Cloud project the
   channel's OAuth client lives in (project number 239650651246, the one
   called "music"). `youtube.yml action=analytics` reached YouTube on 21
   Dec 2026 and was refused with `SERVICE_DISABLED`: the API was never
   enabled there. Fix: console.cloud.google.com, that project, APIs &
   Services, Library, "YouTube Analytics API", Enable. No new key: the
   refusal came before any scope check, so if the token was minted without
   the read scopes the next run will say so, and it is minted once more
   with `tools/youtube-auth.mjs`. Then the builder reads retention, watch
   time and traffic for every video. Direct link (switch accounts until one
   shows an Enable button rather than a permission error):
   https://console.cloud.google.com/apis/library/youtubeanalytics.googleapis.com?project=gen-lang-client-0610780259
   Enabling an API there creates no charge: YouTube's APIs are free and
   limited by quota (the owner asked, 21 Dec). The vidIQ connector, the
   other route, is signed in as the channel's Google account but has no
   channel attached; its connect link must be finished with the Aedificare
   channel picked and every permission ticked.
2. **fitforgov.com expired on 6 Nov 2026 and is in its redemption period**
   at GoDaddy (Verisign's registry record, read 21 Dec 2026: status
   "redemption period", no name servers). It can still be restored, at
   GoDaddy's redemption fee plus the renewal; once redemption ends it is
   deleted and anyone can register it. `team.fitforgov.com`,
   `munitech.fitforgov.com` and `bylawbot.fitforgov.com` sit on it. Not
   this repository's, and the most urgent item on the list. (senior-review.com
   and seniorenergysavings.com no longer resolve either; likely let go on
   purpose.)

## Access that would help

3. **Read-only Search Console access** through a Google Cloud service
   account added as a Restricted user on the aedificare.art property, its
   key stored as a repository secret. Then a workflow pulls each page's
   queries, position and index status weekly, instead of the owner
   exporting by hand. The builder writes the click-by-click steps first.
3b. **Bing Webmaster Tools**: sign in at bing.com/webmasters with the
   Google account that owns Search Console, choose "Import from Google
   Search Console", tick aedificare.art. Free, about two minutes. Its AI
   Performance report is the only first-party report of AI answers
   (Copilot and Bing) citing the site, and Bing's index feeds several
   assistants (the AI research of 21 Dec 2026).
3c. **GitHub repo About → Website**: on the repo's home page, the gear
   beside About, Website `https://aedificare.art`. The API refuses this
   write from a session.

## Cleanup waiting on a decision

4. **Vercel projects in the Cherish at Central Park and Jpanda teams**: 46
   projects, with duplicates across the two teams and about ten v0
   scratch projects. A read-only inventory with a skeptic's check (21 Dec)
   sorted them into keep, review and safe to delete; nothing is deleted
   without the owner's yes, list by list, and the connector, now on the
   solidarity account, would need those accounts connected to do it.
5. **The daily channel check**: three mornings in a row with nothing new
   (18 to 20 Dec). Weekly on Mondays, plus a check on the morning a film
   is scheduled, would spend less for the same coverage.

## Access the builder does not need

- **The four Vercel accounts attached on 22 Dec 2026** (labelled kjfamily,
  fitforgov (team Panda), waterworth (team of8) and cherish (teams Cherish
  at Central Park and Jpanda)). None holds an Aedificare project: the site
  is on the "solidarity" team, which the original Vercel connector reaches.
  Keep any the owner wants for other work; for this repository they are
  reach without a use, and each can buy domains or delete projects. To
  remove one: claude.ai → Settings → Connectors → the Vercel entry with
  that label → Disconnect.

## Done

- 21 Dec 2026: Advanced features on the channel read Enabled (owner).

- 21 Dec 2026: Vercel deploys `main` again. The owner disconnected and
  reconnected GitHub; a deploy of `cb54627c` through the connector built,
  and the live build stamp read it the same minute.
- 21 Dec 2026: the Vercel connector reaches the solidarity team, which
  hosts aedificare.art (owner).
