# Narrative Survival framework: sample audit

The owner pasted "A Formal Scoring Framework for Multi-Retelling Narrative
Survival" (the NSSE) on 18 Dec 2026 and asked whether it was worth making
into a skill. No URLs came with it. Under the rule of 1 Nov 2026 (evidence
first, then a sample), 19 of its cited claims were sampled in three lanes,
each with a researcher and a skeptic, and its arithmetic was rebuilt in code.
Read 19 Dec 2026. Every quote, page and URL is in `lane-<n>.md` (the
researcher) and `skeptic-<n>.md` (the skeptic); the skeptic's verdict is the
one below unless the line says otherwise.

## The arithmetic (`nsse.mjs`, output in `nsse-output.txt`)

Sound. The master score is a weighted harmonic mean of four pillars (weights
.25, .30, .30, .15) under a compressibility gate, and every row of the
eleven-row table reproduces to three decimals; so do C* = 0.396, the
Dirichlet robustness check (mean Spearman .985) and the curvature sweep. One
real error: the paper writes P_chain(n) = q_fid^n, while every cell of its
table is W_post times q_fid^n. Smaller: the science crossing gives 1.096,
not 1.100; the parable's numbers imply E of about .82, not the .92 it shares
with karma; four cells of the four-regime table are a unit off in the third
decimal, which rounded inputs explain. **The finding that shapes the
skill**, and its limits: with the gate taken out and every other input left
as the model computes it (memorability after its interaction, the model's
own reach), a weighted harmonic mean ranks the eleven archetypes as the full
model does (Spearman .991, one swap), and so does a geometric mean (.991);
an arithmetic mean gives .982, and any mean on raw credibility, before the
evidence, drops to .955 or below. So the work is done by credibility taken
after the evidence, not by the choice of mean, and the memorability
interaction was never tested by removal. The skill's reach pillar ("a
subject a broad audience already cares about") is a new construct, not the
model's, which builds reach from a claim's elasticity and confirmed
universality; it borrows the weight and has no validation of its own.

## The claims

| # | Claim as the paper made it | Verdict | True as |
|---|---|---|---|
| 1.1 | Cowan 2001: about 4 chunks | holds | as written |
| 1.2 | Stubbersfield, Tehrani, Flynn 2017: emotion 41.6% of unique variance in recall, survival information 2.79%, F(1,38)=56.97 | amended | the figures are in the authors' pre-review copy; F(1,38) is the high-versus-low emotion ANOVA over 40 chains, and the 41.6% comes from a separate regression over 120 participants; emotion was two levels, not an intensity scale |
| 1.3 | Five-generation chains, Vanishing Hitchhiker v War of the Ghosts | holds | Ost, Udell, Dear, Zinken, Blank and Costall 2022, Memory 30(6) |
| 1.4 | Episodic beats thematic by 42% (39, 50, 38 by round) | amended | Aarøe and Petersen; round one's means and d = 0.48 are in the open appendix; 42% is the pooled ratio, and round two's 50% does not follow from the printed means |
| 1.5 | Suchow et al. 2015: exponent -1.66 | amended | the exponent holds; the study is an unpublished manuscript |
| 1.6 | 2026 corpus of 866 Pokémon, inverted U | amended | Suyama and Nakawake, PsyArXiv preprint, 25 Aug 2026; 866 were coded, fewer entered the popularity analysis; the preprint tests an LLM as a coder of these features and finds "LLMs are not ready to use coders", with "systematic over-attribution". **Flagged to the owner**: the model it tested is Claude (named as "Sonnet 4.6" and once as "claude-sonnet-5"), and the builder is an Anthropic model, so the finding is quoted as written and left for the owner to weigh (Decisions log, 18 Oct 2026) |
| 2.1 | Heath, Bell, Sternberg 2001: disgust raised pass-along, truth controlled | holds | Study 3 controlled for plausibility |
| 2.2 | Berger and Milkman 2012: high arousal raised NYT sharing, sadness lowered it | amended | the outcome is making the most e-mailed list |
| 2.3 | Brady et al. 2017: +20% retweets a moral-emotional word, 563,312 tweets | holds | mean IRR 1.20 across three topics |
| 2.4 | 2025 replication IRR 1.17; 27-study meta-analysis IRR 1.13 | holds | PNAS Nexus version of record (the researcher read an older abstract) |
| 2.5 | Rathje et al. 2021: out-group words 4.7x negative affect, 6.7x moral-emotional, +67% odds | holds, minor | 4.7 is the figure caption's (abstract about 4.8); the multipliers compare percent increases in shares, the 67% is odds |
| 2.6 | Muthukrishna et al. 2015: 59% v 99.95% switching | holds | p. 6 |
| 3.1 | Forer 1949: 4.26 of 5, 16 gave 5 | amended | 4.26 is consistent with 39 integer ratings and is what careful secondaries give; Forer's paper unread; the 16 unverified; "accuracy" paraphrases his question |
| 3.2 | Symons and Johnson 1997: 129 studies, d = 0.65 | amended | d = 0.65 is from the 60 self-reference v semantic comparisons, not all 129 studies; secondary report, the paper unread |
| 3.3 | Pew: Taiwan 87% believe in karma, 11% religion very important | holds | fieldwork 2023, published 2024 |
| 3.4 | YouGov Aug 2022: karma 55%, first of 20 beliefs | amended | first among the 20 YouGov counts as new-age; the same question asked of miracles drew 65% |
| 3.5 | White, Lauder, Aryaie 2025: 69% self positive, 82% others negative, 1,268 events | amended | 1,268 is adults, not events; BPS's report, paper unread |
| 3.6 | da Silva and Tehrani 2016: ATU 330 in Proto-Indo-European, 87% | holds | the Bayesian posterior, distinct from the likelihood analysis |
| 3.7 | Toubia, Berger, Eliashberg 2021: semantic speed | could not settle | the researcher could not open it and the skeptic's run ended before it |

**Tally.** Of 19 claims: 9 hold (2.5 with a minor note), 9 hold once
amended for scope, 0 wrong, 1 unsettled. The paper's citations are real and mostly attached to the
right numbers; its habit is to lose a scope (a regression's figure under an
ANOVA's statistic, a pooled ratio called an average, a subset called a
whole). **The crew**: the skeptics overturned or amended 15 of the 18
researcher verdicts they reviewed, most of them a researcher's "could not
open" or "not in the source" on a paper that was open. Haiku researchers
lost to PDFs here as they did on The Night Pin (36 of 45 verdicts changed)
and Waiting for the Tie-In (104 of 133); that is the third run to say so
(`book/README.md` decides the crew).

## On our own channel (`titles-2026-12-18.csv`)

An agent scored the twenty linked film and Short titles on the four
pillars without seeing their views; the views are `youtube.yml`'s list of
18 Dec. Rank correlation with views: films 0.37, Shorts 0.27, all twenty
0.32 (permutation p 0.08, one-sided). The pillars one at a time:
memorability 0.33, compressibility 0.27, reach 0.17, credibility 0.01. So
the composite did no better than memorability alone, and credibility, as
scored from a title, said nothing about views. No proof either way: twenty
videos of 0 to 161 views each cannot separate a title from its subject or
its publish day, the scores were made after publishing (blind to views,
not to the titles' history), and the views were read on one day for videos
up to two months old. The file is the start of the data that could; its
columns say who scored, when, and when the views were read. The titles
themselves are not in it (they carry commas, and the scorer reads no
quotes): they are the `youtube` lines in `src/lib/editions.mjs` as of the
day the views were read, keyed by the video id.
