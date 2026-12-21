# The channel's settings

The audit of 21 Dec 2026. Two sources fed it. The first was what the channel itself
reports (`youtube.yml action=settings`, `tools/youtube-settings.mjs`). The second was five research lanes on
YouTube's own help pages, each re-checked by a skeptic. Of 86 settings, 53
held as the researcher had them, 31 were amended by the skeptic, 2 could not
be confirmed from any YouTube page, and the skeptics added 25 the researchers
missed. This page keeps only
what survived. Where YouTube's own page says a setting barely matters, the page
says so here too.

## What the channel reported (read 21 Dec 2026, 12:09 UTC)

- Every public upload matches the house values (category 28, en/en, Standard
  Licence, not for kids, embeddable): 39 of 39.
- Country CA, not made for kids, long uploads allowed, the About box is ours.
- Keywords are the personal channel's ("love life struggles wins loses
  learning ..."). Default language empty.
- YouTube reads the channel as Technology, Knowledge, Lifestyle. Lifestyle is the
  old content showing through. YouTube sets this itself, and new films will move it.
- 143 personal uploads from 2020 to 2022, all private. They are invisible to
  viewers, so leave them. Deleting them is permanent, and it is the owner's call.
- Two playlists, both private and both personal. No Aedificare playlist exists.
  The plan of 24 Sep (CLAUDE.md, Open 9) called for an Editions playlist, and
  nobody made it.

## The builder's, through the API, once the owner says go

`youtube.yml action=settings set=apply`. Run it with `dry=true` first. It prints the plan.

- Keywords: replaced with subjects the published editions cover (the list is
  in `tools/youtube-settings.mjs`). This is low weight. YouTube says only "You can add
  keywords related to your channel with this setting", and says tags play "a minimal
  role". Still worth doing, because the old words describe another channel, and a
  Partner Program reviewer reads the metadata.
- Default language: en.
- Playlists, all public. Editions holds every linked film, newest first. One more
  playlist per thread with two films or more: Navier-Stokes, Haven and Agents. Data
  waits for The Night Pin's film. All of them are built from `src/lib/editions.mjs`
  and `src/lib/films.json`, so they cannot drift from the site.

Do not point the repository variable `YT_PLAYLIST_ID` at Editions. The episode
uploader appends to whatever playlist it names, and that would break Editions'
newest-first order. (`tools/youtube-auth.mjs` said it was the Editions playlist's id until this
audit; corrected the same day.)

## The owner's, in Studio (the API cannot reach these)

Most important first.

1. **Done 21 Dec 2026 (the owner read it as Enabled).** Settings > Channel >
   Feature eligibility: Advanced features must read Enabled. YouTube's table puts description chapters, clickable description
   links, monetization and A/B testing in the Advanced column alone. Every film's
   chapters and its link to aedificare.art depend on this. If it is not enabled,
   verify by ID, video or channel history.
2. **YouTube settings (on a computer) > Privacy: keep all subscriptions private,
   and keep likes and saved playlists private.** Then, in Customization > Layout,
   remove the default sections "Subscriptions you've made public" and
   "Created playlists". On a renamed personal channel, those show the person's own
   subscriptions on the brand's home page.
3. **Customization > Profile > Links:** one link, titled `aedificare.art`, to
   https://aedificare.art. Remove any personal links. Contact email: the address
   on /about, or empty. Remove any personal one.
4. **Settings > Channel > Dubbing and languages > automatic dubbing:** off, or
   "Publish manually". It is on by default for eligible channels. A machine dub is
   a second voice and wording nobody checked against the sources.
5. **Settings > Channel > Advanced settings > Google Ads:** unlink any link
   carried over from the personal channel. YouTube links automatically when the
   two accounts' emails match.
6. **Upload defaults > Advanced:** untick automatic chapters, automatic Featured
   places and automatic concepts (if shown). Comments on, at Basic (hold
   potentially inappropriate). Licence Standard, category Science & Technology,
   English everywhere, no tags, no description template. **These defaults reach
   only uploads made in a browser, not the pipeline's API uploads**, so each new
   film needs the same three boxes unticked once in Content (bulk edit works).
7. **Community > Link text: hold** (approve readers' source links by hand).
   Blocked words: a short list aimed at scam patterns only.
8. **Google account (the channel's): 2-Step Verification on.** YouTube requires
   it for the Partner Program.
9. **Permissions: change nothing yet.** If the Brand Account moves to channel
   permissions, invited users "can't manage via YouTube APIs". The upload token
   then works only if the primary owner minted it, and nobody has confirmed who
   did. Settle that first.

## The owner's calls, with the trade-off

- **Channel trailer** (Customization > Layout, for people who have not
  subscribed). Options: The Supply Cabinet's film, a Short, or none until one is
  cut for the slot. YouTube shows it to each person once. The API can set it
  once chosen.
- **Third-party AI training** (Settings > Channel > Advanced). The default is off.
  Off matches the films' Standard Licence. "All companies" matches the site's
  open robots.txt and CC BY. Videos with fair-dealing footage are eligible only
  if every rights holder allows it.
- **Shorts remixing.** "Allow" is YouTube's default, and it fits "cite, use and
  repeat". It now includes AI "reimagine" remixes of the narrator and the charts.
- **The AI-use disclosure.** The house answers No, and it still holds on
  YouTube's current page. The page lists "Cloning one's own voice to create voice
  overs or dubs" as needing no disclosure, and requires disclosure only for a
  realistic real person, real event or realistic scene that never happened.
  YouTube's own post of 18 Mar 2024 did name "synthetically generating a person's
  voice to narrate a video" as needing disclosure. The current page dropped that
  example, so No is a reading, not a quoted rule. The page also warns that
  consistent non-disclosure risks a manual label or Partner Program suspension.
  Every description already says "Voice: synthetic". If the answer ever
  changes, `tools/upload-youtube.mjs` must change with it: it sends
  `containsSyntheticMedia: false` on every sync, so a Yes set in Studio would be
  silently undone.
- **End screens and cards:** none (no call to action), or one auto-selected
  video at the end over the dove.

## The Partner Program, as YouTube states it now

- Expanded tier (fan funding, Shopping), the nearer bar: 500 subscribers, 3
  public uploads in 90 days, and 3,000 public watch hours in 12 months (or 3M
  Shorts views in 90 days). Canada is eligible.
- Ads tier: 1,000 subscribers and 4,000 hours in 12 months (or 10M Shorts views
  in 90 days). **From 1 Feb 2027: 8,000 long-form hours in 365 days, or 20M
  Shorts views in 90 days.** Private and unlisted videos do not count.
- Reviewers look at the main theme, the most viewed and newest videos, metadata
  and the About section. The inauthentic-content policy targets mass-produced,
  templated uploads. An original script per edition, a distinct subject per
  film, and only the opening and closing shared is the shape it allows.
