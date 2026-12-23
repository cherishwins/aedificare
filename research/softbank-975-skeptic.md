# softbank-975: skeptic's check, 23 Dec 2026

Script: source/episodes/softbank-975.md. I reopened every source below myself and did not use the freshness notes. Counts by row: 41 stand, 4 amend (fix items 2 to 5), 1 wrong (fix item 1), 6 could not open (all s9 lines; exact phrases partly confirmed by EDGAR full-text search). Verdicts: stands / amend / wrong / could not open.

## Fix these before voicing

1. **WRONG: flow chart "The OpenAI shares now borrow" (Who pays: SoftBank).** The chart has `Vision Fund > Lenders = OPENAI SHARES`, which shows the shares passing to the lenders. SoftBank's own Q2 deck (10 Nov 2026) says the opposite. Collateral: "Cash collateral account of the financing SPV / No pledge of OpenAI shares". Borrower: "Financing SPV (wholly owned subsidiary under SVF2) / Guaranteed by SBG". Margin call trigger: "Yes (Referencing OpenAI preferred shares held by SVF2)". The Q1 report (s18) agrees: "Collateral: Cash collateral account of borrower", "Guarantor: SoftBank Group Corp." Replace the chart with:
   `[[chart: flow | A loan tied to the OpenAI shares | sub: VISION FUND'S LOAN · AUGUST 2026 · DUE 2028 · DRAWN BY 30 SEP | src: s18, s23 | Lenders > Vision Fund=$10B @ loan | SoftBank > Lenders=GUARANTEE @ guarantee | OpenAI shares > Lenders=VALUE TESTED, NOT PLEDGED @ shares*]]`
   Add the source: `s23 | SoftBank Group | Q2 FY2026 Investor Briefing: Finance | 2026-11-10 | https://group.softbank/media/Project/sbg/sbg/pdf/ir/presentations/2026/investor-finance_q2fy2026_01_en.pdf`
2. **AMEND: "In August, its Vision Fund signed a 10 billion dollar loan using its OpenAI shares, due in 2028."** "Using" is SoftBank's own label ("Loan using OpenAI shares"), but next to the chart it reads as a pledge, and there is none. Say instead: "In August, its Vision Fund signed a 10 billion dollar loan tied to its OpenAI shares, due in 2028." [s18, s23]
3. **AMEND: the cold open "In September, SoftBank went to two very different sets of lenders."** This line is now load-bearing and incomplete. SoftBank's Q2 deck shows that in September it also signed an $11.87B senior term loan with 21 banks ("Agreement Date Sep 2026"). In the same month it added $5B to its Arm margin loan ("Agreement Date Sep 2026", 41 institutions) and $4.2B to SVF2 asset-backed finance ("Agreement Date Sep 2026"). Its own heading is "Key Q2 Financings: Total $57B ... Highest ever quarterly funding". Say instead: "In September, SoftBank went to many lenders, two of them very different." Make the same change to the `hook:` front-matter line.
4. **AMEND: "Reuters counts 14.6 billion dollars of high-yield bonds sold by SoftBank this year, 63.4% of that market in Asia-Pacific and Japan."** Reuters' count runs only to 24 Sep ("so far in 2026"). Read in late December, "this year" sounds like the full year. Reuters also says "corporate" and names no data source. Say instead: "By late September, Reuters counted 14.6 billion dollars of high-yield bonds sold by SoftBank in 2026, 63.4% of that market in Asia-Pacific and Japan."
5. **AMEND: stack chart sub** "HIGH-YIELD BONDS SOLD THIS YEAR · ASIA-PACIFIC AND JAPAN". Change it to `HIGH-YIELD CORPORATE BONDS SOLD IN 2026, TO 24 SEP · ASIA-PACIFIC AND JAPAN`. The title "Most of the market is one borrower" and the 63.4/36.6 split can stay: 63.4% is a majority, and the sub names the market.

