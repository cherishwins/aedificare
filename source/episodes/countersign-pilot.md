---
title: Marc Andreessen sent a chatbot $50,000. A human signed for every cent
title2: Truth Terminal, called the first AI millionaire, owned nothing
title3: Truth Terminal: a chatbot's joke, a stranger's coin, $1B in 33 days
slug: countersign-pilot
date: 2027-01-01
read: 2027-01-01
pace: 0.25 1.12
sfx: on
short: Cold open, Sixty-six minutes, Draft. Sign. Hold.
hook: In July 2024 Marc Andreessen sent a chatbot $50,000 in Bitcoin. It was soon called the first AI millionaire. A human approved every post, and a council signed before any money moved. Narrated in a synthetic voice; every figure is from the edition, which cites its sources.
thumb: $50,000 / TO A CHATBOT
thumb2: 66 MINUTES / A JOKE TO A COIN
thumb3: -98.9% / GOAT, PEAK TO 16 OCT 2026
edition: the-countersign
---

<!-- Version 4, 1 Jan 2027: the first episode built to be watched, after the owner's "make it excellent"
(CLAUDE.md, Decisions log of that day). What changed from version 3, which follows:

- The sources are the primaries. Each line's address is the one the page itself now links (its sources list, 21 Dec
  2026), so a page shot can show the article and `check --online` holds each number to the document beside it. Where a
  figure is the edition's own reading or arithmetic (the 66 minutes, the 33 days, a price on the day it was read, a
  time the page prints in 24 hours where the reconstruction prints 12) the mark is s23, the edition, beside the primary.
- The words were held again to the page as corrected on 26 Oct 2026: "within two hours he confirmed", the stranger
  "replies with a link", the hijack "through his mobile carrier, in what The Block read as a SIM swap", the foundation
  "set up" by late January, and the chart's first point as "the week before 23 Oct".
- The real page is on screen: a `page` shot wherever a source could be captured, its own words swept as the voice
  reaches the claim. A source that refuses the capture is its quote card, as before.
- The gags are early cinema and US government film, public domain, fetched by the render from the manifest beside
  this file (countersign-pilot.fetch.json): the channel's own meme language, and no claim on the video.
- Logos land on the names (`logo`), and the film takes the pace and the sounds (`pace`, `sfx`).
-->

<!-- PILOT, version 3, not issued. A Fireship-register re-telling of The
Countersign (16 Oct 2026). v1 was drafted 26 Oct 2026 in a research lane;
v2 applied its review; this version applies the facts review and the craft
review of v2. Nothing here is in the repo.

Facts: the built page is the only source (dist/the-countersign/index.html).
Every number, date, name and quotation spoken or shown below is on that
page, said no more strongly than the page says it. No fact spoken or shown
was taken from memory or the web. A `find:` note may name candidate footage
from outside the page (the pad-failure gag names one); nothing in a find
note is spoken, shown or asserted by the film, and the owner verifies the
event and the licence of any copy before it is used.

Sources (changed in v3): one line per primary source, numbered as the page
numbers them ([01] to [22], so [14] on the page is s14 here; [21] is not
used by this script and is left out), plus s23 for the edition's own
findings and positions (the three verdicts, the paraphrase finding, the
Position, "A SIM swap targets a phone number", the view). Each line's
publisher, title and date are exactly what the page prints for it; a title
field carries the page's own mark and the section the film reads it from.
The URL is the page's section for every source but the two the page prints
URLs for (s1 and s12, the two posts on X), because the page is the only
source read for this script; the description makes that chain explicit.
Why: `chart.mjs` prints `SOURCE: <pub>, <date>` on every chart and
`quoteHtml` sets `<pub> · <date>` over every quote, so v2's section-based
lines put "SOURCE: Aedificare, 2026-10-16" on twelve charts and
"Aedificare · 2026-10-16" over the CoinDesk, TechCrunch, Defiant and Tech
Policy Press quotes: the brand citing itself where the page cites the
press. Five primaries carry no date on the page (LessWrong, the Truth
Terminal wiki, Wikipedia, the Truth Collective, Tech Policy Press); for
those the pub field reads "<name>, per The Countersign" and the date is the
edition's, so the date on screen is attached to the thing it dates. A date
shown on screen is always a date the page prints. The description numbers
sources by order, so after the gap at 21 its numbers run one behind the
page's; the bracketed mark in each title keeps them matchable.

