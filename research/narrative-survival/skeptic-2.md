# Lane 2 (emotion, sharing and social learning): skeptic check

Checked file: /home/user/aedificare/research/narrative-survival/lane-2.md
Checked: 2026-12-19

General note on access: the researcher reported that the UCLA Heath et al. PDF, the Berger & Milkman PDF and the UBC Muthukrishna et al. PDF "returned compressed binary streams that could not be read as text". All three open and render page by page when the saved PDF is read as a PDF rather than as text. No wall was involved, and nothing was worked around. Three of the six verdicts below change because of what those PDFs say. The version of record of the 2025 PNAS Nexus paper (academic.oup.com, reached via doi.org) was also open, and it settles 2.4 the other way from the researcher.

No characterisation of Anthropic appears in this lane.

---

## 2.1. Heath, Bell and Sternberg (2001): disgust raised pass-along ratings and web distribution, with perceived truth controlled
Researcher's verdict: overstated
My verdict: **overturned** (the claim holds, with one scope note)

Source read: author's manuscript dated April 2001, https://bec.ucla.edu/wp-content/uploads/sites/108/archive/papers/Heath_Emotional_Selection.pdf (52 pp., read as PDF pages). The version of record is JPSP 81(6), 1028-1041, DOI 10.1037/0022-3514.81.6.1028. Its published abstract, as reported in search results, describes Study 3 the same way.

Deciding quotes (manuscript):
- Study 3 method, p. 30: "Informational. We also controlled for informational selection using the ratings from our raters in Study 1 for each of the stories in the database."
- Study 3 results, pp. 30-31: "The regressions on the right predict web site popularity: the actual number of web sites that choose to catalogue a particular legend. The disgust motif scale is a good predictor of web site popularity. In Regression 6, which controls for other informational and emotional factors, the effect of disgust is significant (β = .37, p < .01), and the other variables fail to reach significance. In this regression, for every additional motif included in a story, the chance of being catalogued on an additional web site goes up by about 20%."
- Table 6, p. 51 ("Study 3. OLS Regressions to Predict Pass Along and Popularity on Web Sites among N=76 Legends"): column (6), DV = Web Site Popularity, includes "Plausible (could + actual)" (-.08) alongside "Disgust Motif Scale" (.37**).
- Study 1, p. 20: "the ratings of whether a story actually occurred and could occur were highly correlated (r = .89) so we averaged these into a measure of 'plausibility'". Table 1, Regression 4: Disgust .27**, with Plausible (actual + could) .34*.

Why the researcher's verdict fails: the researcher said the truth control "is reported for the pass-along study, not the web-distribution one". It is reported for both. Study 3's web-distribution regression (Table 6, Regression 6) includes the plausibility rating, which combines "actually occurred" and "could occur". The researcher's verdict rested on a search-result summary. The paper itself was readable.

Scope note: in Study 3 the predictor is a count of disgust motifs coded by the authors, not raters' felt disgust. "Perceived truth" in both studies is the plausibility composite (actually occurred + could occur), not a pure truth rating. The manuscript is an April 2001 author copy. Table values in the published version were not checked against it.

Page should say: In a 2001 JPSP paper, Heath, Bell and Sternberg found that urban legends rated as more disgusting got higher pass-along ratings (Study 1), and that legends containing more disgust motifs appeared on more urban-legend websites (Study 3). In both studies, raters' judgements of whether the story was true or could happen were controlled.

---

## 2.2. Berger and Milkman (2012, JMR): high-arousal emotions (awe, anger, anxiety) increased NYT article sharing; sadness decreased it
Researcher's verdict: holds
My verdict: **amended**

Source read: Berger & Milkman, "What Makes Online Content Viral?", JMR (Ahead of Print copy, DOI 10.1509/jmr.10.0353; published 49(2), 192-205), https://jonahberger.com/wp-content/uploads/2013/02/ViralityB.pdf (read as PDF pages). The same text is at https://faculty.wharton.upenn.edu/wp-content/uploads/2011/11/Virality.pdf.

Deciding quotes:
- Abstract: "Using a unique data set of all the New York Times articles published over a three-month period, the authors examine how emotion shapes virality. ... Content that evokes high-arousal positive (awe) or negative (anger or anxiety) emotions is more viral. Content that evokes low-arousal, or deactivating, emotions (e.g., sadness) is less viral."
- Data, p. 3: "We collected information about all New York Times articles that appeared on the newspaper's home page (www.nytimes.com) between August 30 and November 30, 2008 (6956 articles)."
- p. 3: "Given the overwhelming number of articles in our data set, we selected a random subsample for coding (n = 2566)."
- Table 4 title, p. 7: "An article's likelihood of making the New York Times' most e-mailed list as a function of its content characteristics". Sadness coefficient: -.19*** (Model 3), -.17* (Model 4, primary specification), -.12† (Model 5, with section dummies; † = significant at the 10% level), -.16* (Model 6, coded articles only).

