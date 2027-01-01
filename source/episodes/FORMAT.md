# Episode scripts

An episode is one file here, `source/episodes/<slug>.md`, cut into a film by
`tools/episode.mjs` (CLAUDE.md, override 8). The narration is written in the
film voice (`source/film/voice.md`); the shots are tagged inline, exactly
where the cut falls. The words are the script and the tags are the edit.

```
node tools/episode.mjs check  source/episodes/<slug>.md [--online]   facts, sources, tags
node tools/episode.mjs pages  source/episodes/<slug>.md              the page shots not captured yet
node tools/episode.mjs sheet  source/episodes/<slug>.md              the footage shopping list
node tools/episode.mjs all    source/episodes/<slug>.md              narrate if the words changed, then render
```

## The process, every episode

1. **Story.** One tech-and-money story with one number in it.
2. **Research.** Primary sources first: filings, releases, transcripts, the
   committee's own hearing video. Every figure and quote gets a source line.
3. **Script.** Written here, in the voice, with shot tags.
4. **Check.** `check --online` passes: every sentence with a number cites a
   source, and the source is opened, PDFs too, and carries both the quote's
   words and the number (see Sources). A `[[page: ...]]` tag is shot first,
   `node tools/capture.mjs source/episodes/<slug>.md`, into
   `brand/youtube/ep-<slug>/pages/`; `check` names one not shot yet. The
   `episode` workflow shoots what is not filed on the Release
   `pages-ep-<slug>` and files it there.
5. **Sheet.** `sheet` lists every clip, footage shot and gag the script asks
   for, with the file name each one needs. The owner finds them and attaches
   them to the GitHub Release `footage-<slug>`.
6. **Render.** The `episode` workflow pulls the footage, narrates, renders,
   and files the film under the Release `film-ep-<slug>`. A shot still
   missing renders as a slate naming what it needs, so an early render is
   the animatic.
7. **Upload.** From the release, with `sheet.txt`; or `upload-youtube.mjs`.
   The Short (`render --short`, the chapters named in `short:`, tall, with
   the end card) goes up the same day with `sheet-short.txt`; Shorts are a
   separate feed, not a trailer.

## Front matter

```
---
title: The $18,214 Radio          # the YouTube title: under 100 characters, the number in it
slug: markup-radio                # the work directory and the release names
date: 2026-09-27                  # the day it is issued; also seeds the computed music
read: 2026-09-26                  # the day its sources were last opened; see Sources
ours: 499 (131,965.6 less 131,466.2) | 10.1 (16.4 less 6.3)   # our own arithmetic, and how it was made
speed: 1.05                       # the old Kokoro voice's pace; the channel's voice does not read it
pace: 0.3 1.1                     # optional: the pause a sentence keeps, in seconds, and the tempo; see The pace
sfx: on                           # optional: the channel's six sounds on the cuts; see The sounds
hook: optional first line of the description (defaults to the first paragraph)
thumb: $18,214 / FOR ONE RADIO    # the thumbnail's two lines, split on /
thumbframe: airmen-helmet-at-2.5  # which footage file, and how far in, the thumbnail is cut from
short: Cold open, The tote bag     # the chapters the Short is cut from (default: the first); under three minutes
title2: …                          # optional: up to three titles and three thumbnails for YouTube's
title3: …                          # Test & Compare; thumb2/thumbframe2 and thumb3/thumbframe3 render
thumb2: … / …                      # thumb-b.png and thumb-c.png (a variant without its own frame uses
thumbframe2: …                     # the first one's); sheet.txt lists every variant
edition: the-countersign           # optional: a film written FROM that edition; see below
---
```

## The pace

The channel's voice reads at about 120 words a minute as it comes, and a quarter of that is silence: the pauses the
model leaves at commas and full stops, and the gaps between paragraphs. ElevenLabs' guide says Eleven v4 does not
apply its speed setting (it does not name v4 Turbo, which the voice runs on, and a trial costs credits), so the pace
is made after the voice has spoken, at no credit, where it works whatever the model does (`tools/pace.py`).
`pace: 0.3 1.1` caps the pause after a sentence at 0.3 s (a paragraph's end keeps half as much again, a comma six
tenths, a pause inside a phrase half) and raises the tempo by a tenth with the pitch kept. Only the middle of a
silence is ever cut, at least 38 dB under the voice's own level, and each run prints how loud the loudest 20 ms it
cut was. Every word's time moves with the sound, so cuts, charts and pops still land on their words. The voice as
spoken is kept beside the paced one (`narration-raw.*`), so changing `pace:` paces afresh from the voice and speaks
nothing again; taking the line out puts the voice back as spoken. The pause is 0.1 to 1 s and the tempo 1 to 1.2,
the fastest ElevenLabs itself offers; `check` fails anything else. Measured on The Countersign's narration (30 Dec
2026): 116 words a minute as spoken, 137 at `0.3 1`, 151 at `0.3 1.1`, 163 at `0.2 1.15`.

