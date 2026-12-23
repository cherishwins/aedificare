# cleanspark-meta: skeptic check, company and market lane (s5, s8, s10, s11, s12, s13, s15, and everything newer than 26 Sep 2026)

Checked 23 December 2026 against /home/user/aedificare/source/episodes/cleanspark-meta.md. The script was not edited.

Method note. EDGAR main documents for the 10-Q (s8) and the FY2026 10-K are too long for my fetch tool, which stops at about 46,000 characters (the financial statements). I read their notes through EDGAR's own XBRL rendering pages (R*.htm) in the same filing folders, and used EDGAR full-text search (efts.sec.gov), which answered. fitchratings.com refused my user agent; I did not route around it. Bisnow's article is behind a login; I read only the open headline and lead.

## Fix these before voicing

1. "Who is on the hook", line: "Neither the lease nor the guarantee is among CleanSpark's filings, so the limit is not public. [s3, s8]"
   WRONG now. Neither document is filed, but CleanSpark's FY2026 10-K (filed 24 Nov 2026) states the cap in its debt note: "The Sandersville Tenant's parent company has guaranteed the Sandersville Tenant's payment obligations under the Facility Lease (the "Lease Guarantee"), subject to a cap equal to the remaining unpaid base rent and operating expenses."
   Say instead: "Neither is filed. CleanSpark's annual report gives the limit: the rent and operating costs still unpaid. [s16]"
   Exhibits: the 10-K's filing index lists only EX-4.1, EX-4.10 (First Supplemental Indenture, 23 Nov 2026), EX-19.1, EX-21.1, EX-23.1, EX-31.1, EX-31.2, EX-32.1; no EX-10, no lease, no guarantee. The only CleanSpark 8-K since 26 Sep (24 Nov, items 2.02 and 9.01) files only the results release. EDGAR full-text search for "Anviran", "Datacenter Lease" and "parent guarantee" hits only the 17 and 25 Sep 8-Ks. Script comment note 3 is out of date. The 10-K does not name Meta; it says "a subsidiary of a leading global technology company". The tie to Meta stays on s1 and s4.

2. "The rung", last two sentences: "At Sandersville, the power now running bitcoin machines goes to the data centre when the lease begins. [s8] On that day, the bitcoin mining at Sandersville stops. [s8]"
   AMEND. The 10-Q did say this ("at which time the power will be diverted to the Sandersville AI Campus and bitcoin mining activity will cease"), but the 10-K now speaks of a "plan to phase out bitcoin mining operations at Sandersville" and says "existing bitcoin mining operations at that site would cease by February 2028." The lease starts in phases: "with phased lease commencement expected from November 2027 through March 2028."
   Say instead: "At Sandersville, the power now running bitcoin machines goes to the data centre. [s8] By February 2028, the bitcoin mining there stops. [s16]" The card THE MINING STOPS. can stand.

3. "The rung", line: "It spent 31.08 billion on capital, and expects to spend 130 to 145 billion this year. [s13]"
   AMEND (stale tense). On 21 Oct Meta gave a range "of $135-145 billion, narrowed from our prior outlook of $130-145 billion."
   Say instead, keeping the quarter-to-June frame: "It spent 31.08 billion on capital, and in July expected 130 to 145 billion this year. [s13]" Or update: "...and now expects 135 to 145 billion this year. [s18]"

4. "The miner", line: "It has one data centre lease, its quarterly report says. This is it. [s8]"
   AMEND. In the parts of the 10-Q I could open, it names only "the Sandersville Lease" and speaks of "any future data center projects"; I could not find it saying "one". The 10-K describes a single lessor data-centre lease: "In July 2026, the Company entered into a 20-year lease agreement as lessor for a data center in Georgia".
   Say instead: "Its annual report describes one data centre lease. This is it. [s16]"

5. "Who is on the hook", line: "CleanSpark's quarterly report says a third party leads the development. [s8]"
   AMEND (word). The 10-Q's words: "dependence on the performance of a third party to lead the construction of the Sandersville project."
   Say instead: "CleanSpark's quarterly report says a third party leads the construction. [s8]"

