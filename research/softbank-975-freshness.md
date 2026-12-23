# Freshness check: softbank-975 (script read 26 Sep and 1 Oct 2026; checked 23 Dec 2026)

Scope: what has happened since 1 October 2026 that makes a narration sentence false, stale or misleading in January 2027. The September figures were not re-checked.

Access notes that apply throughout:
- SoftBank Group's Q2 FY2026 financial report PDF (financial-report_q2fy2026_01_en.pdf) and investor-finance presentation PDF (investor-finance_q2fy2026_01_en.pdf) are encrypted with a user password. WebFetch returned unreadable binary. Not worked round.
- The Q2 investor briefing page, the CFO highlights page and the Quartr summary were opened. The Quartr page is an older (Nov 2025) summary and was not used for figures.
- SoftBank Corp's ratings page (softbank.jp) is for SoftBank Corp, the telecom subsidiary, not the holding company. Not used for Group ratings.
- sec.gov EDGAR filing index pages opened. The main text of the 19 Nov 2026 SB Energy S-1/A (sbenergy-sx1a3.htm, about 15.5 MB) exceeds the fetch limit and was not read.

---

## 1a. "SoftBank's own gauge is its net debt against what its holdings are worth. At the end of June, that was 13.0%."
Verdict: overstated
Primary: SoftBank Group Corp., LTV / NAV page, figures as of 30 Sep 2026, published with Q2 FY2026 results on 10 Nov 2026. https://group.softbank/en/news/ir/20261110_1 (also https://group.softbank/en/ir/stock/sotp)
Read: 2026-12-23
Quote: "LTV = Net debt / Equity value of holdings" ; "LTV (Loan to Value) *2 | 15.9 %" ; "Unless otherwise stated, calculations are based on data as of September 30, 2026."
True as: "SoftBank's own gauge is its net debt against what its holdings are worth. At the end of September, that was 15.9%."
Notes: The 13.0% June figure is still true for June, but the narration gives it as the latest reading and it is now a quarter old. The same page gives net debt 11.30 trillion yen and equity value of holdings 71.14 trillion yen (after adjusting asset-backed financing), both as of 30 Sep 2026. Secondary reports (not used as figures) describe a post-quarter pro forma with prices at 9 Nov, giving a lower NAV and an analyst estimate of LTV near 20%; that is not a company figure. The page's policy threshold is LTV below 25% in normal conditions, 35% upper threshold, so the script's 25% ceiling remains correct. The Q2 briefing and CFO highlights pages were opened as landing pages only (no figures).

## 1b. "By SoftBank's own count, net of margin loans, Arm alone was 49.9 trillion yen of its 83.1 trillion in holdings." and "By the fifth of August, SoftBank's own pro forma had Arm at 36.8 trillion."
Verdict: overstated
Primary: SoftBank Group Corp., LTV / Arm page, as of 30 Sep 2026, 10 Nov 2026. https://group.softbank/en/ir/stock/sotp
Read: 2026-12-23
Quote: "Arm (adjusted)": "Arm" 42.06 ; "Adjustment on asset-backed finance" -3.90 ; adjusted total 38.16 (trillions of yen; "Unless otherwise stated, calculations are based on data as of September 30, 2026."). Also "Equity value of holdings" 71.14 trillion yen "(after adjusting asset-backed financing)".
True as: "By SoftBank's own count, at the end of June, Arm was 49.9 trillion yen of its 83.1 trillion in holdings, net of margin loans. At the end of September, after adjusting for asset-backed finance, Arm was 38.16 trillion yen of 71.14 trillion."
Notes: Two things have moved. (a) Arm's adjusted value at 30 Sep is 38.16 trillion yen, down from 49.9 trillion in June. The Q2 page labels the adjustment "asset-backed finance", not "margin loans"; the June and September adjustments may not be the same definition, so the two should not be presented as one series without checking the Q1 wording. (b) The 36.8 trillion "pro forma, 5 Aug" figure is superseded by the 30 Sep figure. The 5 Aug sentence is still true as a dated statement but is no longer the current number. The June 83.1 trillion total was not re-read on the Q2 page.

## 1c. "…for about 13% of the company." and "SoftBank had put in 64.6 billion dollars in all" (OpenAI stake and total invested)
Verdict: could not settle (the November figure); holds as of 1 Oct 2026 per the 1 Oct release already in the sources
Primary: SoftBank Group Corp., "Execution of Follow-on Investment (Third Tranche) in OpenAI", 1 Oct 2026. https://group.softbank/en/news/press/20261001 (source s20; not re-opened today)
Read: 2026-12-23
Quote: not re-read today. Secondary reports repeating the 1 Oct release give a $64.6 billion total and an "about 13%" stake.
True as: unchanged from 1 Oct as far as found; no later primary restates it.
Notes: The Q2 FY2026 IR landing page and CFO highlights page give no OpenAI stake or total-invested figure. The Q2 report PDF and presentation PDF, where the Q2 OpenAI figures would sit, are password-protected and were not opened. Search found no figure for OpenAI stake or total invested dated after 1 Oct 2026. Could not confirm whether the November results restated 13% or 64.6bn. The LTV page footnote (j) refers to "the outstanding balance of the loan using OpenAI shares held by SVF2 and guaranteed by SBG", with no amount.