Optional, nothing wrong. Newer facts a viewer in late December might want:
- **CDS.** Bloomberg (via Yahoo Finance, 6 Dec 2026): "The cost of insuring SoftBank's debt against default for five years rose to about 585 basis points", "the highest since August 2009". The script's 400/280 lines are past tense and still true. A tail such as "By December it was about 585" would date them.
- **Arm and NAV after 30 Sep.** SoftBank's Q2 deck gives a "Q2 Pro forma (Nov 9, 2026)" of 56.0 trillion yen in holdings, Arm 23.3 (share price $186.30), against 71.1 and 38.2 at 30 Sep. The line "The ratio is comfortable for as long as Arm's share price is" is not stale, but a pro forma of SoftBank's own now exists.
- **OpenAI.** Yahoo Finance (16 Dec 2026, citing The Information): OpenAI "is targeting a spring 2027 initial public offering"; "OpenAI executives have discussed filing IPO documents in late February"; "timing could change depending on market factors". EDGAR company search for "openai" with S-1: "No matching companies". Nothing in the script is made false.

Could not open: the SB Energy S-1/A amendment 3 main document (s9, sbenergy-sx1a3.htm, 15,522,346 bytes). It is over the fetch tool's 10 MB limit; amendment 2 is too. This is not a block, but I could not read context. EDGAR full-text search confirms that the exact phrases are in that file (details under s9).

Anthropic characterisations, flagged for the owner, reported as the sources wrote them, none used in the script:
- Yahoo Finance, 16 Dec 2026: OpenAI targets spring 2027 "months after rival Anthropic went public in November"; "OpenAI filed its confidential paperwork to go public in June, just days after Anthropic"; "the third such IPO in a year, following Anthropic and SpaceX".
- Fortune, 12 Sep 2026 (s8), as the fetch tool rendered it (paraphrase, not verbatim): an Anthropic researcher resigned and criticised both Anthropic and OpenAI for developing increasingly capable systems irresponsibly. The same article quotes Dario Amodei: "We must slow the pace at which we improve the capabilities of AI models."

---

## Claim by claim

### Item 1: LTV and NAV (s14, s21, plus the Q2 deck)

| Script line | Verdict | Source words read | URL |
|---|---|---|---|
| "SoftBank's own gauge is its net debt against what its holdings are worth." | stands | "LTV = Net debt / Equity value of holdings." (s21). s14: "LTV = Adjusted SBG stand-alone net interest-bearing debt / Adjusted SBG stand-alone equity value of holdings." | https://group.softbank/en/ir/stock/sotp |
| "At the end of June, that was 13.0%." [s14] | stands | Key Metrics: "LTV 17.0% → 13.0% (-4.0 ppt)" (Mar 2026 → Jun 2026). Historical LTV, FY2026 Q1 "13.0%", "(Note) As of the end of each quarter". | s14 PDF, Finance 5, 10 |
| "By the end of September it was 15.9%." [s21] and fig "15.9% · 30 SEP 2026" | stands | s21: "based on data as of September 30, 2026", LTV 15.9%, net debt 11.30 trillion yen, holdings 71.14 trillion yen. Q2 deck Key Metrics: "LTV 17.0% / 13.0% / 15.9%". | https://group.softbank/en/ir/stock/sotp |
| "Its ceiling in normal times is 25%." [s14] | stands | "Maintain LTV below 25% in normal circumstances (upper threshold of 35% even in extraordinary circumstances)" (s14, Finance 24, "Financial policy remains unchanged"). Repeated unchanged in the Q2 deck, Finance 6. | s14 PDF |
| Arm "49.9 trillion yen of its 83.1 trillion in holdings at the end of June", "net of margin loans" [s14] | stands | Finance 29, "Jun 30, 2026: Calculation of Equity Value of Holdings": "¥49.9T = ¥53.1T ... − Margin loan ¥3.2T"; "¥83.1T (adjusted)". Finance 7 and 11 are labelled "Net of asset-backed finance". | https://group.softbank/media/Project/sbg/sbg/pdf/ir/presentations/2026/investor-finance_q1fy2026_01_en.pdf |
| "Three months later, it was 38.2 trillion of 71.1." [s21] and fig "¥38.2T · OF ¥71.1T · 30 SEP 2026 · ¥49.9T ON 30 JUN" | stands | s21: Arm 42.06 trillion less a 3.90 trillion adjustment = 38.16. Note: Arm's value less "the equivalent amount of outstanding liabilities for margin loans backed by Arm shares". Holdings "after adjusting for asset-backed financing" 71.14. | https://group.softbank/en/ir/stock/sotp |
| Are both dates the same measure? | yes, stands | Strongest evidence: the Q2 deck's Finance 9, "Historical Equity Value of Holdings", labelled "Net of asset-backed finance". It puts both on one chart: "Jun 30 2026: 83.1, Arm 49.9 (share price $354.57)"; "Sep 30 2026: 71.1, Arm 38.2 (share price $289.66)". | https://group.softbank/media/Project/sbg/sbg/pdf/ir/presentations/2026/investor-finance_q2fy2026_01_en.pdf |
| "S&P's Makiko Yoshimura wrote that Arm's share price has supported SoftBank's credit quality." [s7] | stands | "S&P Global Ratings' Makiko Yoshimura wrote in a note that" Arm's share price performance has supported SoftBank's credit quality (s7). | s7 URL below |

