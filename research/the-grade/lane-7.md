# Lane 7: "Risk and ability" (claims 37, 38, 39; 12; SAE levels)

Page: /home/user/aedificare/src/pages/the-grade.astro, section 07 "Risk and ability" (line 298) and section 01 "Not a driving level" (line 160). Sample numbering: /home/user/aedificare/research/the-grade/SAMPLE.md.

## 37. "The EU AI Act sorts systems by harm."
Verdict: overstated
Primary: European Union, "Regulation (EU) 2024/1689 (Artificial Intelligence Act)", Official Journal (EUR-Lex consolidated text). https://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng
Read: 2026-12-23
Quote: "'risk' means the combination of the probability of an occurrence of harm and the severity of that harm." (Article 3, point (2))
Quote: "The following AI practices shall be prohibited:" (Article 5, "Prohibited AI practices", para. 1)
Quote: "that AI system shall be considered to be high-risk where both of the following conditions are fulfilled:" (Article 6, "Classification rules for high-risk AI systems", para. 1)
Quote: "a clearly defined risk-based approach should be followed." (Recital 26)
True as: The EU AI Act sorts systems by risk, which it defines as the probability and severity of harm; its main tiers are prohibited practices (Article 5) and high-risk systems (Article 6).
Notes: "By harm" is a fair gloss on the Act's definition of risk, but the Act sorts by risk, and its own word for the sorting is "risk-based". The Act also has transparency obligations (Article 50) and general-purpose AI models with systemic risk (Article 51). I did not open Articles 50 or 51; the EUR-Lex fetch reached Articles 1 to 9 and the page is 442,840 characters, so the rest was beyond the fetch budget.

