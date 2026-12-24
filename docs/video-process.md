# Video process

A proposal of 24 Dec 2026, made after the owner said that "daily is way
too much" and asked for "better videos that are real videos with a
repeatable process". It stays a proposal until the owner answers the four
questions at the end. The rules it works under are in CLAUDE.md, and this
file points to them rather than repeating them.

How it was made: four lanes (where the pipeline stalls, the channel's own
numbers, the owner's Upon Further Review process, how comparable channels
work), then three designs (one the builder can run without the owner,
Shorts first, news first), a judge, and a skeptic over the draft. The
skeptic upheld 1 blocking and 11 smaller problems, and all of them are
fixed here. The design the builder can run without the owner won, with
19.5 of 25 against 16.5 (news first) and 15 (Shorts first).

## 1. Why the videos stall

- **Volume did not grow the channel.** 20 uploads between 19 and 31 Oct
  took subscribers from 156 to 158. Views arrive in the first two or three
  days and then stop. On 23 Dec the long films' median was 9 views (best
  96, The Countersign), and the Shorts' median was 35 (best 161, The
  Countersign's Short). Source: `youtube.yml action=list`, 23 Dec 2026.
  Checking the numbers every day can only show a flat line.
- **The owner is the bottleneck.** Six episode scripts were written and
  one was published (the onegov Short, 2 views). The PJM episode rendered
  on 22 Dec and still has three slates, because only the owner can
  download those clips (`docs/next.md`).
- **Nothing moves without a session.** No film was made between 1 Nov and
  21 Dec. From 12 Nov to 17 Dec nothing was committed at all (git log).
