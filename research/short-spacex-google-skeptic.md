# Skeptic check: short-spacex-google.md

Checked 23 Dec 2026 against: the Q3 10-Q (s2, plain text at /tmp/claude-0/s/691660488163/scratchpad/tenq.txt), the 5 Jun FWP (s1, fetched), and reports of SpaceX's 20 May S-1 and Anthropic's 26 Oct S-1. Stopped early at the coordinator's instruction. Untested items are marked **not tested**.

**Primaries I could not read:** SpaceX's S-1 and 424(b)(4) (s3), and Anthropic's S-1 (https://www.sec.gov/Archives/edgar/data/0002130357/000162828026067168/anthropicpbc-sx1.htm, 14.2 MB, files dated 2026-10-26) and S-1/A no. 3 (https://www.sec.gov/Archives/edgar/data/0002130357/000162828026074338/anthropicpbc-sx1ax3.htm). Each one is over the fetch tool's 10 MB limit. I did not try any other route to them. So I have not seen the s3 wording on Anthropic myself, and the Anthropic S-1 terms below come from press reports of the filing. **FLAG FOR OWNER:** every Anthropic item below is reported as the sources wrote it, neither softened nor sharpened. Before upload, read Anthropic's S-1 directly, from a machine that can open a 14 MB page.

## The finding that matters most: the Anthropic deal changed after June

- Anthropic's S-1, as TeslaNorth reported it on 26 Oct 2026 (https://teslanorth.com/2026/10/26/anthropic-s1-spacex-120b-compute/), says that between May and October 2026 Anthropic "entered into and amended several agreements" with SpaceX.AI LLC "to access compute powered by NVIDIA GPUs", for "an aggregate of up to $120.5 billion over terms extending into 2029". According to the same report, payments come to about $3.1 billion a month once all capacity is delivered, which Anthropic expects in December 2026. The report also says the initial non-cancelable periods end in January 2027 and March 2027, after which either side can cancel on 90 days' written notice.
- Gizmodo, 26 Oct 2026 (https://gizmodo.com/anthropics-deal-with-elon-musks-spacexai-is-even-bigger-than-we-knew-ipo-filing-shows-2000830618), reports the same: "up to $120.5 billion", "about $3.1 billion per month" and "either Anthropic or SpaceXAI will be able to cancel the agreements with 90 days' notice" once the non-cancelable periods end in early 2027.
- Before that, Reuters reported a figure of "up to $84.5 billion" from Anthropic's confidential prospectus, and said "The prospectus also reveals an expanded agreement with SpaceX" (Stocktwits, 29 Sep 2026: https://stocktwits.com/news-articles/markets/equity/anthropic-s-ipo-prospectus-space-x-in-compute-agreements/cZMZJoDRBW7).
- The script's own note says "A news search on 23 Dec found none" (no amendment). **That is overturned**: an amendment has been reported since 26 Oct. The note also reasons that "Anthropic's 1.25 billion a month is 3.75 a quarter, not the 5.03 that 34.5% comes to". That reasoning is out of date. The filing still names no one, so naming Customer B is still a guess, but the old arithmetic no longer points away from Anthropic.
- The 10-Q itself says SI revenue rose partly on "signing additional contracts during the period". The Stocktwits report also says Reflection AI leases capacity from SpaceX. So Anthropic and Google are not the only tenants.

## Verdicts, line by line

### Title: "SpaceX Takes In More From AI Than Rockets and Starlink": STANDS
s2, Note 18, three months to 30 Sep 2026: "Revenue $ 1,767 $ 5,248 $ 7,560 $ 14,575" (Space, Connectivity, SI, total). 7,560 is more than 7,015. Consolidated revenue is also 14,575 (income statement: "Revenue $ 14,575"). The fourth-quarter report is not yet due, and the 10-Q is the latest results I found. Partly tested: I found no later SpaceX results, but I did not search 8-Ks filed after 22 Oct one by one.

### Chart 1, "More than rockets and Starlink together"
- Title and the Rockets and Starlink labels: STANDS. Same reasoning as lines 1 and 2.
- Label "The AI arm, with X and Grok": AMEND to **"The AI arm, with X, Grok and Cursor"**. See line 3.

### Line 1, "From July to September, SpaceX's rockets brought in 1.77 billion dollars.": STANDS (with a note)
Note 1 defines the segment: "the Space segment designs, manufactures, and launches reusable rockets". The revenue split is "Launch Services $ 1,130 … Launch & Development 637 … Space 1,767". Launch & Development is "the development of spacecraft and provision of launch and mission services for government agency space programs utilizing Falcon 9, Falcon Heavy, Starship, and Dragon". So about 36% of the figure is spacecraft development and mission services, not launches alone. "Rockets" is the filing's own one-line description, so it stands. If the owner wants it exact, the smallest change is "rockets and spacecraft".

### Line 2, "Starlink brought in 5.25 billion.": STANDS (with a note)
s2 says Connectivity delivers connectivity "through our Starlink offering". Revenue is "Consumer 3,121 … Enterprise & Government (1) 2,127 … Connectivity 5,248", and footnote (1) says it "includes revenue from Starlink Mobile". Connectivity's revenue-recognition text also covers "certain contracts related to our Starshield business". So Connectivity is Starlink plus Starshield, and the filing gives no separate Starshield figure. "Starlink" follows the filing's own wording.

### Line 3, "Its AI arm, which is also X and Grok, brought in 7.56 billion, more than the other two together.": AMEND
s2 Note 1: the SI segment spans "SI infrastructure solutions for enterprise customers, as well as a frontier LLM Grok, SI-assisted software engineering platform Cursor, and … X". MD&A credits "$608 million of revenue from Cursor following our acquisition in mid-August 2026". Leaving Cursor out is a listed omission worth $608 million in this quarter, and the script's own note lists Cursor. Say instead: **"Its AI arm, which is also X, Grok and Cursor, brought in 7.56 billion, more than the other two together."** The numbers stand.

### Figure card, "34.5% | OF SPACEX'S REVENUE · ONE CUSTOMER, UNNAMED": STANDS
s2 Note 3: "Consolidated revenue from significant customers … Customer B 34.5 % … revenue from Customer B relates to the SI segment." The base is consolidated revenue, so "of SpaceX's revenue" is right.

### Line 4, "One customer, which the filing does not name, was 34.5% of everything SpaceX took in.": STANDS literally, but the lines after it mislead (fix at line 6)
- The 34.5% is of consolidated revenue (quoted above).
- Could "Customer B" be several affiliates? The filing does not define how it groups customers. I found no "common control" or affiliate wording in the text (I searched for it). Not settled either way.
- The risk: the next card puts Anthropic's name, with a dollar figure, straight after an unnamed 34.5% customer, and then Google. A listener will take one of them to be Customer B. The filing does not support that. Anthropic's reported expansion (to about $3.1bn a month at full delivery) means the arithmetic no longer rules Anthropic out, so the hint now feels stronger, not weaker. The fix is at line 6.

### Line 5, "By our arithmetic, that is about 5 billion dollars.": STANDS
0.345 × 14,575 = 5,028. Because the 34.5% is rounded, the true figure lies between 5,021 and 5,036. "About 5 billion" holds.

### Figure card, "$1.25B | A MONTH · ANTHROPIC · SIGNED MAY 2026": AMEND
The $1.25bn a month and the May date match SpaceX's S-1 of 20 May as quoted by Simon Willison (https://simonwillison.net/2026/May/20/spacex-s1/): "the customer has agreed to pay us $1.25 billion per month through May 2029 … with capacity ramping in May and June 2026 at a reduced fee". As of 23 Dec, though, the card is out of date. Anthropic's S-1 reports the agreements were amended up to October, to "up to $120.5 billion" and about $3.1bn a month at full delivery (secondary sources, above). Smallest true card: **"$1.25B | A MONTH · ANTHROPIC · AS FIRST SIGNED, MAY 2026"**, together with the change at line 7. FLAG FOR OWNER.

### Line 6, "In June, SpaceX named two tenants for its computers.": AMEND
SpaceX first named Anthropic in its S-1 of 20 May (Willison, quoted above), not in June. Google was named on 5 June (s1). By Q3 there were more tenants: the 10-Q mentions "signing additional contracts during the period". Smallest true wording, which also fixes the Customer B hint: **"By June, SpaceX had named two tenants for its computers. The filing does not say whether either is that customer."**

### Line 7, "Anthropic had signed for 1.25 billion dollars a month.": AMEND
True as history, but it leaves out a change on the record since 26 Oct. Say instead: **"Anthropic had signed for 1.25 billion dollars a month, and by October had expanded the deal."** That rests on Anthropic's S-1: "entered into and amended several agreements" between May and October 2026, as quoted by TeslaNorth. FLAG FOR OWNER. Confirm against the S-1 primary before upload, and add it as a source.

### Figure card, "$920M | A MONTH · GOOGLE · FROM OCTOBER 2026": STANDS
s1: "the customer has agreed to pay us $920 million per month from October 2026 through June 2029".

### Line 8, "Google signed for 920 million, and its full rate only started in October.": AMEND
s1 is a forward-looking contract term filed in June: "$920 million per month from October 2026 … with capacity ramping up through September at a reduced fee". It also sets a delivery risk: "If we fail to deliver access to the committed amount of GPUs by September 30, 2026, then following a one-month grace period, Google may immediately terminate the agreement or accept the number of GPUs provided, with a corresponding pro rata reduction in the monthly fees." I found nothing, in the 10-Q or in the news, confirming that full delivery happened and the full rate began in October. The 10-Q describes revenue recognition only in general terms ("phased capacity availability during any ramp period"). The line states as fact something the source only scheduled. Say instead: **"Google signed for 920 million a month, from October."**

### Chart 2, "It spends twice what it takes in": AMEND the title
The figures are one quarter: SI capital expenditures 16,444 against SI revenue 7,560, which is 2.2 times. "Spends … takes in" in the present tense turns one quarter into a habit, and "spends" without "capital" could be heard as all spending. Smallest true title: **"It spent twice what it took in"**, with the sub-heading as it is. The bar labels and values stand.

### Line 9, "The AI arm took in 7.56 billion.": STANDS (s2, Note 18)

### Line 10, "Its capital spending was 16.4 billion.": STANDS
s2, Note 18, three months: "Capital expenditures $ 1,606 $ 1,543 $ 16,444 $ 19,593". The nine-month segment total of 48,069 equals the cash-flow line "Purchases of property, plant, and equipment … ( 48,069 )". So segment capex is cash paid. It excludes "Purchases of property, plant, and equipment included in accounts payable and accrued expenses $ 11,827", the "… financed by other financings $ 3,921" (both nine months, company-wide, not by segment) and finance leases. As a measure of investment it understates rather than overstates. "Capital spending" is a fair rendering.

### Line 11, "Starlink still made most of the operating profit.": STANDS (with a note)
s2, Note 18: "Income (loss) from operations ( 7 ) 2,367 431 2,791". Connectivity is 85% of the total, and consolidated operating income is also 2,791. Note for the owner: on the company's own Segment Adjusted EBITDA reconciliation, SI comes out ahead. SI is 431 + 2,473 D&A + 821 SBC + 1,217 acquisition SBC + 8 + 3 = about 4,953. Connectivity is 2,367 + 986 + 146 = about 3,499. The line is right because it says "operating profit". Do not loosen it to "profit". "Starlink" again means Connectivity (see line 2).

### Quote card, "typically three years and terminable by either party upon 90 days' notice": STANDS
The words are in s2's MD&A, verbatim: "revenue from cloud services based on a fixed monthly services fee which is recognized ratably over the contract term (typically three years and terminable by either party upon 90 days' notice)". It describes cloud-services contracts generally, in the "Components of Results of Operations" section, not Note 3 as the script's note says. The card's attribution, "FORM 10-Q, 22 OCT 2026", is right.

### Line 12, "The contracts typically run three years. Either side can end one on 90 days' notice.": AMEND (together with line 13)
The second sentence drops the filing's "typically" and is heard as a right that applies now to every contract. For both named tenants it does not apply now. Google's right begins only after 31 Dec 2026 (s1). For Anthropic, its own S-1 reportedly sets "initial non-cancelable periods" ending January and March 2027 (TeslaNorth, Gizmodo). SpaceX's 20 May S-1 had said "The agreements may be terminated by either party upon 90 days' notice", with no initial period, so the amendments appear to have added one. Smallest true wording: **"The contracts typically run three years, and either side can end one on 90 days' notice."** Then line 13 as amended.

### Line 13, "With Google, that right begins after the thirty-first of December.": AMEND
s1, verbatim: "After December 31, 2026, the agreement may be terminated by either party upon 90 days' notice." It is true for Google. Spoken alone, it implies Google is the only exception, and Anthropic's own filing says otherwise. Say instead: **"With Google, that right begins after the thirty-first of December; with Anthropic, by its own filing, early in 2027."** FLAG FOR OWNER. This also needs Anthropic's S-1 added as a source and its wording checked.

### Hook (frontmatter): AMEND
"rockets and Starlink" and "34.5% of the company's revenue" stand. Its last sentence should keep "typically" across both clauses, for the reasons at line 12: "The contracts typically run three years, and either side can typically end one on 90 days' notice." Alternatively, drop the notice clause from the hook.

## Not tested
- Whether Customer B is an aggregate of affiliates. The filing has no aggregation wording that I found, so this is not settled.
- Anthropic's S-1/A no. 3: I did not read what it says, or whether the terms changed again after 26 Oct.
- Whether Anthropic's IPO has completed. Posts by Musk, SpaceX, Anthropic or Google from Nov to Dec 2026. SpaceX 8-Ks filed after 22 Oct.
- What was said on SpaceX's 20 Oct earnings call about the Google ramp or delivery by 30 Sep.
- I searched for any amendment or termination of the Google agreement (an extended web search) and found none. That is an absence, not proof.