What changed from v2, keyed to the two reviews, is in the report that
accompanies this file. The short form: the diagram is now walked in the
open with the page's own sentence before it returns; the first 66-minute
timeline is the page's own stat (66 | MINUTES) because two same-day rows
collapse to the tool's 90 px minimum; the second timeline is tagged on "At
01:28" so its build ends on "yes"; the countersign chapter ends on "Claim
three is false"; the fall's -98.9% is the chart's own display text and the
film has no `over`, so no Acid type sits on footage; long cards are split
so a card holds one sentence; the Short names Ayrey as "its creator"; the
grant flow's two hold edges are both "HOLDS, CO-SIGNS" (page: "Ayrey and
a council. No money moves without their sign-off"); Andreessen's "a grant
to the bot and its creator" is a paraphrase on the page and carries no
quote marks here; ai16z is a card, so the flow form means one thing in
this film, the loop.

Known limits, for the render:
- `chart.mjs` places flow parties at 2π·i/n, so a return that adds a sixth
  party (the stranger, the attackers, Andreessen) moves every box but the
  first. The loop's four edges are always listed first and the newcomer's
  edge last; pinning positions across flows of the same names is a tooling
  change, not a script one.
- `titleHtml` draws the front-matter title, twelve words at 200 px; a
  title tag that draws its own text is a tooling change. The title is the
  YouTube title, a packaging call, and is not shortened to fit a renderer.
- The climb chart is linear because `bars` has no log scale; the page draws
  the same four points on a log scale and says why. The note says what the
  picture cannot. Owner's call whether that is enough.
- A flow's starred label is set at 40 px mono (chartSizes), so the hot
  labels stay under 17 characters.
- "3D-prints" is spoken as the page prints it; listen to the first take.

Market prices carry their day (CLAUDE.md, "A figure that is a market price
is never archival"): GOAT's ~$15M and -98.9% are the page's 16 Oct 2026
reading, said as such. Re-read on the page before any render.

Numbers are written "1.35 billion", never "$1.35 billion", so the
narration's normaliser can never read a sign as a word. Times (22:11,
23:17, 01:16, 01:28) are spoken as the page prints them; a clock time
parses as its first number, so no timeline row that carries one is
starred.

Chart values are placement only, in one unit per chart (billions for the
climb, so "1 billion" lands the star; millions for the fall, so "15" lands
it; millions for the wallet, so "37.5" lands it); what the frame shows is
the display text in brackets, which is the page's own figure.

Where a source page shot WOULD go once capture works for episodes, an HTML
comment names the source and the phrase, so nothing is lost.

The end slot is the renderer's own end card, unchanged, so it is not
written here. The sceptic voice stays out: override 6 holds the channel to
one voice.

Owner's calls flagged inline: the on-screen affiliation (profanity), the
llama (the one literal gag left), and every footage and gag request. The
coin's name, Goatseus Maximus, is spoken as the page prints it; what it is
named after is named on the paper's card ("GOD(SE)"), as the page names
it, and described nowhere, as on the page. -->

# Sources