Why amended: the direction and the emotion list hold on the paper itself. Three things need correcting.
1. "Sharing" is measured as whether an article made the NYT most-e-mailed list (a 0/1 outcome in a logistic regression), not as a count of shares.
2. The researcher's sadness quote from Scientific American ("reduced readers' reported likelihood of sharing a story") describes the authors' lab experiments, not the NYT field data. The Scientific American page (https://www.scientificamerican.com/article/the-secret-to-online-success-what-makes-content-go-viral/, Rees-Jones, Milkman & Berger, 14 April 2015) sets that sentence in the follow-up experiments. It cannot support the NYT claim.
3. The researcher's note that "the JMR count was not confirmed" can be closed: the count is 6,956.

The sadness effect is only marginal (p < .10) in the model with section dummies.

Page should say: Berger and Milkman (2012, JMR) found that New York Times articles evoking more awe, anger or anxiety (high-arousal emotions) were more likely to make the paper's most-e-mailed list. Articles evoking more sadness (a low-arousal emotion) were less likely to. The sample was 6,956 articles published August-November 2008, with emotions hand-coded on 2,566 of them.

---

## 2.3. Brady et al. (2017, PNAS): each moral-emotional word raised expected retweets about 20% (IRR 1.20) across 563,312 tweets
Researcher's verdict: holds
My verdict: **upheld**

Source: https://pmc.ncbi.nlm.nih.gov/articles/PMC5514704

Deciding quotes: Abstract: "about three polarizing moral/political issues (n = 563,312)"; "the presence of moral-emotional words in messages increased their diffusion by a factor of 20%". Results: gun control "adding a single moral-emotional word to a given tweet increased its expected retweet rate by 19%" (IRR = 1.19); same-sex marriage "IRR = 1.17, P < 0.001, 95% CI = 1.09, 1.26"; climate change "IRR = 1.24, P < 0.001, 95% CI = 1.22, 1.27"; "mean IRR = 1.20, or a 20% increase in retweet rate per moral-emotional word added". Dependent variable: the number of times each message was retweeted.

The per-topic figures, the pooled mean, the unit and the model all match the researcher's file. The researcher's "true as" stands.

---