### Item 2: the 14.6 billion and 63.4% (s7)

s7 = https://lufkindailynews.com/news_reuters/business/softbank-raising-11-1-billion-in-worlds-biggest-high-yield-corporate-bond-sale/article_c5dfaaa5-bdce-5620-8449-eef50c603d30.html (Reuters, Anton Bridge, Tokyo, 24 Sep 2026)

| Script line | Verdict | Source words read | Rewording |
|---|---|---|---|
| "Reuters counts 14.6 billion dollars of high-yield bonds sold by SoftBank this year, 63.4% of that market in Asia-Pacific and Japan." | amend | "SoftBank has issued $14.6 billion in high-yield bonds so far in 2026, making up 63.4% of the Asia Pacific and Japan high-yield corporate bond market." Only a comma joins the two halves. No data provider is named in or near the sentence; the only LSEG credit is on the Numericable sentence. The 63.4% is SoftBank's share of 2026 high-yield **corporate** bond issuance in Asia-Pacific and Japan, as at 24 Sep, not of any global market. | "By late September, Reuters counted 14.6 billion dollars of high-yield bonds sold by SoftBank in 2026, 63.4% of that market in Asia-Pacific and Japan." |
| Chart "Most of the market is one borrower", 63.4 v 36.6, sub "HIGH-YIELD BONDS SOLD THIS YEAR · ASIA-PACIFIC AND JAPAN" | amend (sub only) | Same sentence. The title is fair, since 63.4% is a majority and the sub names the region. The overstatement is in time: "THIS YEAR" read in December implies the full year, but the figure runs to 24 Sep. "Corporate" is also dropped. | sub: `HIGH-YIELD CORPORATE BONDS SOLD IN 2026, TO 24 SEP · ASIA-PACIFIC AND JAPAN` |
| "It is less a borrower in that market than most of it." | stands | Follows from 63.4%. | |

### Item 3: the $11.1B figure (s7)

| Script line | Verdict | Source words read | URL |
|---|---|---|---|
| fig "$11.1B · LARGEST HIGH-YIELD CORPORATE BOND SALE ON RECORD · REUTERS, LSEG"; "Reuters, citing LSEG, called the 11.1 billion dollar total the largest high-yield corporate bond sale on record." | stands | Lead: "SoftBank Group has raised $11.1 billion in dollar- and euro-denominated bonds in the largest high-yield corporate bond sale globally on record". Later: "The sale marks the largest high-yield corporate bond issuance globally to date, surpassing French telecoms firm Numericable Group's $10.9 billion issuance in 2014, LSEG data showed." s1: "approximately USD 11.1 billion". | s7; https://group.softbank/en/news/press/20260924 |
| "10 billion dollars, plus a billion euros" [s1] | stands | USD 1,000m 8.625% due 1 Apr 2030; USD 4,500m 9.250% due 1 Apr 2032; USD 4,500m 9.750% due 1 Apr 2034; EUR 500m 7.125% due 2030; EUR 500m 8.000% due 2032. | https://group.softbank/en/news/press/20260924 |