## The sounds

`sfx: on` puts the channel's own six sounds on a film's cuts (`tools/sfx.py`). They are computed, as the bed is, from
a fixed seed, so they are the same in every film and carry no licence: a **whoosh** rising into a title or a gag, a
**thud** under a figure or a statement card, a **slam** under the one card set on Flash, a **tick** on a quote, a
page, a chart, a map or a snap, a **blip** where a chart's point lands on the word that says it, a **pop** on a pop. Footage
cuts get none. Two within a fifth of a second are one moment and the heavier sound has it. Each is under half a
second, nothing above about 5 kHz, peaking between -19 and -11 dBFS under a voice levelled to -16 LUFS; the low hits
carry a third of their energy above 150 Hz so a phone still plays them. They are off unless the script says so, and
a re-cut of an edition film never has them: its sound is the clean render's, copied.

## An edition film

`edition: <slug>` names the edition a script is written from, in the film
voice (`source/film/voice.md`). It names a published edition: a draft is
refused, because a film waits for its edition's check (CLAUDE.md, Decisions
log). Wording is free; facts are not (CLAUDE.md,
override 7): `check` reads the built page (`dist/<slug>/index.html`, its
text as a reader reads it, the SVG left out, spelled numbers read as
numbers) and fails on any number it does not carry, spoken or on a computed
surface (a figure, a card, an overlay, a chart's display text and its
timeline's dates, a quote card's words and source line, the title, and the
thumbnail's lines, `thumb:` to `thumb3:`), naming
the line. So the site is built first (`npm run build`). A number at a scale
is found either way: "600 thousand dollars" is on a page that prints
$600,000, and `$50K` on one that prints $50,000. The same reading holds the
kit's twelve words on a card (its label counted with it), on the thumbnail
and on each label of a chart. Sources still work as above. The Countersign's
pilot lists the edition's own sections, one entry a section, its URL the
section's anchor on the page and its title naming the primaries that
section cites, and beside them the outside primaries its quote cards need,
each checked online against its URL as any quote is.

The film then ends as an edition film ends: the record line (title, date,
the section count from `src/lib/editions.mjs`, the source count from the
page's own list, the licence) read aloud over the record on Flash, then the
dove in silence, in place of the end card; the Short ends the same way. The
record is one more narrated block, so it costs voice like any paragraph.
The description opens with the edition's link, as the edition films' do, so
a `hook:` should not carry it (`check` warns when one does).

## Sources

```
# Sources

- s1 | Publisher | Title of the document | 2024-02-08 | https://…
- s2 | …
```

In the narration, `[s1]` after a sentence cites it; `[s1, s2]` cites both.
Markers are never read aloud. `check` fails any sentence carrying a digit
without one, any marker naming no source, any source never cited. Numbers
assembled from two sources or two dates say so in the sentence.

`check --online` opens every source once (`tools/lib/sources.mjs`; a PDF
through `pdftotext`) and holds the script to it: a quote's words, and every
number a sentence, a figure, an overlay or a chart puts beside the mark, are
on one of the sources marked there, or the check fails and names the line. A
number is matched at the precision the script gives it, so 6.3 billion is
found in $6,267,819,123, 337 dollars and 83 cents in $337.83, and 996.9
million in a table printed in thousands. A number that is ours, a sum or a
subtraction, goes in `ours:` with how it was made. A spelled number that is
missing is a warning. A source that refuses, or answers with something other
than the document its line names, is a warning too, never "not found": it
proves nothing either way, and a person confirms it. What no machine sees is
a true number put to the wrong use, so a second reader still goes through the
script against its sources before a credit is spent.

`read:` is the day the sources were last opened, all of them. Past 21 days
the check warns, and a run that uploads fails; a timeline date later than
`read:` that has since come fails at any age, because the script tells as
still to come something that has happened. Move the date only after reading.

## Chapters

`## Heading` starts a YouTube chapter. Headings are not read aloud.

## Shot tags

A tag cuts at the next word spoken and holds until the next cut. Two cut
tags on the same word is an error (the first would never be seen). A cut
tag on a line of its own is a beat of its own: it holds in silence for
`hold: 2.7` seconds (the default, three of the kit's beats) and the
narration resumes after it, which is how a title drops.

| Tag | What it puts on screen | Who makes it |
|---|---|---|
| `[[footage#id: what it shows \| find: where to look]]` | real footage, silent, graded to the channel look | owner |
| `[[gag#id: what it shows \| find: …]]` | a comedy beat, silent, ungraded so it pops | owner |
| `[[clip#id: who says what \| say: "the exact words" \| find: … \| 6s]]` on its own line | a person saying it, **with their sound**; the narration waits | owner |
| `[[quote: s3 \| "exact words" \| NAME, ROLE, DATE \| hl: the words to highlight]]` | the quote typeset, the highlighter sweeping the key words | computed |
| `[[map: Hsinchu 24.8,121.0 > Phoenix 33.4,-112.1 \| label]]` | the world in Bottle, the route drawn in Acid | computed |
| `[[map: states PA, NJ, ... \| ALL OR PART OF 13 STATES AND DC]]` | those US states lit one after another in Malachite, by postal code; say "all or part of" when the region takes only part of one | computed |
| `[[chart: bars \| Takeaway title \| src: s1, s2 \| unit: % \| Label=5.10 \| Label=9.75*]]` | a chart that builds up, the starred row last and in Acid, the source on screen | computed |
| `[[fig: $18,214 \| PER RADIO]]` | a figure card | computed |
| `[[card: SAME PHYSICS.]]` | a statement card; `\| ground: flash` sets it on Flash, once in a script, for the line the film turns on | computed |
| `[[title: The $18,214 Radio]]` | the title card with the mark | computed |
| `[[over: $5.1M \| USAF · FEB 2024]]` | type over the current shot, no cut, until the voice has said it: the end of the sentence that says its last number (or the sentence it lands in), at least 3.6 s, never past the next tag | computed |
| `[[pop: THREE WORDS]]` | one to three words, no exclamation mark, landing on the word in 120 ms over the current shot, no cut; Flash over a shot that spends Acid (a figure, a chart, a page, a highlighted quote, a slate) or under an `over`, Acid over one that spends none; leaves once its words are said and read (0.9 s at least, `hold: 2` overrides), never past the next tag; two on one word fail `check`, and one left under half a second before the next tag stops the render | computed |
| `[[logo: bitcoin \| Bitcoin]]` | a brand's mark where a pop sets words: the slug is the mark's in Simple Icons (simpleicons.org, one pinned release, fetched and kept as the maps are), the second field the words it lands on (the slug unless given); Flash always, in the pop's Void field and at its place, landing in 120 ms; it leaves as a pop does and obeys a pop's rules; a slug the pinned release does not carry fails `check --online` and stops a render by name | computed |
| `[[page: s3 \| hl: the quoted words \| by: Author]]` | the cited source as served, cropped to the words' block, the words swept in Acid on the word that says them, a label naming the author, publisher and date (a PDF's page too); a PDF is shot by its words, the first page that carries every `hl:`; shot first by `node tools/capture.mjs source/episodes/<slug>.md` (every page tag, or `--page "<tag>"`), into `brand/youtube/ep-<slug>/pages/`; a capture refused (YouTube and streaming never fetched, a wall, a robots.txt) or a frame that cannot show the words whole makes the shot its quote card; `hl:` may repeat; `check` names a page tag with no capture yet | computed |

## Charts

Screen time carries the argument: when a number has a context (a history,
a comparison, a flow of money), it goes on a chart, not a card. The forms,
by the job the data does (`tools/lib/chart.mjs`):

| Form | Job | Data parts |
|---|---|---|
| `bars` | compare a few magnitudes | `Label=9.75` |
| `range` | low to high per row: the rates of an issue, a band | `Jun 2021=2.125..5.25` |
| `stack` | the parts of one whole | `Due 2034=438.75` |
| `timeline` | dated events; keyed to the minute, a day's events by the clock | `2026-10-01=Last $10B`, `2024-10-10 22:11=The joke` |
| `flow` | money or control between parties | `SoftBank > OpenAI=$30B` |
| `line` | one series over time, `ref: 5.10 TREASURY` for a reference line | `2026-04=8.5` |

Rules the checker holds: every chart cites its sources (`src:`), which
appear on screen; one row is the story (`*`), so one mark is Acid and the
rest Malachite; seven rows at most. Rules it cannot: the title is the
takeaway ("Every sale has cost more than the last"), not the axis name;
`sub:` says what is measured; `note:` says what the chart cannot (yen and
dollar rates are not directly comparable); a value keeps the precision its
source prints (5.10, not 5.1); `Label=400 (400+)` shows display text.
A chart builds context first and lands its starred row on the word that
says its value: the renderer finds that word in the narration's own
timestamps (digits only, so "9.75%," and "114 dollars and 50 cents" both
match) and times the build to finish on it, because narration in sync
with the picture is the largest comprehension effect in the research
(source/channel/brief-2026-09-26.md). `check` warns when no word spoken
while the chart is on screen (from its tag to the next cut) says the
starred value; that chart falls back to building inside its shot, which
shows the point before the voice says it. `render` warns the same, past
five rows (three in a Short), and names every computed shot that stands
still past 14.4 s (four bars of four beats), counted from when its build
or highlighter finishes: a static screen gets another cut, a chart
building in step with the voice is not static.

The other rows land on their own words too: a row whose label (a flow's
or timeline's text, a bar's label) is said while the chart is up draws
on that word, and `@ phrase` after a value names the word instead
(`Ayrey > X=SIGNS @ approval`, `Andreessen > Ayrey=CHECKED FIRST @ check*`;
the phrase runs to the end of the part and holds no bracket, so an `@`
inside display text, `9.75 (sold @ par)`, is not one). A label is "said"
when its first word that carries meaning is, and then at least half of
them in order, each within four words of the last ("HOLDS" on "hold",
"SIGNS EVERY POST" on "signs: every post"; "MIN" never on "minutes"; "Deal
signed" not on "signed a deal"), so two rows sharing a first word do not
land together. A row nobody says keeps the chart's own clock; a timeline's
row waits for its axis to reach its mark. `check` warns of an `@ phrase`
no word on screen says. A starred row with no number in it lands on its
words the same way (`SIGN-OFF*` on "sign-off").

A chart that comes back after a cutaway is a second tag, and each
appearance stars the number said while it is up: first July's two
prices with `$554.72*`, then after the figure the same two rows and the
backstop's `$555.00*`. Rows the previous chart of the same form already
showed (bars and range, same label, same value) are held: drawn from the
first frame, so only the new row builds and it lands on its word. A flow
that comes back keeps its places: a party keeps the angle the script's
earlier flows gave it, and a new party takes the widest gap, among every
party placed so far, beside one it has an edge with, so a loop that
returns with a stranger reads as the same picture with one new box. A
flow sharing no party with the earlier ones is a new diagram: it lays out
fresh and the places start again from it. Where two boxes would meet at
their places (the Short's frame is narrow), that flow is laid out evenly
instead and `check` and `render` say so, naming the frame and the pair;
rename, reorder or split it. An edge's label wider than its edge breaks
onto two lines.

A timeline keyed to the minute (`2024-10-10 22:11=The joke`) places a
day's events by the clock, labelled as times, the first with its day;
across days a timed row keeps its day and adds the time. Two rows dated
to the same day without times sit 90 px apart, because nothing says
which came first. A row's text wider than its room, measured in the
face's own advances, breaks onto two lines before it shrinks, so the
point keeps its size.

`#id` names the file the owner supplies (`footage/<id>.mp4`); without one,
the id is the first five words of the description. `raw` on a footage tag
(`| raw: yes`) skips the grade. `focus` says how far across the picture its
subject stands, in percent (`| focus: 47`): the Short's tall frame then
holds on it and drifts, where without one it sweeps a wide picture from
edge to edge, right for a skyline and wrong for a rocket. The film ignores
it unless the shot snaps. The render names each wide shot in a Short that
has none.

**A headline is shot from the headline.** A page shot lights the first place
its words stand on the page, and a news site often repeats its headline in
a small "Reading" bar or a list of links before the real one. `| in: h1`
keeps the search inside the page's own headline: `[[page: s2 | in: h1 | hl:
Marc Andreessen Sends $50K]]`. In an episode's film a page is shown large
(body type to 56 px, a headline to twice its capture's size), so a headline
fills the frame; where it still cannot, set it as a `quote` card, as the
Truth Terminal episode opens.

**Gags the render can fetch.** Early cinema and US government film are in
the public domain in the United States, and the Internet Archive serves
both: the robot of Metropolis (1927), Keaton's falling house (1928),
Chaplin's empty pocket (1917), a newsreel's rocket. List each in
`<slug>.fetch.json` as `<id>-at-<in>-to-<out>.mp4`, its stretch chosen by
eye on a contact sheet, and the render fetches the film for its seconds. A
gag is one to three seconds, never on a real person's name, and its words
must fit the stretch: `check` names one that does not. The Truth Terminal
episode's manifest is the model (`countersign-pilot.fetch.json`).

**A snap cuts closer on a word.** `| snap: billion` on a footage or gag tag
punches in on the frame the voice says "billion": the same footage, in
time, 1.3 times closer, held on its focus. It is a cut and never a glide,
because in the kit nothing eases. `| snap: rockets ; billion` cuts closer
twice; `| zoom: 1.4` sets how much closer each time (1.1 to 2); `| focus:
41 60` says where, across and then down, in percent (the middle without
it). A phrase is matched as a chart's is, by one of its own words or its
number, said while the shot is on screen; `check` warns of one nobody says,
and the render of one under a quarter second from a cut, which would be a
flash. A shot that snaps plays as one stretch of its file and is not spread
into pieces, so name its out-point if the file runs on. With `sfx: on` a
snap carries a tick.

**Type fills the frame.** A figure or a card is set as large as its words
allow, so the fewer the better: `$2.08B` reads across a room, `$2,082,500,000`
does not. A label under a figure is one line of plain facts, at most twelve
words with the figure. Two typed shots in a row take the two dark grounds in
turn by themselves. Write dates in tags as ISO or as "4 Sep 2026"; the
screen always shows the second. Chart labels of twenty characters or fewer
keep the large layouts, in the film and the Short; a diagram of three parties
reads better than one of four.

## What the owner supplies, and the rules for it

- **Public domain first**: US federal government video (White House, the
  committees' own hearing streams, the House and Senate floor, DVIDS, NASA),
  the Library of Congress, Prelinger and Internet Archive films, pre-1931
  films, Wikimedia Commons files marked public domain.
- **Anything else is fair use and a claim risk**: a news broadcast, a film,
  a meme. Keep it to the seconds the point needs (a gag is one to three
  seconds), put commentary on either side of it, and log it in
  `footage/credits.txt`. A Content ID claim usually moves that video's ad
  money; it rarely strikes.
- **Never** a clip that makes a real person appear to say or do something
  they did not. The narrator is synthetic and never imitates a real voice.
- **The files themselves.** Names are matched case-blind, with spaces and
  underscores read as hyphens. A clip is cut by its length; a file whose
  header states none (a stream dump, a cut-off download) has its frames
  counted instead, and a clip with no length by any route, or whose `-at-`
  number is past its end, is refused by name before a frame renders; the
  same in-point on footage is a warning and the file plays from its start.
  A long footage shot is cut into pieces from later moments of the file,
  as far as its end; on a whole archive reel that is wherever the reel
  ends, so name the stretch you watched with an out-point as well,
  `first-light-at-496.9-to-504.7.mp4`: it then plays as one piece, its own
  cuts in place, and the render stops before a frame if the shot outgrows
  it, because what follows was never looked at. A file shorter
  than its shot repeats, and the sheet says so once it knows the shot's
  length. Shoot your own footage landscape for the wide film: a portrait
  picture there is pillarboxed on Void, not cropped. A clip's sound is
  levelled to the voice on its own, so a quiet recording is not lost under
  the bed.

## Credits

`footage/credits.txt`, one line per file: `id: source, licence`, attached
to the same Release as the files. The description carries them under
"Footage:", each source once and without the ids, and the render names every file in use that has no line.
YouTube's limits are checked before anything renders or uploads: a title
runs 100 characters at most, a description 5,000 bytes, and neither may
hold `<` or `>`. Chapters are listed only when YouTube would show them
(three or more, none under ten seconds); otherwise the render says why
the list is left out.