## 2.4. 2025 pre-registered replication (N = 849,266, IRR 1.17) and 27-study meta-analysis (N = 4,821,006, IRR 1.13, 95% CI 1.06-1.20)
Researcher's verdict: wrong
My verdict: **overturned** (the document's figures match the version of record)

Source read: William J. Brady, Steve Rathje, Laura K. Globig, Jay J. Van Bavel, "Estimating the effect size of moral contagion in online networks: A pre-registered replication and meta-analysis", PNAS Nexus 4(11), pgaf327. Received 16 October 2024, accepted 23 September 2025, published 14 October 2025. https://academic.oup.com/pnasnexus/article/doi/10.1093/pnasnexus/pgaf327/8285703 (reached via https://doi.org/10.1093/pnasnexus/pgaf327)

Deciding quotes (version of record):
- Abstract: "Here, we perform a large, pre-registered direct replication (N = 849,266) of Brady et al. ..."; "We also conduct a meta-analysis of all available data testing moral contagion (5 labs, 27 studies, N = 4,821,006)."; "The estimate of moral contagion in the available population is positive and significant (IRR = 1.13, 95% CI = [1.06, 1.20]), such that for each additional moral–emotional word in a post, the expected number of shares was 13% greater."; "The mean effect size of the pre-registered replication (IRR = 1.17) better estimated the population effect than the original study (IRR = 1.20)."
- Replication section: "The mean effect size across all datasets was IRR = 1.17."
- Meta-analysis section: "Results of the random effects model estimated an effect size of IRR = 1.13, 95% CI = (1.06, 1.20)".
- FLoRA Replication Atlas, https://forrt.org/flora-replication-atlas/doi/10.1073/pnas.1618923114/ : "(IRR = 1.13, 95% CI = [1.06, 1.20]", "read from the abstract", attributed to the 2025 PNAS Nexus paper.

Why the researcher's verdict fails: the researcher relied on the Kellogg faculty page, https://www.kellogg.northwestern.edu/faculty/research/detail/2025/estimating-the-effect-size-of-moral-contagion-in-online , which carries an earlier abstract (IRR = 1.12 [1.06, 1.19]; replication 1.15). The published PNAS Nexus abstract gives 1.13 [1.06, 1.20] and 1.17, exactly as the document states. The researcher said "I searched for 1.17 ... and found no source with that value". It is in the abstract and the Results of the version of record.

Caveat for the page: the published paper is internally inconsistent on the replication figure. Its meta-analysis section says "very close in size to our pre-registered replication study above (IRR = 1.15)", while the abstract and the replication Results say 1.17.

Page should say (the document's claim, with the paper named): A 2025 pre-registered replication by Brady, Rathje, Globig and Van Bavel (PNAS Nexus 4(11), N = 849,266) found a mean IRR of 1.17. Their meta-analysis of 27 studies from 5 labs (N = 4,821,006) estimated IRR 1.13 (95% CI 1.06 to 1.20). An earlier version of the abstract, still on the Kellogg faculty page, gave 1.15 and 1.12 (1.06 to 1.19).

---

## 2.5. Rathje, Van Bavel and van der Linden (2021, PNAS): out-group language 4.7x negative affect, 6.7x moral-emotional, +67% sharing odds per word
Researcher's verdict: overstated
My verdict: **amended** (the verdict label changes; the researcher's "true as" stands)

Source: https://pmc.ncbi.nlm.nih.gov/articles/PMC8256037/

Deciding quotes: Fig. 3 caption: "The effect size of political out-group language was 4.7 times as large as that of negative affect language." Abstract: "about 4.8 times as strong as that of negative affect language". Internal Meta-Analysis: "the average percent increase in shares of political out-group language was about 4.8 times as large"; "Across datasets, each political out-group word increased the odds of a retweet or share by about 67%" (exp(b) = 1.67). Study 1: "out-group language led to a 35 to 57% increase in diffusion per additional out-group word." Study 2: "an estimated 65 to 180% increase in the odds of being shared per out-group word across datasets."

Why amended: every number in the claim is on the page. "4.7" is the paper's own figure in the Fig. 3 caption, and it is lower than the headline 4.8, so the claim is not overstated. At most it cites the figure caption rather than the abstract. The label should be "holds (minor)", with a note that the abstract, the meta-analysis text and the Discussion give "about 4.8". The 4.8 and 6.7 multipliers compare average percent increases in shares, not odds ratios. The 67% is an odds increase.

Page should say: Out-group language had an effect about 4.8 times as strong as negative-affect language (4.7 in the paper's Fig. 3 caption) and about 6.7 times as strong as moral-emotional language. Each political out-group word raised the odds of a share by about 67%.

---

## 2.6. Muthukrishna et al. (2015): at an 80% majority, switching 59% with 2 options vs 99.95% with 6 (alpha 7 vs 17)
Researcher's verdict: could not settle
My verdict: **overturned** (the claim holds; the figures are in the paper)

Source read: Muthukrishna, Morgan, Henrich, "The when and who of social learning and conformist transmission", Evolution and Human Behavior (article in press 2015, DOI 10.1016/j.evolhumbehav.2015.05.004; published 37(1), 10-20, 2016). Read at https://www2.psych.ubc.ca/~henrich/pdfs/Muthukrishna,%20Morgan,%20Henrich%20(2015)%20-%20The%20when%20and%20who%20of%20social%20learning%20and%20conformist%20transmission.pdf (as PDF pages; the text is on p. 6).

Deciding quote (Section 4.1.2, "Conformist bias", p. 6): "To get a sense for what these two parameters are telling us, consider what happens when someone sees 80% of other people select an option. If there are 2 options (α = 7 and c = .75), the person has a 59% probability of changing their decision, but if there are 6 options (α = 17 and c = 0.35), the person has a 99.95% probability of changing their decision."

Why the researcher's verdict fails: the researcher's negative ("none of the readable text I could reach gives 59%, 99.95% ...") came from treating the PDF as unreadable. Read as a PDF, page 6 carries every figure in the claim.

Scope note: the 59% and 99.95% figures are illustrations computed from the fitted sigmoid parameters (α and inflection point c) for Experiment 1. That experiment was a longest-line task with 2 to 6 options, run with 74 usable UBC participant-pool participants. The figures are not observed switching rates. The document's "alpha 7 vs 17" matches; c = .75 vs .35 is the other fitted parameter.

Page should say: In Muthukrishna, Morgan and Henrich's experiments (Evolution and Human Behavior, online 2015), the fitted conformity curves imply the following. A person who sees 80% of others choose an option would switch to it with about 59% probability when there are 2 options (α = 7) and with 99.95% probability when there are 6 options (α = 17).

---

## Tally
- Upheld: 2.3
- Overturned: 2.1, 2.4, 2.6
- Amended: 2.2, 2.5

Overturned or amended: 5 of 6