## 2. Has SoftBank sold more bonds or taken new loans since 1 October (dollar, euro or yen retail)? Any rating change by S&P, Fitch or JCR?
Verdict: could not settle (no new bond, loan or rating change found in searches; agency pages not opened)
Primary for the notes' ratings as at issue: SoftBank Group Corp., "Issuance of Foreign Currency-Denominated Senior Notes", 24 Sep 2026. https://group.softbank/en/news/press/20260924 (s1)
Read: 2026-12-23
Quote: "BB+ (S&P Global Ratings Japan Inc.) and BB+ (Fitch Ratings Japan Limited)" (row "14. Ratings", in both the USD and EUR note tables).
True as: the notes were rated BB+ by S&P and Fitch when issued on 24 Sep; no change found since.
Notes: Bonds and loans: searches "SoftBank Group bonds issuance loan October November December 2026" found no SoftBank issuance or loan dated after 1 Oct. The only late item was a 9 Dec 2026 Bloomberg report of a record spread on SoftBank's dollar perpetual subordinated bonds (secondary; paywall not opened). Earlier 2026 deals were before 1 Oct (April 16 USD/EUR, 8.5% 10-year; May 25 yen ¥260bn guidance for a 5 June pricing). Not checked: SoftBank's full bond list or the TSE/EDINET filings for loans. Ratings: search "SoftBank Group S&P Global Ratings rating action December 2026" found no Dec 2026 action. Secondary, not opened: S&P lowered SoftBank Group's outlook to negative from stable in early March 2026 and affirmed BB+; JCR changed its outlook on the A issuer rating to negative on 30 Mar 2026 and affirmed the A rating on 30 Apr 2026; Moody's issued an unsolicited review on 28 Aug 2026 (SoftBank says it is rated only by S&P and JCR, group.softbank/en/news/press/20260828_0, not opened). An outlook change is not a rating change, and the script does not mention it. The script's "S&P and Fitch rate these notes double-B-plus" is correct as at 24 Sep. Could not open S&P's or Fitch's own rating pages. The SoftBank Corp ratings page (dated 15 Dec 2026) lists S&P BBB and Fitch BBB+ for SoftBank Corp, the telecom subsidiary, and must not be used for the holding company.