6. Cold open, line: "It is Meta's rent, on a data centre due to open in late 2027. [s8, s1]"
   AMEND (citation only). The parts of s8 I could open give no date. The FY2026 results give it: "Construction progress remains on time and on track to meet first planned data hall in November 2027."
   Say instead: "It is Meta's rent, on a data centre due to open in late 2027. [s17, s1]"

New sources, in the script's format:
- s16 | CleanSpark, Form 10-K | Annual report for the fiscal year ended 30 September 2026 | 2026-11-24 | https://www.sec.gov/Archives/edgar/data/827876/000119312526476040/clsk-20260930.htm
- s17 | CleanSpark, Form 8-K, Exhibit 99.1 | CleanSpark Reports Fiscal Fourth Quarter and Full Year 2026 Financial and Operating Results | 2026-11-24 | https://www.sec.gov/Archives/edgar/data/827876/000119312526475677/clsk-ex99_1.htm
- s18 | Meta Platforms, Form 8-K, Exhibit 99.1 | Meta Reports Third Quarter 2026 Results | 2026-10-21 | https://www.sec.gov/Archives/edgar/data/1326801/000162828026066700/meta-09302026xexhibit991.htm
- s19 | Applied Digital, Form 8-K, Exhibit 99.1 | Applied Digital Announces Pricing of $1.49 Billion of Senior Secured Notes to Fund a data center at Delta Forge 1 | 2026-12-08 | https://www.sec.gov/Archives/edgar/data/1144879/000149315226055870/ex99-1.htm
- s20 | Fortune (Mia Osmonbekov) | How much does it take to build a data center for Meta? One developer is issuing $1.49 billion in debt | 2026-12-10 | https://fortune.com/2026/12/10/meta-ai-data-center-developer-louisiana-debt/

## Newer facts worth a line

- Meta does not guarantee the notes. 10-K (s16): "The 2031 Notes are not guaranteed by CleanSpark, Inc., or by the Sandersville Tenant (as defined below), its parent company, or their affiliates." Follows "The guarantee is limited. [s4]": "It covers the rent. It does not cover the notes. [s16]"
- Completion guarantee is uncapped and ends at full rent. 10-K: "The Company has provided an uncapped completion guarantee to the collateral agent" ... "is not a guarantee of the 2031 Notes, and terminates upon full rent commencement." Follows "If the notes run short, it funds whatever is needed to finish. [s3]": "That promise has no cap, and ends when the full rent starts. [s16]"
- The notes' cost to CleanSpark. 10-K: "The effective interest rate for the 2031 Notes was 8.61%", after "an original issue discount of $34,140, or 1.5% of par, and offering and issuance costs of $34,169" (thousands). This is the issuer's cost including fees, not the buyers' yield. Could follow the Bloomberg 8.25% line: "Counting the discount and fees, CleanSpark's annual report puts its cost at 8.61%. [s16]"
- Full fiscal year. s17: "Total revenue of $120.9 million and $576.5 million for the fourth quarter and full year"; only line "Bitcoin mining revenue, net"; fiscal-year "net loss of ($987.1) million"; fourth quarter "Net income of $9.8 million". Follows "It lost 239.8 million dollars in the quarter, and 996.9 million over nine months. [s5]": "Over the full year to September, it lost 987.1 million. [s17]" (The quarter to September was a small profit, so the film should not imply losses continued past June.)
- Year-end holdings. s17: cash and cash equivalents 204,759 (thousand); "Held 13,530 bitcoin, including collateral, at fiscal year-end", "a total value of $1.1 billion". Could replace the 30 June over card if the film wants the latest figures. The 10-K adds: "1,665 bitcoin were posted as collateral" for the Two Prime line, with 90,000 (thousand) drawn.
- Impairment. 10-K: "Impairment testing of the affected Sandersville asset group resulted in an impairment charge of $154,037" (thousands, about 154.0 million). Could follow the mining-stops line.
- Construction. s17: "on time and on track to meet first planned data hall in November 2027". 10-K: "phased lease commencement expected from November 2027 through March 2028."
- No second lease, no new notes. s17 names only the Sandersville lease; the only new debt in the 10-K's subsequent events is "a $13,020 secured mortgage loan with Western Alliance Bank" (Norcross, Georgia, 2 Nov 2026). The First Supplemental Indenture of 23 Nov 2026 (10-K ex4.10) adds CSRE Properties Sandersville as a party, carries no new dollar figure, and does not mention Meta or the lease.
- Meta Q3 (s18): "Capital expenditures, including principal payments on finance leases, were $34.91 billion"; "free cash flow was negative $2.12 billion"; balance sheet long-term debt $80,922 million at 30 Sep 2026. Could follow the 784 million line: "In the quarter to September, its free cash flow was minus 2.12 billion. [s18]"
- Market. Applied Digital priced "$1.49 billion" of "8.500% senior secured notes due 2031" "at an issue price of 95.607%" on 8 Dec 2026 (s19; the release names no tenant). Fortune (s20) reports the campus is leased to a Meta subsidiary and that "despite Meta guaranteeing its subsidiary Crossers LLC's payments," Fitch gave a preliminary BB-; and "About $37 billion of the roughly $80 billion in U.S. data center bonds sold this year through mid-October was rated junk" (a Forbes analysis of FactSet data, as Fortune reports it). Could follow "Morgan Stanley helped sell all three": "In December, another Meta-leased data centre borrowed at 8.5%, to 2031. [s19, s20]"
- Rating. Still none usable. fitchratings.com refused my agent; EDGAR full-text search for "Fitch" in CleanSpark filings since July hits only the indenture (s4); "Moody's" hits nothing; the 10-K discloses no rating. Script note 2 stands.
- Anthropic flag for the owner: Bisnow's headline (8 Dec 2026, Dan Rabb) reads "Data Center Developers Return To Junk Bond Market To Fund Projects For Meta, Anthropic". Left out; not used.