- **The edition films all look alike.** Each one is a voice over the same
  rose and type. YouTube asks that every video's substance be materially
  varied, and ours is. The risk is that a viewer sees the same look every
  time and reads it as a template
  (https://support.google.com/youtube/answer/1311392, read 24 Dec 2026).

## 2. The process in one paragraph

One episode a week, 6 to 9 minutes long, published on Thursday at 15:00
UTC, with one Short cut from its own narration at no extra voice cost.
Most of the screen shows the world and the documents: public-domain
footage the render fetches for itself, captures of the source filings,
and our own charts. Nothing needs the owner to download anything. The
builder does the work in scheduled sessions from Monday to Thursday. The
owner touches each episode twice: picking the story on Monday and saying
go on Wednesday. The numbers are read once a week, on Monday.

## 3. The week

Monday's pick is the story that ships the following Thursday. It is
researched this week, then scripted, voiced and checked next week.

- **Monday.** The builder reads last week's numbers, scores the candidate
  stories, and sends the **pick card**: two stories, each with its title,
  its one number, how long it stays true and what it costs in voice. The
  owner replies A, B or "neither". That takes about 2 minutes. Silence
  means the story is parked, not picked.
- **Tuesday.** The builder locks the script, runs a second skeptic and
  `episode.mjs check --online`, makes the page captures, writes the
  footage list with every in-point watched, and makes a silent test
  render. It costs nothing.
- **Wednesday.** The builder reads again every figure that can move,
  voices the film and renders it, reads the contact sheets, uploads the
  film and the Short as private, and sends the **go card**.
- **By Thursday 13:00 UTC.** The owner watches the film on a phone with
  the sound on, then watches the first 30 seconds again muted. The reply
  is "go", "fix: time and note" or "hold". That takes about 12 minutes.
  Then the owner presses Schedule in Studio. Nothing goes public from a
  machine.
- **Thursday 15:00 UTC.** The film publishes. The Short follows on Friday
  at 03:00 UTC.

That is about 15 minutes a week for the owner. The first week asks for
about 45 minutes once, for the four questions below and the test render.
A fix sent after Wednesday 22:00 UTC moves the film to the next slot.

**When a week slips**, the slot goes to a Short cut from a checked
edition, or to the next story in the bank. A banked story stays good for
21 days from its `read:` date. After that its sources are read again
before it ships (`source/episodes/FORMAT.md`). A wording fix within
seven days of the render voices again only the changed blocks, from
`episode.yml`'s narration cache. After seven days the whole voice is paid
again.

## 4. Gates

A problem is caught at the cheapest gate that can see it. Each gate ends
in pass, rework, back one gate, or park. A story gets at most two rounds
of rework. If the news moves after the check, the story is parked rather
than written a third time.

- **G0, the premise (Monday).** Every answer must be yes:
  - it is a technology story told through one number;
  - politics is not the subject, and a politician appears only as a beat
    (CLAUDE.md, override 8);
  - the number sits in a primary source the sandbox can open;
  - a case against it exists;
  - 80 percent of the running time can be covered without the owner;
  - it stays true for 21 days, or it can ship within 7 days of the news;
  - a title under 40 characters carries a real number;
  - the voice costs under 1,000 credits.
- **G1, the receipts.** A researcher and a skeptic per lane
  (`.claude/skills/research/SKILL.md`). The list of things not to say is
  written before the script.
- **G2, the script.** `check --online` passes, and a second skeptic reads
  every changed line.
- **G3, the silent test render.** No slates remain, and the rose is on
  screen 10 percent of the time or less. At least 8 new pictures arrive a
  minute, with no gap longer than about 10 seconds. The rose and
  picture-rate bars come from The Floor's re-cut
  (`source/film/the-floor.cuts.md`). No computed shot holds past 14.4
  seconds, which is `episode.mjs render`'s own warning.
- **G4, the voiced cut.** The alignment gate passes, the release files are
  newer than the run, and the contact sheets have been read.
- **G5, release.** Figures that move are read again within 48 hours, and
  then the owner says go.

## 5. Topics and pictures

Each candidate is scored 1 to 5 on these factors:

| Factor | Weight |
|---|---|
| A name strangers know | 0.20 |
| The sources are primary and openable | 0.20 |
| One number carries the contradiction | 0.15 |
| How long it stays true | 0.15 |
| How much of it we can show without the owner | 0.15 |
| Search demand now (vidIQ, read only) | 0.10 |
| Fits a series | 0.05 |

The famous name is weighted because The Countersign (Marc Andreessen and
a dollar figure) drew the channel's best film and best Short. Candidates
come from checked editions, SEC filings, FERC, DOE and PJM releases, and
the bank.

Where every picture comes from:

- **Charts, maps, cards, the title and the close** are our own work, from
  `tools/lib/chart.mjs` and Natural Earth. They pass the facts gate and
  `tools/check-brand.cjs`.
- **Our own pages** are shot from the build with `tools/capture.mjs self`.
- **Source documents** are shot with `tools/capture.mjs`. It uses an
  honest agent name, obeys robots.txt, refuses walls, and paints
  third-party photographs Void. US federal documents are public domain.
- **Footage and stills** are fetched by `tools/fetch-footage.mjs` from
  NASA, the Library of Congress, archive.org, DVIDS, government Flickr
  and energy.gov, with each item's licence written into `credits.txt`.
- **Government video that exists only on YouTube** becomes a quote card
  of its transcript. It is never downloaded.
- **Never used:** YouTube rips, network recordings, film clips, stock
  footage, AI-generated footage, or a cloned voice (CLAUDE.md, overrides
  6 and 8).

## 6. Cost

The voice costs about 0.11 credits a character (`docs/asks.md`, item 0a).

| Item | Credits |
|---|---|
| A 6 to 9 minute episode | 650 to 950 |
| Its Short | 0 |
| A standalone Short | about 110 |
| A picture fix | 0 |

Four episodes a month come to about 3,300 credits. If spending passes
4,500 in a month, everything stops until the cause is found. **First,
though**: the pipeline's account had 51 credits left on 22 Dec, and
between 21 and 22 Dec it lost 1,419 credits that no run in this repository
spent (`docs/asks.md`, item 0a). Until the owner finds what else uses
that account, the builder reads the balance before every voiced run.
Everything else costs $0.

## 7. The first videos

- **Week of 28 Dec: the test.** The builder files a silent test render of
  the SoftBank episode (a 60-second phone preview and contact sheets). It
  is made of archive footage, document captures and charts, and costs no
  credits. The owner says whether this is what "real videos" means. **If
  not**, nothing is voiced. The builder asks what is missing, shows two
  contrasting stills, and January waits until a revised test passes.
- **If yes**, these four go out once the voice account is topped up or has
  reset (about 7 Jan). Each has every source read again first:
  1. The SpaceX Short (`short-spacex-google`), about 110 credits. It names
     Anthropic, with figures only, so the owner clears that line
     (Decisions log, 18 Oct 2026).
  2. SoftBank (`softbank-975`), about 800. It replaces the
     `short-softbank-bag` script, which is dropped.
  3. PJM (`pjm-data-centres`), about 570, rewritten for December's auction
     and only if its re-read holds. The 22 Dec render is never uploaded.
     If the re-read fails, CleanSpark moves up.
  4. CleanSpark and Meta (`cleanspark-meta`), about 800, before CleanSpark
     reports in early February.

After those four, the first fresh story from the scored list.

## 8. What the builder builds first

Before week 1, while the voice account is empty:

1. Make `upload=no` the default in `episode.yml`, and take `public` out of
   its `privacy` choices, so a dispatch can never publish. Small.
2. Turn the existing credit-shortfall warning (`tools/narrate_eleven.py`)
   into a failure before narration starts, and make the run fail unless
   the release files are newer than the run. Under half a session.
3. A silent test-render input that files contact sheets and a 60-second
   phone preview. Half a session.
4. On the owner's yes: pause `film-queue.yml`'s daily schedule, keeping
   the manual dispatch. One line. As things stand it costs nothing,
   because it renders only published editions, but the morning a held
   edition is published it would spend about 2,000 credits without
   asking.
5. On the owner's yes: the four scheduled sessions, Monday to Thursday.

From week 2, at most half a session of tooling a week: a Short-only mode,
a script that scores every test render against G3, and the weekly numbers
card.

## 9. What we measure, and when we change course

The numbers are read on Mondays: each video at about 98 hours old (its
first Monday) and at 11 days (its second).

- **Films:** views, the share still watching at 30 seconds, average view
  duration, and traffic sources. Retention needs the YouTube Analytics
  API switched on (`docs/asks.md`, item 1). Impressions and click-through
  are only in Studio's Reach tab, so the owner reads those two there in
  about a minute.
- **Shorts:** engaged views and the share viewed against swiped away.
- **The process:** 3 of every 4 slots on time, owner time under 30
  minutes a week, and under 1,000 credits per episode.

When to change course:

- **After four episodes:** keep going if the films' median views at day
  11 reach 27 (three times today's 9). If not, change one thing at a
  time. Few impressions points to the topics. A low click-through points
  to the title and thumbnail. Under half still watching at 30 seconds
  points to the opening.
- **After eight episodes:** if no film has passed 100 views by day 11, the
  owner chooses between going Shorts first and changing the kind of
  story.
- **Two missed slots in a row:** a film every two weeks, still with weekly
  Shorts. A gate is never lowered.

## 10. The four questions for the owner

1. **The test.** Watch the silent SoftBank test render (filed the week of
   28 Dec). Is this the direction: yes or no?
2. **The cadence and the money.** One film every Thursday plus one Short,
   up to 1,000 credits an episode and 4,500 a month, spent without asking
   each week, with `film-queue.yml` paused and four scheduled builder
   sessions: yes or no?
3. **The voice account.** Open the ElevenLabs usage page and say what
   spent the 1,419 credits, and whether to top up now or wait for the
   reset of about 7 Jan.
4. **One button.** Switch on the YouTube Analytics API (`docs/asks.md`,
   item 1).

Later, and not blocking anything: whether a Short ends on the record and
the dove or on its payoff; series names; whether a corrected film is
uploaded again or corrected in a pinned comment; whether The Countersign
pilot is kept as a format test; and which of the two channel skills
governs (CLAUDE.md, Open 10).