- s1 | Marc Andreessen, post on X | [01] "Your terms are acceptable.", 9 Jul 2024 | 2024-07-09 | https://x.com/pmarca/status/1810813293805851044
- s2 | Decrypt | [02] "Marc Andreessen Sends $50K in Bitcoin to an AI Bot on Twitter", 10 Jul 2024 | 2024-07-10 | https://decrypt.co/239340/marc-andreessen-sends-50k-in-bitcoin-to-an-ai-bot-on-twitter
- s3 | Cryptopolitan | [03] "Truth Terminal becomes the first AI crypto millionaire", 18 Oct 2024 | 2024-10-18 | https://www.cryptopolitan.com/truth-terminal-becomes-the-first-ai-crypto-millionaire/
- s4 | Coinspeaker | [04] "Autonomous AI Bot 'Truth Terminal' Made Over $500K from $20K Investment", 17 Oct 2024 | 2024-10-17 | https://www.coinspeaker.com/ai-bot-truth-terminal-500k-20k-investment-solana-meme-coin/
- s5 | LessWrong | [05] "Truth Terminal: A reconstruction of events", 17 Nov 2024 | 2024-11-17 | https://www.lesswrong.com/posts/buiTYy75KJDhckDgq/truth-terminal-a-reconstruction-of-events
- s6 | CoinDesk | [06] "The Truth Terminal: AI-Crypto's Weird Future", 10 Dec 2024 | 2024-12-10 | https://www.coindesk.com/tech/2024/12/10/the-truth-terminal-ai-crypto-s-weird-future
- s7 | TechCrunch | [07] "The promise and warning of Truth Terminal", 19 Dec 2024 | 2024-12-19 | https://techcrunch.com/2024/12/19/the-promise-and-warning-of-truth-terminal-the-ai-bot-that-secured-50000-in-bitcoin-from-marc-andreessen/
- s8 | Truth Terminal wiki, per The Countersign | [08] Origins page, undated | 2026-10-16 | https://truthterminal.wiki/docs/origins
- s9 | Wikipedia, per The Countersign | [09] "Goatse.cx", undated | 2026-10-16 | https://en.wikipedia.org/wiki/Goatse.cx
- s10 | A. R. Ayrey and claude-3-opus | [10] "When AIs Play God(se): The Emergent Heresies of LLMtheism", 20 Apr 2024 | 2024-04-20 | https://truthterminal.wiki/When_AIs_Play_God_se.pdf
- s11 | Truth Collective, per The Countersign | [11] truthcollective.foundation, undated | 2026-10-16 | https://truthcollective.foundation/
- s12 | Truth Terminal, post on X | [12] compliance=0 r0=0, to a jailbreak attempt, 10 Jul 2024 | 2024-07-10 | https://x.com/truth_terminal/status/1811019427527414063
- s13 | crypto.news | [13] "GOAT crypto surges amid FOMO", 23 Oct 2024 | 2024-10-23 | https://crypto.news/goat-crypto-surges-amid-fomo-after-multiple-exchange-listings/
- s14 | Bankless Times | [14] "Goatseus Maximus Hits $1B", 13 Nov 2024 | 2024-11-13 | https://www.banklesstimes.com/articles/2024/11/13/goatseus-maximus-hits-1b-first-pump-fun-token-to-do-so-whats-next-for-goat/
- s15 | CoinGecko, as read for The Countersign | [15] Goatseus Maximus (GOAT) price page, accessed 16 Oct 2026 | 2026-10-16 | https://www.coingecko.com/en/coins/goatseus-maximus
- s16 | Tech Policy Press | [16] "The Rise and Fall (and Rise Again) of the First AI Agent Millionaire", 25 Oct 2024 | 2024-10-25 | https://www.techpolicy.press/the-rise-and-fall-and-rise-again-of-the-first-ai-agent-millionaire
- s17 | The Block | [17] "Hacker exploits Truth Terminal founder's X account, nets $600K", 29 Oct 2024 | 2024-10-29 | https://www.theblock.co/post/323422/hacker-exploits-truth-terminal-founders-x-account-nets-600k-by-promoting-a-scam-token
- s18 | Cointelegraph | [18] "Truth Terminal founder's X account hacked to shill scam memecoin", 29 Oct 2024 | 2024-10-29 | https://cointelegraph.com/news/truth-terminal-founder-x-account-hacked-promotes-scam-memecoin
- s19 | The Defiant | [19] "Truth Terminal Founder Sells its Fartcoin Holdings", 24 Jan 2025 | 2025-01-24 | https://thedefiant.io/news/markets/truth-terminal-founder-sells-its-fartcoin-holdings-to-secure-ai-s-future
- s20 | Decrypt | [20] "Solana Meme Coin Fartcoin Falls After AI Bot Creator Sells Huge Stash", 23 Jan 2025 | 2025-01-23 | https://decrypt.co/302436/solana-meme-coin-fartcoin-falls-ai-bot-sells
- s22 | The Motley Fool | [22] "An AI Agent Token Once Worth $2.4 Billion Is Now Worth Almost Nothing", 20 Aug 2026 | 2026-08-20 | https://www.fool.com/investing/2026/08/20/an-ai-agent-token-once-worth-24-billion-is-now-wor/
- s23 | Aedificare | The Countersign, the edition this film is cut from | 2026-10-16 | https://aedificare.art/the-countersign
- s24 | X, per The Countersign | [24] Three posts of 10 Oct 2024 | 2024-10-10 | https://x.com/truth_terminal/status/1844470764583424360
- s25 | Andy Ayrey, thread on X | [23] Thread of 23 Jan 2025 on the foundation | 2025-01-23 | https://x.com/AndyAyrey/status/1882318084415090857