## Every line checked

| Script line | Verdict | The source's own words | URL |
|---|---|---|---|
| Hook and thumb3: "took in 138.0 million dollars last quarter" / "$138M" | stands | "Total revenue ... $138.0 million"; one line, "Bitcoin mining revenue, net" 138,006 | s5 https://www.sec.gov/Archives/edgar/data/827876/000119312526337999/clsk-ex99_1.htm |
| Over: "$138.0M, APRIL TO JUNE 2026, ALL OF IT BITCOIN" and "all of it from mining bitcoin" | stands | Only revenue line is "Bitcoin mining revenue, net"; 10-Q statement of operations the same | s5; s8 https://www.sec.gov/Archives/edgar/data/827876/000119312526338382/clsk-20260630.htm |
| "on a data centre due to open in late 2027 [s8, s1]" | amend (cite) | s8 parts opened give no date; s17: "on track to meet first planned data hall in November 2027" | s17 |
| "mined bitcoin at Sandersville since 2022 [s7, s8]" | could not open (s8 part) | Not in the 10-Q notes I could open; s7 is the colleague's | s8 R pages |
| "about 122 acres of newly bought land, next to the mine [s4, s8]" | stands (s8 part) | "newly acquired land located adjacent to the Company's Sandersville, Georgia campus" | https://www.sec.gov/Archives/edgar/data/827876/000119312526338382/R24.htm |
| "Two five-year extensions ... 11.6 billion [s7, s8]" | stands (s8 part) | "with two five-year extension options" (11.6 billion is s7's) | R24 above |
| "In August, CleanSpark said its equity in the project was fully funded" and over "FULLY FUNDED" | stands | "Anticipated equity portion of Sandersville project has been fully funded." | s5 |
| Ladder over: "8.625% · 9.25% · 9.75%, SOFTBANK, PRICED IN NEW YORK, 23 SEP, NO COLLATERAL" | stands, with a caveat | Release dated "September 24, 2026"; coupons 8.625%, 9.250%, 9.750%; Collateral "None"; Guarantee "None"; no pricing date given. Reuters: "Books close at noon New York time on Wednesday" (23 Sep). The 23 Sep New York pricing is inferred from those two. | s11 https://group.softbank/en/news/press/20260924 ; s15 https://www.zawya.com/en/capital-markets/softbank-takes-orders-for-10bln-in-bonds-to-fund-openai-investment-term-sheet-shows-1136200 |
| Chart rows "SoftBank, 7.5 / 5.5 / 3.5 years, BB+, no collateral" | stands | Terms 3.5, 5.5, 7.5 years; "BB+" from S&P Global Ratings Japan and Fitch Ratings Japan | s11 |
| Chart row and line "US Treasury, 7 years=5.05", "Seven-year Treasuries yielded 5.05% that day" | stands | 09/23/2026, 7 Yr 5.05 (24 Sep was 5.10) | s12 https://home.treasury.gov/resource-center/data-chart-center/interest-rates/daily-treasury-rates.csv/2026/all?type=daily_treasury_yield_curve&field_tdr_date_value=2026&page&_format=csv |
| Chart note "CLEANSPARK PRICED 18 SEP, THE REST 23 SEP" | stands | as above. Script comment note 1 says "SoftBank and the Treasury rung are 24 Sep"; that comment, not voiced, disagrees with the chart and should read 23 Sep | s11, s12, s15 |
| "CleanSpark's notes, priced five days earlier" | stands | 18 to 23 Sep is five days | s2, s15 |
| "That is still below SoftBank's shortest note" (8.25% vs 8.625%) | stands (s11 part) | shortest note 8.625% | s11 |
| Fig "4.550%, META, $3B OF NOTES DUE 2031, SOLD 30 APR 2026" and "In April, it sold 3 billion dollars of its own notes due 2031, at 4.550%" | stands | "Trade Date: April 30, 2026"; "$3,000,000,000"; "4.550%"; maturity "May 15, 2031" | s10 https://www.sec.gov/Archives/edgar/data/1326801/000119312526197902/d148113dfwp.htm |
| "Five-year Treasuries yielded 4.02% that day, and 4.86% on the day CleanSpark priced" | stands | 04/30/2026, 5 Yr 4.02; 09/18/2026, 5 Yr 4.86 (term sheet benchmark yield 4.023%) | s12, s10 |
| "Meta's notes are rated double-A-minus by S&P" | stands | "AA- (Standard & Poor's Ratings Services)"; also "Aa3 (Moody's Investors Service, Inc.)" | s10 |
| "Morgan Stanley helped sell all three [s3, s10, s11]" | stands (s10, s11 parts) | s10: Joint Book-Running Managers Citigroup Global Markets Inc. and "Morgan Stanley & Co. LLC"; s11: Morgan Stanley among four Joint Global Coordinators. s3 is the colleague's. | s10, s11 |
| "a third party leads the development [s8]" | amend | "dependence on the performance of a third party to lead the construction of the Sandersville project" | s8 |
| "Miss them, and the rent can be cut or the lease ended [s6, s8]" | could not open (s8 part) | 10-Q parts opened say only "our ability to timely achieve the Sandersville Lease milestones"; remedies not found there | s8 |
| "Neither the lease nor the guarantee is among CleanSpark's filings, so the limit is not public [s3, s8]" | wrong (as of 24 Nov) | 10-K: "subject to a cap equal to the remaining unpaid base rent and operating expenses." Lease and guarantee still not exhibits (filing index: EX-4.1, EX-4.10, EX-19.1, EX-21.1, EX-23.1, EX-31.1, EX-31.2, EX-32.1) | https://www.sec.gov/Archives/edgar/data/827876/000119312526476040/R20.htm ; https://www.sec.gov/Archives/edgar/data/827876/000119312526476040/0001193125-26-476040-index.html |
| Over "-30.5%" and "138.0 million dollars, down 30.5% in a year" | stands | "a year-over-year decrease of $60.6 million, or 30.5%, from $198.6 million" | s5 |
| "It lost 239.8 million dollars in the quarter, and 996.9 million over nine months" | stands | "Net loss for the three months ended June 30, 2026, was ($239.8 million)"; nine-month net loss (996,896) | s5 |
| "It has one data centre lease, its quarterly report says" | amend | 10-Q (parts opened) names only "the Sandersville Lease"; 10-K: "entered into a 20-year lease agreement as lessor for a data center in Georgia" | R24 above; https://www.sec.gov/Archives/edgar/data/827876/000119312526476040/R10.htm |
| Quote card: "Despite currently challenging bitcoin mining economics, we have a portfolio of scarce, grid-connected power assets", GARY VECCHIARELLI, PRESIDENT AND CFO, 6 AUG 2026 | stands | verbatim; continues "and multiple pathways to commercialization..."; attributed to "President and CFO" | s5 |
| Over "$202.6M CASH · $814.9M BITCOIN, 30 JUNE 2026" and "some of it posted as collateral" | stands | Cash and cash equivalents 202,601; "total HODL value was $814.9 million, consisting of current bitcoin, non-current bitcoin, and bitcoin held by counterparties related to collateral arrangements"; 10-Q: "Receivable from bitcoin collateral related to 1,719 bitcoin with a fair value of $100,607" | s5; https://www.sec.gov/Archives/edgar/data/827876/000119312526338382/R13.htm |
| "650 million dollars in notes due 2030 and 1.15 billion due 2032, both at 0%" | stands | "$650,000 aggregate principal amount of 0% convertible senior notes due 2030"; "$1,150,000 aggregate principal amount of 0% convertible senior notes due 2032" (thousands) | https://www.sec.gov/Archives/edgar/data/827876/000119312526338382/R17.htm |
| "Both are convertible: their lenders took the chance of shares instead of interest" | stands | both are "0% convertible senior notes" | R17 above |
| "about 460 million dollars of the second on buying back its own shares" | stands | 2032 notes: about $460,000 (thousands) of proceeds used to repurchase common stock; 10-K repeats it | R17 above; https://www.sec.gov/Archives/edgar/data/827876/000119312526476040/R20.htm |
| "Meta took in 60.80 billion dollars, more than 440 times" | stands | "Revenue was $60.80 billion"; 60.80 / 0.138 = 440.6 | s13 https://www.sec.gov/Archives/edgar/data/1326801/000162828026050596/meta-06302026xexhibit991.htm |
| "It spent 31.08 billion on capital, and expects to spend 130 to 145 billion this year" | amend (tense) | s13: "Capital expenditures, including principal payments on finance leases, were $31.08 billion"; "in the range of $130-145 billion". s18: "in the range of $135-145 billion, narrowed from our prior outlook of $130-145 billion" | s13; s18 |
| "Its long-term debt was 83.66 billion" | stands (as of 30 June) | "Long-term debt was $83.66 billion as of June 30, 2026." (30 Sep: 80,922 million) | s13; s18 |
| Fig "$784M, META FREE CASH FLOW, APRIL TO JUNE 2026" and line | stands | "free cash flow was $784 million" | s13 |
| "the power now running bitcoin machines goes to the data centre when the lease begins [s8]" | amend | s8: "The Company will continue to utilize the current Sandersville site for bitcoin mining until the lease commencement date, at which time the power will be diverted to the Sandersville AI Campus"; 10-K: "plan to phase out bitcoin mining operations at Sandersville"; "phased lease commencement expected from November 2027 through March 2028" | R24 above; https://www.sec.gov/Archives/edgar/data/827876/000119312526476040/R17.htm |
| "On that day, the bitcoin mining at Sandersville stops [s8]" | amend | 10-K: "existing bitcoin mining operations at that site would cease by February 2028." | 10-K R17 above |
| "A bitcoin miner with 138.0 million dollars of quarterly revenue pays 7.875%, a rung below SoftBank [s5, s2, s11]" | stands (s5, s11 parts) | as above | s5, s11 |
| Has mining at Sandersville already stopped? | no evidence it has | 10-K: operations "would cease by February 2028" | 10-K R17 |

## Not yet opened

- s8 main text beyond the financial statements (MD&A, risk factors): my fetch tool stops at about 46,000 characters, so I could not test "since 2022", the remedies for missed deadlines, or the word "one" in the 10-Q directly. EDGAR full-text phrase searches ("one data center lease", "single data center", "our first data center lease", "single tenant") found nothing.
- 10-K main document's exhibit index text (same length limit). The filing index page, read in full, lists no EX-10 and no lease or guarantee.
- 10-K EX-4.1 (not opened; probably the description of securities).
- Fitch's own release: fitchratings.com refused my agent.