## 38. "Washington has no label at all."
Verdict: overstated
Primary: no AI-device label found. Searched: FCC U.S. Cyber Trust Mark (FCC notice and secondary reporting); NIST, FTC and federal AI bills (search results only, no full-text search of any filing).
Read: 2026-12-23
Quote: "The Cyber Trust Mark is the voluntary labeling program for consumer wireless Internet of Things (IoT) products." (FCC Public Safety and Homeland Security Bureau, Public Notice DA 26-834, 11 August 2026, https://docs.fcc.gov/public/attachments/DA-26-834A1.txt)
Quote: "Conditionally approved CLAs are not authorized by the Commission to approve the use of the FCC IoT Label." (same notice)
True as: Washington has no federal label for AI devices or AI PCs that I found. It does have a voluntary federal security label, the U.S. Cyber Trust Mark, for consumer wireless IoT products; it is about security, not AI.
Notes:
- The claim is a negative. I searched and did not find an AI-device, AI-PC, grade, rating or certification label from NIST, the FTC or the FCC. That is a search result, not a full-text search of any filing.
- The Cyber Trust Mark exists. The FCC's own page https://www.fcc.gov/CyberTrustMark returned HTTP 403 and was not read. The 11 Aug 2026 notice says conditionally approved administrators "are not authorized by the Commission to approve the use of the FCC IoT Label."
- Status conflict: a secondary report (Cooley, 10 Nov 2026, https://www.cooley.com/news/insight/2026/2026-11-10-fcc-advances-us-cyber-trust-mark-program) says the program "isn't yet on store shelves"; a German-language secondary report (borncity.com) says the label became available 3 June 2026. Not resolved; the FCC primary was not read for this.
- Secondary reporting says the program excludes personal computers, smartphones and routers. Not verified against the FCC text.
- Federal AI bills (AI Labeling Act of 2026, S. 4915; Protecting Consumers from Deceptive AI Act, H.R. 8893; AI Flaw Reporting and Security Enhancement Act, H.R. 9333; Senate NIST evaluation bills) were found in search results as introduced or pending, not enacted as far as the results showed. Not verified on congress.gov.
- Not searched in full: NIST and FTC websites; Energy Star; whether any product carried the Cyber Trust Mark by December 2026.
Smallest true rewording: "Washington has no label for AI devices. It has a voluntary security label for consumer wireless IoT products, the FCC's U.S. Cyber Trust Mark, which is about security, not AI."

## 39. "In the West, AI PC means whatever a chip vendor's NPU floor says it means."
Verdict: wrong
Primary: several, by owner. None is a chip vendor's floor alone. The most-cited floor is Microsoft's, an operating-system maker's.
Read: 2026-12-23
Quote (Microsoft, operating-system maker): "with an NPU capable of performing 40+ TOPS"; "16 GB DDR5/LPDDR5"; "256 GB SSD/UFS"; "devices with fewer than 16 GB of RAM or lower storage configurations are not Copilot+ PCs." Windows 11 specifications, https://www.microsoft.com/windows/windows-11-specifications?r=1#table1 (no date shown).
Quote (Microsoft, Copilot+ PC developer guide, updated 19 Aug 2026): "Copilot+ PCs are a new class of Windows 11 hardware powered by a high-performance Neural Processing Unit (NPU)... that can perform more than 40 trillion operations per second (TOPS)." https://learn.microsoft.com/en-us/windows/ai/npu-devices/
Quote (IDC, analyst): AI PC is "equipped with integrated AI acceleration capabilities designed to efficiently execute AI workloads locally." IDC definition page, https://www.idc.com/resource-center/definitions/what-are-genai-smartphones-and-ai-pcs/ (2026 copyright, no TOPS figure in the definition). IDC's 2026 brief reportedly splits by NPU speed (GenAI PCs 40+ TOPS, Basic AI PCs under 40); seen in secondary search excerpts only.
Quote (Gartner, analyst): per a search excerpt of its 2024 forecast release, Gartner defines an AI PC as one with "an embedded neural processing unit (NPU)," with no TOPS figure. Gartner's page returned HTTP 403 and was not read; the wording is not verified.
Quote (Canalys, analyst): per search excerpt only, a desktop or notebook with "dedicated silicon for AI tasks that run locally" with no TOPS threshold; Canalys says the definition may change. Canalys' own page not opened.
Quote (AMD, chip vendor): "AI-enabled PC" is "a PC that can run AI applications and has at least 40 TOPS" (product footnote, per search excerpt). A separate AMD consumer page, per search excerpt, describes an AI PC as "a laptop PC with a processor that includes a neural processing unit (NPU)." AMD's ai-pc-experiences page returned HTTP 503 and was not read.
Quote (Qualcomm, chip vendor): no formal definition found in search excerpts; Qualcomm says Snapdragon X Series laptops "are AI PCs" with "a dedicated Neural Processing Unit (NPU)" (search excerpt of its consumer AI page, not opened).
Quote (Intel, chip vendor): could not open. Intel's AI PC FAQ and "What is an AI PC?" newsroom page redirected to a corporate redirector host, which I did not follow. Secondary reporting (Tom's Hardware, TechSpot, Thurrott) says Intel and Microsoft co-defined the label in 2024 (NPU, CPU, GPU, Copilot support, and a Copilot key) and that Intel's own version drops the Copilot requirements.
True as: In the West "AI PC" has no single definition. Microsoft's Copilot+ PC requirement (40+ TOPS NPU, 16 GB RAM, 256 GB storage) is an operating-system maker's floor; chip vendors and analysts define AI PCs differently, some by NPU presence alone and some by 40 TOPS.
Notes: The claim's attribution is wrong: the 40 TOPS floor is Microsoft's and includes RAM and storage. Analysts (IDC, Gartner, Canalys) do not use a chip-vendor floor. Intel's definition was not read at the primary. Gartner, AMD and Canalys quotes are search excerpts, not opened pages.

## 12. "The standard was ten weeks old" on 17 July 2026 (launched 8 May 2026)
Verdict: holds
Primary: arithmetic on the page's own dates (8 May 2026 launch; 17 July 2026 first batch). Launch date is sample claim 4 and the first batch date is sample claim 11; neither is verified in this lane.
Read: 2026-12-23
Quote: "Products certified L3 in the first batch. 17 July 2026, World AI Conference, Shanghai. Seventeen companies. The standard was ten weeks old." (the-grade.astro, line 173)
True as: On 17 July 2026 the standard was exactly ten weeks (70 days) old, counting from 8 May 2026.
Notes: 8 May to 17 July is 23 days (rest of May from the 8th) + 30 (June) + 17 (July) = 70 days = 10 weeks. Holds on the page's dates; the 8 May launch needs checking in its own lane.

## SAE J3016: "SAE levels divide who is liable when a car crashes." (page, section "Not a driving level")
Verdict: could not open
Primary: SAE International, "Taxonomy and Definitions for Terms Related to Driving Automation Systems for On-Road Motor Vehicles", J3016. https://www.sae.org/standards/content/j3016_202104/ returned only a site header; https://sae.org/standards/content/j3016_201806/ also returned only a header. The CMU Koopman J3016 guide returned HTTP 503. SAE's text was not opened.
Read: 2026-12-23
Quote: could not open SAE's own words. Secondary sources (search excerpts; not SAE's text) report that the 2021 edition says "Be descriptive and informative rather than normative," and that levels are assigned by "the role each actor plays in the DDT and DDT fallback." Not verified against SAE.
True as (provisional, pending SAE's text): SAE's levels describe the driving role: who performs the dynamic driving task (sustained driving automation or the human) for a feature. They are not a liability allocation.
Notes: The page says the levels divide liability. Secondary sources describe them as dividing driving roles and as descriptive, not legal. Liability is a legal question; the search found commentary arguing existing law is insufficient to allocate liability when a driver shares control with automation (Widen and Koopman), which is commentary, not an SAE allocation. Under the rules, a sentence that the secondary sources contradict is not settled "wrong" until SAE's own text is read, so the verdict is "could not open."

## Summary of verdicts (this lane)
- 37: overstated
- 38: overstated (no AI-device label found; a voluntary federal IoT security label exists, its in-use status conflicting in secondary reports)
- 39: wrong
- 12: holds (arithmetic on the page's dates)
- SAE liability sentence: could not open (SAE text unreachable; secondary sources point against the sentence)