## 3. OpenAI's listing: "I would say not 2026." Has OpenAI filed, announced a date, or raised money at a new valuation since?
Verdict: overstated (no later filing date, listing date or new valuation found; but the narration omits OpenAI's June confidential S-1 submission)
Primary: OpenAI, post dated 8 June 2026, "openai-submits-confidential-s-1". https://openai.com/index/openai-submits-confidential-s-1/
Read: 2026-12-23
Quote: "We recently submitted a confidential S-1." ; "We have not decided on timing yet; it may be a while because there are things we want to do" ; "But it's a complicated set of tradeoffs and this gives us the option to go public sooner if that ends up being best."
True as: "OpenAI submitted a confidential draft S-1 to the SEC in June 2026 and has said it has not decided on timing. In September, Sam Altman told Fortune 'I would say not 2026.'"
Notes: (a) No public S-1, listing date or pricing found after 1 Oct 2026. (b) Latest funding round found: $122bn at $852bn post-money, announced 31 Mar 2026 (secondary: Yahoo Finance, Builtin); no later round or new valuation found. (c) A October Reuters report (secondary, not opened) says the CFO is targeting a 2027 listing; an Altman remark at a November event ("to be a public company at some point") appears only in secondary sites. Searches: "OpenAI IPO filing confidential S-1 listing date valuation funding round December 2026"; "OpenAI raises funding valuation December 2026"; "OpenAI IPO timing Altman news November 2026". The Fortune September article was not re-opened today; the quote is as the script already has it. The issue is the "leaves it there" framing, since the chapter does not mention the June confidential filing.

## 4. SB Energy: "has delayed its listing"; "has no data centre capacity in operation yet"; Ohio leases, Nvidia guaranty, OpenAI warrants
Verdict: could not settle (the listing delay is supported by Oct 2026 reports; a 19 Nov 2026 S-1/A exists and its text was not read)
Primary: SB Energy, Inc., Form S-1/A filed 19 Nov 2026, accession 0001628280-26-075026. Index: https://www.sec.gov/Archives/edgar/data/2133037/000162828026075026/ ; main document sbenergy-sx1a3.htm (not readable: exceeds the fetch size limit). EDGAR company list shows: S-1/A 2026-11-19; S-1/A 2026-09-21 (the script's s9, accession 0001628280-26-062846); S-1/A 2026-09-04; S-1 2026-09-01; DRS/A 2026-07-22; DRS/A 2026-06-23; DRS 2026-05-22.
Read: 2026-12-23
Quote: none verbatim from the Nov amendment (could not open). Secondary: The Information, 22 Oct 2026 (paywall, not opened): SB Energy "considers waiting December or later" to go public; Renaissance Capital profile shows "Filed, US Offering, Nasdaq: SBE", price range n/a, latest filing 09/01/2026 (cache may be stale).
True as: "has delayed its listing" is supported by Oct 2026 reports of a delayed US$5bn launch; no listing found. "has no data centre capacity in operation yet" rests on Oct secondary reports that none of the data centres is operating; not checked against the November text.
Notes: Cannot say whether the 19 Nov amendment changed the Ohio (PORTS-Pike, Pike County) leases, the Nvidia residual value guaranty (secondary: about 4.25 GW-IT, $105bn aggregate guaranteed value), or the OpenAI warrants (secondary: about $5.5bn valued). The Sept S-1/A exhibit index lists the PORTS-Pike lease and residual value guaranty forms, some "to be filed by amendment". Searches: "SB Energy S-1 amendment IPO Pike County Ohio OpenAI lease Nvidia residual value guaranty"; "SB Energy amended S-1 November 19 2026 IPO price range Nasdaq SBE"; "SB Energy IPO delayed OR postponed listing 2026 PORTS-Pike OpenAI". advisorperspectives.com returned 403 and was not retried. Next step: read the 19 Nov S-1/A text (the .txt or exhibits) through a route that is not capped by the fetch size limit.

## 5. The yen bond's tote bag: any change to shipping "late February 2027"?
Verdict: holds (no change found; scope note on "every buyer")
Primary: SoftBank Group Corp., "Determination of Terms and Conditions for the Issuance of the 70th Unsecured Straight Corporate Bond", 4 Sep 2026. https://group.softbank/en/news/press/20260904 (s5)
Read: 2026-12-23
Quote: "Shipping will begin sequentially in late February 2027." ; "SBG will present the "Otosan (Father of Shirato Family) Cheer Captain Side Pocket Tote Bag" to all purchasers" ; "of the Bond during the offering period." ; Terms table, "10. Offering period": "From September 7, 2026 to September 16, 2026"
True as: "The tote bags are due to start shipping in late February 2027." (no change found)
Notes: Search "SoftBank 70th unsecured bond tote bag Shirato shipping February 2027 bond gift" returned only the 4 Sep terms release and the 24 Aug issuance notice (https://group.softbank/en/news/press/20260824, not opened). No later SoftBank notice on the gift found. Scope point the narration does not carry: the gift is for purchasers during the offering period (7 to 16 Sep 2026), so "Every buyer of the yen bond will receive..." (in "Who pays: the savers") is broader than the release. Minimal rewording: "Every buyer of the yen bond during the offering period will receive..."

## 6. Has Reuters' "largest high-yield corporate bond sale on record" been beaten?
Verdict: holds (no later deal found; the record claim is attributed to Reuters citing LSEG)
Primary: Reuters (Anton Bridge), "SoftBank raises $11.1 billion in world's biggest high-yield corporate bond sale", 24 Sep 2026 (syndicated copy, source s7; the Reuters original was not opened today). Deal terms primary: SoftBank Group, 24 Sep 2026 (s1).
Read: 2026-12-23
Quote: from a search summary of the Reuters report (secondary, not verbatim): "surpassing French telecoms firm Numericable Group's $10.9 billion issuance in 2014, LSEG data showed."
True as: "Reuters, citing LSEG, called the 11.1 billion dollar total the largest high-yield corporate bond sale on record." Still the stated record as far as found.
Notes: Searches: "largest high-yield corporate bond sale on record 2026 record junk bond deal"; "high-yield bond sale record billion December 2026 surpasses SoftBank". No December 2026 deal beating it was found. This is "none found", not proof that none happened. The narration's attribution to Reuters citing LSEG is correct.

---

## Summary of verdicts
- holds: 2 (claim 5; claim 6)
- overstated: 3 (1a LTV June figure now stale; 1b Arm figures superseded; 3 June S-1 omitted)
- could not settle: 3 (1c OpenAI stake and total at Q2; 2 bonds/loans and ratings after 24 Sep; 4 SB Energy 19 Nov amendment text)
- wrong: 0
- not in source: 0