### Item 4: CreditSights and the rest of s7

| Script line | Verdict | Source words read |
|---|---|---|
| "CreditSights' Mark Chapman calculates that Arm, the chip designer, and OpenAI are three-quarters of SoftBank's asset value." Fig "3/4 · ARM AND OPENAI · OF SOFTBANK'S ASSET VALUE · CREDITSIGHTS" | stands | "SoftBank's holdings in Arm and OpenAI make up three-quarters of the group's asset value at current levels, he calculated." The calculation is at 24 Sep prices. Optional: add "SEP 2026" to the fig, because it sits beside 30 Sep data. |
| "CreditSights' Mark Chapman sees room for a ratings upgrade if OpenAI's listing is timely and successful." | stands | Chapman sees a possible ratings upgrade in the intermediate term if OpenAI's IPO is "timely and successful." |
| Fitch's Aoyama: "positively surprised by the appetite"; "high credit ratings"; quote card "Now AI-driven debt issuance has reached the high-yield market at scale." | stands | "I was positively surprised by the market appetite"; "Hyperscalers in the US have been raising debt but they have high credit ratings."; "Now AI-driven debt issuance has reached the high-yield market at scale," |
| CDS "more than 400 basis points a year" in the sale week; "about 280" in June | stands (optional update) | "the 5-year credit default swap spread exceeding 400 basis points this week", against about 280 in June. Newer: Bloomberg via Yahoo, 6 Dec 2026: "The cost of insuring SoftBank's debt against default for five years rose to about 585 basis points", the highest since August 2009 (https://finance.yahoo.com/technology/ai/articles/softbank-credit-risk-hits-highest-015016377.html). |
| "The trillion is about 6.3 billion dollars, at Reuters' rate." | stands | $6.3 billion at $1 = 158.25 yen. |

### Item 5: the Vision Fund loan (s18, s14, Q2 deck)

| Script line | Verdict | Source words read | Rewording |
|---|---|---|---|
| "In August, its Vision Fund signed a 10 billion dollar loan using its OpenAI shares, due in 2028." [s18, s14] | amend | s18, note 16(3) "Financing at SVF2": "On August 5, 2026, SVF2 entered into a $10.0 billion loan agreement with financial institutions." "Borrower: SVF II TSUBAKI (DE) LLC (a wholly-owned subsidiary of SVF2)"; "Principal repayment: August 2028"; "Collateral: Cash collateral account of borrower"; "Guarantor: SoftBank Group Corp." s14, Finance 15: "Entered into a financing agreement using OpenAI shares (Aug 2026)". Q2 deck, Finance 20: "Collateral: Cash collateral account of the financing SPV / No pledge of OpenAI shares"; "Leveraging the value of privately held OpenAI shares and SBG's creditworthiness to enable $10B in financing". Press reports called it a margin loan "backed by" the stake; SoftBank's primary says there is no pledge. | "In August, its Vision Fund signed a 10 billion dollar loan tied to its OpenAI shares, due in 2028." [s18, s23] |
| "If those shares fall significantly in value, it must post cash or repay early." [s18] | stands | "Key material covenant: Cash collateral provision and mandatory prepayment clauses triggered by certain circumstances, such as a significant decrease in the fair value of the OpenAI preferred shares held by SVF2 and referenced under the loan agreement." Q2 deck: "Margin Call Trigger: Yes (Referencing OpenAI preferred shares held by SVF2)". Strictly "can be made to"; "must" is acceptable because the clause is triggered. | |
| Flow chart "The OpenAI shares now borrow", `Lenders > Vision Fund=$10B`, `Vision Fund > Lenders=OPENAI SHARES` | **wrong** | As above. The shares are not pledged and do not go to the lenders. The collateral is a cash account, and SoftBank Group guarantees the loan. Drawn: the Q2 deck, Finance 28, lists "Loan using OpenAI shares*4 ... Sep 2026 1,543.7" (¥B), note *4: "Borrowings of the financing subsidiary under SVF2. Included in SBG stand-alone interest-bearing debt as the borrowings are guaranteed by SBG." Finance 30: "Borrowings using OpenAI shares 1.6 [¥T] 10.0 [$B]". | See "Fix these" item 1. |
| "The shares bought with borrowed money now help it borrow more." | stands | SoftBank's own words: "Leveraging the value of privately held OpenAI shares and SBG's creditworthiness to enable $10B in financing". The April and July tranches were bridge-funded (s18, note 15(4)). | |

Q2 deck URL: https://group.softbank/media/Project/sbg/sbg/pdf/ir/presentations/2026/investor-finance_q2fy2026_01_en.pdf. s18: https://group.softbank/media/Project/sbg/sbg/pdf/ir/financials/financial_reports/financial-report_q1fy2026_01_en.pdf (p. 69).

### Item 6: SB Energy S-1/A amendment 3 (s9)

**Could not open** the main document. https://www.sec.gov/Archives/edgar/data/2133037/000162828026075026/sbenergy-sx1a3.htm is 15,522,346 bytes, over the fetch tool's 10 MB limit; amendment 2 is over it too. I checked with EDGAR full-text search instead (https://efts.sec.gov/LATEST/search-index?q=...&ciks=0002133037). That shows **whether a phrase is in the file, not its context.** Results for sbenergy-sx1a3.htm, filed 2026-11-19:

| Script line | Verdict | What full-text search shows |
|---|---|---|
| quote card "No data center capacity is currently in operation." / "SB Energy has no data centre capacity in operation yet." | could not open; exact phrase present in a3 | Hit: 0001628280-26-075026, sbenergy-sx1a3.htm, S-1/A, 2026-11-19 (also in the DRS, the S-1 and a2). |
| quote card "...as OpenAI is not currently an investment-grade tenant." / "The filing's reason: OpenAI is not currently an investment-grade tenant." | could not open; phrase present in a3 | "not currently an investment grade tenant": hits only in a2 (2026-09-21) and a3 (2026-11-19). |
| "...depends in significant part on Nvidia guaranteeing a declining minimum value for the first nine of its 17 buildings, up to 105 billion dollars, not the rent." | could not open; parts present | "aggregate cap of $105 billion": in the S-1, a2 and a3. "residual value guaranty" + "first nine": in all three. "17 buildings": in all three. "in significant part" + "residual value guaranty" + "investment grade tenant": in the S-1, a2 and a3. Not verifiable: "declining minimum value" and "not the rent". A secondary site (not relied on) says the guaranty covers "the initial 4.25 GW-IT" and "may terminate upon a specified ratings upgrade". |
| "17 subsidiaries of SB Energy signed 20-year leases with an OpenAI company" in August | could not open; partly present | "20-year" + lease + OpenAI + "17": in a2 and a3. The exact phrase "17 subsidiaries" has no hit, so the filing's wording differs. The month was not verifiable. |
| fig "$0.01 · OPENAI'S WARRANTS"; "warrants ... at one cent each" | could not open; present | "$0.01 per share" + OpenAI + warrant: in a3 and earlier filings. |
| "at about 8 gigawatts, will be among the largest data centres in the world"; "on and around ... old gaseous diffusion plant"; "Rent ... in stages from 2028" | could not open; first partly present | "among the largest data center": in a3 and every earlier filing. Gigawatts, the plant and the rent dates were not tested. |
| Quote card date "19 NOV 2026" | stands | EDGAR company list for CIK 0002133037: "S-1/A, filed 2026-11-19" is the latest filing. Nothing later (no a4, RW or 424B) as of 23 Dec. |
| "SB Energy, another company SoftBank controls, has delayed its listing too." [s7, s9] | stands | s7: hopes for listings of OpenAI and SB Energy "were dented in recent weeks as both delayed IPO plans that were set to launch as early as this month." IFR (issue 2652, 26 Sep to 2 Oct 2026, https://www.ifre.com/equities/2490131/sb-energy-delays-ipo-launch-amid-data-centre-backlash): "SB Energy has delayed the launch of its planned US$5bn IPO amid investor pushback over valuation." Not priced by 23 Dec. |

### Item 7: the yen bond (s5) and the dollar-note terms (s1, s19)

s5 = https://group.softbank/en/news/press/20260904; s1 = https://group.softbank/en/news/press/20260924; s19 = https://www.zawya.com/en/capital-markets/softbank-takes-orders-for-10bln-in-bonds-to-fund-openai-investment-term-sheet-shows-1136200

| Script line | Verdict | Source words read |
|---|---|---|
| a trillion yen at 4.75%, 7 years | stands | "JPY 1 trillion"; "4.75% per annum"; "7 years", maturity "September 16, 2033" |
| "sold in Japan, mainly to individual investors, in units of one million yen" | stands | "Mainly individual investors"; "Public offering in Japan"; "JPY 1 million" |
| "None of the trillion is earmarked for OpenAI. It is to repay older bonds in Japan, and to pay for part of ABB's robotics business." | stands | Use of proceeds: "To be allocated to the redemption of domestic bonds" "and to partially fund the acquisition of ABB Ltd's robotics business." The page does not mention OpenAI. |
| "Japan Credit Rating Agency rates the yen bond A." | stands | "A (Japan Credit Rating Agency, Ltd.)" |
| Tote bag: "Everyone who bought the yen bond in its offer period will receive the Otosan, Father of Shirato Family, Cheer Captain Side Pocket Tote Bag." / "each is owed a tote bag" | stands | SBG will present the "Otosan (Father of Shirato Family) Cheer Captain Side Pocket Tote Bag" to all purchasers of the Bond during the offering period (offering period "From September 7, 2026 to September 16, 2026"). |
| quote card "Shipping will begin sequentially in late February 2027. Please look forward to it." | stands | Verbatim on the page. |
| "Neither bond has any collateral behind it." [s1, s5] | stands | s5: "No collateral is set up for the Bond and no assets are specifically reserved to secure the Bond."; s1: collateral "None". |
| "The dollar notes were not offered in Japan, just as the yen bond was not offered in America." | stands | s1: "will not be offered or sold, directly or indirectly, in Japan or to, or for the benefit of, any resident of Japan." s5: it "may not be offered or sold in the United States" absent registration or an exemption. |
| "Six days after the yen bond was issued, SoftBank priced its dollar notes in New York" | stands | s5: issue date "September 17, 2026" (the Q2 deck, Finance 21, also says "Issue Date Sep 17, 2026"). s19: "Books close at noon New York time on Wednesday" (Wednesday 23 Sep). 17 to 23 Sep is six days. |
| "In America, the notes could be offered only to qualified institutional buyers that are also qualified purchasers." | stands | s1: "Only Qualified Institutional Buyers that are also Qualified Purchasers" (Rule 144A). |
| "Citigroup, Goldman Sachs, JPMorgan and Morgan Stanley led the dollar sale." | stands | s1: Joint Global Coordinators (USD) "Citigroup Global Markets Inc., Goldman Sachs & Co. LLC, J.P. Morgan Securities LLC, and Morgan Stanley & Co. LLC". |
| "The notes pay interest every first of April and first of October; the longest until April 2034." / "S&P and Fitch rate these notes double-B-plus." | stands | s1: "Payable semi-annually on April 1 and October 1 each year"; 9.750% due "April 1, 2034"; "BB+ by S&P Global Ratings Japan Inc. and BB+ by Fitch Ratings Japan Limited". |

### Item 8: OpenAI, and anything newer to 23 Dec 2026

| Script line | Verdict | Source words read | URL |
|---|---|---|---|
| "OpenAI said in June it had sent the regulator a confidential draft, with no date." [s22] | stands | 8 June 2026: "We recently submitted a confidential S-1. We expect it to leak so we're just announcing it." "We have not decided on timing yet; it may be a while". EDGAR company search "openai", S-1: "No matching companies" (23 Dec). | https://openai.com/index/openai-submits-confidential-s-1/ |
| "Fortune asked Altman whether it would list this year, in an interview it published on the twelfth of September." | stands | Published 12 Sep 2026; "an exclusive interview with Fortune on Friday" (Alyson Shontell); "When pressed on whether 2026 is off the table in favor of 2027, Altman replied, 'I would say not 2026.'" | https://fortune.com/2026/09/12/sam-altman-openai-ipo-delay-ill-advised-moment-safety-concerns/ |
| "He said now would be an ill-advised moment, given everything happening with safety." / quote card "I would say not 2026." | stands | "right now would be an ill-advised moment to go public"; the phrase "given everything happening with safety" is in the article. | same |
| "The notes were priced eleven days later." | stands | 12 to 23 Sep is 11 days. | |
| Newer: OpenAI listing | no line stale | Yahoo Finance, 16 Dec 2026 (Daniel Howley, citing The Information): OpenAI "is targeting a spring 2027 initial public offering"; "OpenAI executives have discussed filing IPO documents in late February"; "timing could change depending on market factors". Consistent with "not 2026". Optional line. | https://finance.yahoo.com/technology/article/openai-targeting-spring-ipo-date-report-180520455.html |
| Newer: SoftBank Group ratings | no change found | The latest group action found is S&P's 16 Jul 2026 outlook move to stable ("S&P BB+ Outlook Negative → Stable (Jul 16, 2026)", s14 Finance 23). S&P's 15 Dec 2026 "BBB affirmed, stable" is for SoftBank Corp., the telecom unit, not the group (cbonds). No Fitch or Moody's group action found. | https://cbonds.com/news/4234513/ |
| Newer: SoftBank debt | affects the cold open (fix item 3) | Q2 deck, Finance 15: "Key Q2 Financings: Total $57B (Approx. ¥9T) / Highest ever quarterly funding". Senior term loan $11.9B; foreign currency bonds $11.1B; Intel $7.4B; Arm margin loan increase $5.0B; loan using OpenAI shares $10.0B; domestic bonds (mainly retail) $6.9B; SVF2 asset-backed finance $4.2B. Finance 16: senior term loan "$11.87B", "Borrower SBG", "Agreement Date Sep 2026", "21 institutions", "Use of Proceeds: Repayment of the bridge loan". After 30 Sep, the press list shows only an early redemption of 2021 euro notes (9 and 23 Oct) and no new bond or loan through 23 Nov. Searches found no December SoftBank Group bond. | https://group.softbank/en/news/press |
| Newer: SB Energy IPO | no line stale | Latest filing is the S-1/A of 2026-11-19; not priced. | EDGAR, as above |

### Other lines checked

| Script line | Verdict | Source words read | URL |
|---|---|---|---|
| "The dollars went to OpenAI, its last payment, on the first of October." / "With the last payment ... 64.6 billion dollars in all, for about 13% of the company." | stands | "on October 1, 2026 (Japan time), it executed the third and final tranche"; "cumulative investment in OpenAI totals USD 64.6 billion"; "its ownership interest is approximately 13%"; "funded with the proceeds from the issuance of foreign currency-denominated senior notes". | https://group.softbank/en/news/press/20261001 |
| "The 10 billion it never drew, it cancelled on the thirtieth of September." | stands | "Effective September 30, 2026, SBG canceled the remaining USD 10.0 billion of undrawn capacity under the bridge facility". | same |
| "In March, five banks signed a 40 billion dollar bridge loan, due in a year." / "Goldman Sachs and JPMorgan had also lent SoftBank the bridge." | stands | "JPMorgan Chase, Goldman Sachs, Mizuho Bank, Sumitomo Mitsui Banking Corporation, and MUFG Bank"; "USD 40.0 billion"; maturity "March 25, 2027". | https://group.softbank/en/news/press/20260327 |
| "More than 30 lenders took part in it." [s14] | stands | "30+ financial institutions participated in 2026 bridge loan" (Finance 14). | s14 |
| "By September SoftBank had drawn 30 billion. It told the banks it would repay the 25.9 billion still owed on the fifteenth." | stands | "an aggregate of USD 30.0 billion has been drawn to date"; "the entire outstanding balance of USD 25.9 billion"; "on September 15, 2026". | https://group.softbank/en/news/press/20260909 |

Not reopened in this pass: s2, s11, s12, s13, s15, s16, s17 (the Treasury and JGB rows, Rule 144A, the 2012 advert, and the first two tranche releases).