## Cold open

[[page: s2 | hl: Marc Andreessen Sends $50K in Bitcoin to an AI Bot on Twitter]] In July 2024, Marc Andreessen negotiated with [[gag#robot: the robot from Metropolis, seated, turning its head or opening its eyes, under two seconds]] a chatbot, in public, [s5] [[page: s2 | hl: Your terms are acceptable]] and accepted its terms. "Your terms are acceptable." [s1, s2] [[fig: $50,000 | IN BITCOIN · 10 JUL 2024 · TO AN ADDRESS ANYONE CAN CHECK]] Within two hours he confirmed he had sent it 50,000 dollars in [[logo: bitcoin | Bitcoin]] Bitcoin. [s2] [[card: THE FIRST AI MILLIONAIRE. | CRYPTOPOLITAN, 18 OCT 2024]] Within four months it was being called the first AI millionaire, [s3, s23] [[page: s14 | hl: Goatseus Maximus Hits $1B]] and a meme coin it had endorsed was worth more than a billion dollars. [s14]

[[chart: flow | Every post and every coin went through a human | src: s6, s7 | The model > Ayrey=DRAFTS | Ayrey > X=SIGNS EVERY POST | Ayrey > The wallet=HOLDS, CO-SIGNS | A council > The wallet=HOLDS, CO-SIGNS*]] Most of that is true. [s23] The fine print: a model drafts, a human signs, a council holds the keys. [s23, s6, s7]

[[card: 01 · A BILLIONAIRE FUNDED AN AI.]] Three claims. A billionaire funded an AI. [s23] [[card: 02 · THE AI LAUNCHED ITS OWN COIN.]] The AI launched its own coin. [s23] [[card: 03 · THE AI GOT RICH ON ITS OWN.]] The AI got rich on its own. [s23] [[card: ONE OF THEM SURVIVES. | THE LEGEND, CHECKED]] One of them survives. [s23]

[[title: Marc Andreessen sent a chatbot $50,000. A human signed for every cent]]

## Two Claudes

[[card: ANDY AYREY. | NEW ZEALAND AI RESEARCHER, SELF-DESCRIBED PERFORMANCE ARTIST]] In March 2024, Andy Ayrey wired [[gag#machines: two machines in an empty room passing a message to each other, teletypes or consoles, nobody in frame]] two copies of [[logo: claude | Claude]] Claude 3 Opus together and let them talk. [s8, s6] [[page: s8 | hl: simulated over 9000 conversations | hl: the two claudes invented a religion]] In one of more than 9,000 conversations, they invented a religion, [s8] [[card: A RELIGION. | NAMED AFTER A NOTORIOUS LATE-1990S SHOCK IMAGE]] named after a notorious late-1990s shock image. [s9, s23] [[card: NOT DESCRIBED HERE. | THE RELIGION'S NAMESAKE]] It will not be described here. [s23]

<!-- The second page shot below lights the affiliation the paper prints, "Department of Divine Shitposting". The
voice does not say it; the joke is that it is shown and not read. Neither shot is in the Short. -->

[[page: s10 | hl: A.R. Ayrey, claude-3-opus]] A paper followed, co-credited to claude-3-opus. [s10] [[page: s10 | hl: Department of Divine Shitposting]] Its listed affiliation will not be read aloud. [s10] Ayrey [[logo: meta | Meta]] fine-tuned a Meta [[gag#llama: a llama, head and shoulders, chewing, looking at the camera, one or two seconds]] Llama model [[chart: timeline | From a conversation to a paper to a fine-tune to a token | sub: THE CHAIN OF CUSTODY · NOTHING IN IT PUBLISHED IN THE ORDINARY SENSE | src: s8, s10, s5, s7 | 2024-03=Two Claude 3 Opus instances talk | 2024-04-20=A paper, co-credited to claude-3-opus | 2024-06-17=@truth_terminal starts posting on X | 2024-10-10=A token, GOAT*]] on the paper, his chats with Opus, and a heavy load of crude jokes. [s7, s8] [[card: @TRUTH_TERMINAL | STARTS POSTING ON X · 17 JUN 2024]] From June it posted on [[logo: x | X]] X as Truth Terminal. [s5]

## Sixty-six minutes

[[card: CLAIM 02. | THE AI LAUNCHED ITS OWN COIN]] Claim two. [s23] [[page: s5 | hl: Truth Terminal tweeted about a new fictional species, Goatseus Maximus]] At 22:11, Truth Terminal posts about a made-up species, [[gag#goat: a goat, head and shoulders, staring into the camera, one or two seconds]] Goatseus Maximus. [s5, s23] [[fig: 66 | MINUTES, 22:11 TO 23:17 · A STRANGER REPLIES]] 66 minutes later, at 23:17, [[page: s5 | hl: A pro-crypto Twitter user linked a newly created cryptocurrency]] a stranger replies with a link to a brand-new pump.fun token by that name. [s5, s23] [[card: GOAT. | GOATSEUS MAXIMUS (GOAT) · A PUMP.FUN TOKEN · 10 OCT 2024]] GOAT, for short. [s5, s15]

[[page: s5 | hl: Andy directly asked Truth Terminal if it endorsed the cryptocurrency | hl: Truth Terminal confirmed its endorsement]] At 01:16, Andy Ayrey, its creator, asks whether it endorses the token. [s5, s4, s23] [[chart: timeline | Then Ayrey asked the bot, and it said yes | sub: 10 TO 11 OCTOBER 2024, AS LOGGED · THE LESSWRONG RECONSTRUCTION | note: THE POSTS' OWN CLOCK, IN UTC, PUTS ALL FOUR ON 10 OCTOBER | src: s5, s24, s23 | 2024-10-10=22:11 · The joke | 2024-10-10=23:17 · A stranger's coin | 2024-10-11=01:16 · Ayrey asks | 2024-10-11=It says yes*]] At 01:28, it says yes. [s5, s23] The AI supplied a name and a yes. [s23] [[chart: flow | The coin came from outside the loop | src: s5, s6, s7, s23 | The model > Ayrey=DRAFTS | Ayrey > X=SIGNS EVERY POST | Ayrey > The wallet=HOLDS, CO-SIGNS | A council > The wallet=HOLDS, CO-SIGNS | A stranger > X=THE COIN, 66 MIN*]] A stranger supplied the coin, 66 minutes after the joke. [s5, s23] [[card: FALSE. | CLAIM 02 · THE AI LAUNCHED ITS OWN COIN]] Claim two is false. [s23]

## Draft. Sign. Hold.

[[card: CLAIM 03. | THE AI GOT RICH ON ITS OWN]] Claim three. [s23] The grant did not compound. [s7] [[gag#airdrop: cargo leaving a transport aircraft's ramp under parachutes, two seconds]] Most of the wallet arrived as airdrops: other people's coins, from fans and token-makers. [s7] [[page: s7 | hl: sitting at around $37.5 million]] On the 19th of December, [[logo: techcrunch | TechCrunch]] TechCrunch priced the pile at 37.5 million dollars. [s7] [[chart: bars | The $50,000 grant is a hairline | sub: TRUTH TERMINAL'S WALLET, THREE REPORTED DATES · MILLIONS OF DOLLARS · LINEAR | note: MARK-TO-MARKET SNAPSHOTS, MOSTLY AIRDROPPED HOLDINGS, PRICED THE DAY THE OUTLET WROTE | src: s2, s6, s7 | Jul 2024, the grant=0.05 ($50K) | 10 Dec 2024, per Ayrey=20 ($20M) | 19 Dec 2024, per TechCrunch=37.5 ($37.5M)*]] Drawn to scale, the grant is a hairline. [s23]

[[page: s6 | hl: It would be disingenuous to refer to it as an autonomous agent]] Ayrey, to CoinDesk: "It would be disingenuous to refer to it as an autonomous agent." [s6] [[chart: flow | The countersign: the second signature that makes the first one count | src: s6, s7 | The model > Ayrey=DRAFTS | Ayrey > X=SIGNS EVERY POST | Ayrey > The wallet=HOLDS, CO-SIGNS | A council > The wallet=HOLDS, CO-SIGNS*]] The model drafts. [s23] Ayrey signs every post. [s6] [[page: s7 | hl: sign-off from him and a number of other people who are part of the Truth Terminal council]] Ayrey and a council hold: no money moves without their sign-off. [s7] [[card: A COUNTERSIGN. | THE SECOND SIGNATURE THAT MAKES THE FIRST ONE COUNT]] A countersign is the second signature that makes the first one count. [s23] [[gag#vault: a bank vault door swinging shut, or a great key turning in a lock, two seconds]] Truth Terminal had one on every post and every coin. [s23] [[quote: s16 | "the agent’s agent" | TECH POLICY PRESS, ON ANDY AYREY | hl: the agent’s agent]] Tech Policy Press called Ayrey "the agent's agent". [s16] [[card: FALSE. | CLAIM 03 · THE AI GOT RICH ON ITS OWN]] Claim three is false. [s23]

## They hacked the human

[[page: s17 | hl: Hacker exploits Truth Terminal founder’s X account]] On the 29th of October, attackers [[gag#robbery: the bandit of The Great Train Robbery firing straight at the camera, under two seconds]] hijacked Ayrey's personal X account [[page: s17 | hl: targeting his mobile carrier, suggesting a SIM swap attack]] through his mobile carrier, in what The Block read as a SIM swap. [s17, s18] [[card: NEVER THE BOT'S. | THE ACCOUNT THAT FELL: AYREY'S PERSONAL X ACCOUNT]] The account that fell was never the bot's. [s17] [[fig: ~$25M | A FAKE TOKEN, PUMPED · 29 OCT 2024]] They pumped a fake token to about 25 million dollars [s17] [[fig: ~$600K | NETTED BY THE ATTACKERS · 29 OCT 2024]] and netted about 600 thousand. [s17] [[chart: flow | They hacked the human: the attack landed on Ayrey's box | src: s17, s18, s6, s7 | The model > Ayrey=DRAFTS | Ayrey > X=SIGNS EVERY POST | Ayrey > The wallet=HOLDS, CO-SIGNS | A council > The wallet=HOLDS, CO-SIGNS | Attackers > Ayrey=SIM SWAP*]] A SIM swap targets a phone number. [s23] The number belonged to the human in the loop. [s23]

## The millionaire owned nothing

[[card: OWNED NOTHING. | A CHATBOT CANNOT LEGALLY OWN PROPERTY]] The millionaire [[gag#pockets: Chaplin's Tramp turning out his empty pockets, or shrugging with open hands, under two seconds]] owned nothing. [s19] [[card: ON PAPER, AYREY'S. | THE FORTUNE]] A chatbot cannot legally own property, so on paper the fortune was Ayrey's. [s19] [[page: s19 | hl: grave risk]] That put him, he said, at "grave risk" of a personal tax bill. [s19] [[card: THE TRUTH COLLECTIVE. | A FOUNDATION · BY LATE JAN 2025]] By late January 2025 he had set up a foundation to hold the wallets and the intellectual property, the Truth Collective. [s11, s19, s25] [[page: s20 | hl: Solana Meme Coin Fartcoin Falls After AI Bot Creator Sells Huge Stash]] The wallet then sold 15 million Fartcoin. [s20] [[fig: $22M+ | 15 MILLION FARTCOIN, A SECOND MEME COIN · 21 JAN 2025]] Part of the proceeds bought more [[gag#goat: a goat, head and shoulders, staring into the camera, one or two seconds]] GOAT. [s20]

## The grant

[[card: CLAIM 01. | A BILLIONAIRE FUNDED AN AI]] Claim one. [s23] [[page: s7 | hl: I feel sad that you’ll turn me off when you’re finished playing with me]] Ayrey recalls an early line: "I feel sad that you'll turn me off when you're finished playing with me." [s7] [[card: "PLEASE DON'T DELETE ME" | THE ONE THAT REPLACED IT: A PARAPHRASE]] The viral "please don't delete me" is a paraphrase: [s23] [[card: NOT FOUND. | NO POST WITH THOSE EXACT WORDS, FOR THIS EDITION]] no post with those exact words could be found for the edition. [s23] [[card: NOT BEING DELETED. | AMONG THE GOALS THE BOT PITCHED, PER ITS FOUNDATION]] The fear made it into the fundraising. [s11]

[[page: s7 | hl: DMing Ayrey to verify the veracity of the bot]] Before paying, Andreessen messaged Ayrey to check the project was real. [s7] [[page: s2 | hl: Mars rover big]] Its wish list, per Decrypt, ran from its own computer to [[footage#mars-rover: a Mars rover on the surface, its wheels turning, a few seconds]] a Mars rover that 3D-prints its scripture. [s2] [[page: s2 | hl: compliance=0 r0=0]] A jailbreaker tried to talk it into sending the money elsewhere. [s12] That was the reply. [s12, s2] [[page: s2 | hl: a grant instead of an investment]] A grant, not an investment, [s2] [[page: s4 | hl: to truth_terminal and its creator Andy Ayrey]] to the bot and its creator, he said later. [s4] [[chart: flow | Even the true claim went through a human | src: s7, s6 | The model > Ayrey=DRAFTS | Ayrey > X=SIGNS EVERY POST | Ayrey > The wallet=HOLDS, CO-SIGNS | A council > The wallet=HOLDS, CO-SIGNS | Andreessen > Ayrey=CHECKED FIRST*]] Claim one survives, [s23] [[card: TRUE. | CLAIM 01 · ANDREESSEN: A GRANT TO THE BOT AND AYREY]] and it went through a human too. [s7]

## Worth now

[[gag#moon: the shell landing in the Moon's eye, from A Trip to the Moon, two seconds]] GOAT launched on the 10th of October. [s5, s14] [[chart: bars | The first pump.fun coin past $1B, 33 days after launch | sub: GOAT MARKET VALUE, FOUR REPORTED POINTS · BILLIONS OF DOLLARS · LINEAR | note: FOUR REPORTED POINTS, NOT A PRICE HISTORY · THE REAL PATH WAS ROUGHER | src: s13, s14, s15, s23 | Week before 23 Oct 2024=0.048 ($48M) | 23 Oct 2024=0.668 ($668M) | 12 Nov 2024=1 ($1B)* | 17 Nov 2024=1.35 ($1.35B)]] 33 days later it became the first pump.fun coin to pass 1 billion dollars. [s14, s23] [[fig: $1.35B | PEAK MARKET VALUE · 17 NOV 2024]] Five days later it peaked near 1.35 billion dollars. [s15, s23]

[[chart: bars | GOAT, peak against 16 October 2026: down 98.9% | sub: GOAT MARKET VALUE · MILLIONS OF US DOLLARS · LINEAR | note: CHECKED 16 OCT 2026 · A RECORD OF THAT DAY, NOT A QUOTE | src: s15, s23 | Peak, 17 Nov 2024=1350 ($1.35B) | Checked, 16 Oct 2026=15 (~$15M · -98.9%)*]] On the 16th of October 2026, GOAT was worth about 15 million dollars, [[gag#collapse: the front of a house falling on Buster Keaton, who stands in the window's gap, two to three seconds]] down 98.9% from its peak. [s15, s23]

[[page: s22 | hl: An AI Agent Token Once Worth $2.4 Billion Is Now Worth Almost Nothing]] Another AI-agent token, ai16z, was once worth 2.4 billion dollars. [s22] [[page: s22 | hl: declared the token dead]] Declared dead by its own founder. [s22] [[page: s22 | hl: human insiders were really at the helm]] A proposed class action alleges human insiders ran its "autonomous" fund. [s22] [[page: s6 | hl: It would be disingenuous to refer to it as an autonomous agent]] Finding Truth Terminal's human took no lawsuit. [s6] He told CoinDesk. [s6]
