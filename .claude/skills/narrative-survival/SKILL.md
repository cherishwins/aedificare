---
name: narrative-survival
description: Find the weak link in a line meant to travel (a film or Short title, a thumbnail's words, an edition's dek or lede, a hook's first sentence) before it ships. Scores four pillars, compressibility, memorability, credibility after the evidence and reach, combines them so the weakest one dominates, and names it. Use when choosing between titles or hooks, when a film underperforms and the packaging is in question, or when the owner asks whether a line will stick or spread.
---

# Narrative survival

A weakest-link check for a line that has to be retold, from the framework
the owner brought on 18 Dec 2026 (the NSSE), cut down to the part that does
the work. Its audit, the arithmetic rebuilt and the claims it rests on are
in `research/narrative-survival/VERDICTS.md`. CLAUDE.md wins where the two
disagree, and every brand rule there still holds: this check never
licenses a word the page does not support.

**Where it sits** (CLAUDE.md, Open 10): film craft (how a title, thumbnail
or opening is written) is the account-level `aedificare-film` skill's;
operations are `.claude/skills/youtube/SKILL.md`'s. This file is neither:
it is a check run on a candidate line, with a calculator and the data that
can calibrate it, which is why it lives where `tools/check-docs.cjs` and
the repo can see it. Whether it moves to the account level, for the
owner's other imprints too, is the owner's call under Open 10.

## Why it is cut down

With its compressibility gate taken out, the full model ranks its own
eleven test cases almost exactly as before (Spearman .991, one swap;
VERDICTS.md), and a geometric mean does as well; what carries the ranking
is credibility taken after the evidence, and on raw credibility every mean
falls away. None of its constants was fitted to data. So this skill keeps
four pillars, the evidence update, and the harmonic mean, chosen not
because the audit preferred it to the geometric mean but because it makes
the weakest pillar visible: one strong pillar cannot hide a broken one.
It drops the gate, the branching reproduction number and the memorability
interaction (the last untested by removal), and its reach pillar is its
own, not the model's (VERDICTS.md says how).

## The four pillars, 0 to 1

Score each by its anchors, on the line as a stranger meets it (the title
without the film, the hook without the page).

| | 0.0 | 0.5 | 1.0 |
|---|---|---|---|
| **C**, compressibility | jargon, or several interdependent ideas | one unfamiliar term, or some unpacking | the point fits in three or four plain chunks on one read (Cowan's limit is about four) |
| **M**, memorability | flat and abstract | some concrete image or mild tension | a concrete person, object or price, and a contrast or surprise a viewer would repeat |
| **W**, credibility | reads as false or as bait | plausible, needs trust | a plain checkable claim; then moved by the evidence (below) |
| **R**, reach | a niche few know exists | an enthusiast niche | a subject a broad audience already cares about |

**Credibility after evidence.** A claim that has visibly failed in front of
its audience loses credibility, and a risky claim visibly confirmed gains
it. The calculator applies the framework's update on the odds: each
failure multiplies them by (1 - F theta), F how falsifiable the claim was
and theta how unbuffered the failure (a dated prediction that plainly
missed is about 0.9); each confirmation by (1 + 3FK), K how clean the
confirmation. On the odds the effect depends on where W starts: one plain
failure of a fully falsifiable claim (F 1, theta 0.9) takes W 0.9 to
about 0.47 and W 0.2 to about 0.02, so it collapses a claim held
loosely and dents one held firmly, and repeated failures finish it. A vague claim's "failure" or "confirmation"
moves W little, because F is near zero.

## The score

```
node .claude/skills/narrative-survival/score.mjs .9 .85 .6 .8                 # one line
node .claude/skills/narrative-survival/score.mjs .9 .7 .8 .6 --fail 1 --F .95  # after a plain failure
node .claude/skills/narrative-survival/score.mjs --csv lines.csv             # id,C,M,W,R[,fail,theta,confirm,F,K]
```

S = 1 / (0.25/C + 0.30/M + 0.30/W + 0.15/R), W after the evidence. The
output gives each pillar's share of the sum: that share is the pillar's
elasticity (d ln S / d ln x), so the largest, the binding pillar, is the
one to fix first, and raising a pillar that is already strong barely moves
S. Where pillars are equal the heavier weight binds, and a tie names both.

## What to do with the weak link

- **C weak**: cut to one idea; replace the label only insiders know
  ("doors C and D", "the fourth axis") with the thing it labels.
- **M weak**: put a concrete vehicle in front, a named person, an object,
  a price ("Marc Andreessen sent a chatbot $50,000 in Bitcoin", which its
  page says in those terms). Concrete beats abstract in retelling: in
  Aarøe and Petersen's transmission chains of political messages, an
  episodic story about one person kept 0.25 of its content after the first
  retelling against 0.18 for the same message told thematically. The
  framework's further claim, that a line both abstract and vague fades
  fastest, rests on its own untested constants, not on the audit.
- **W weak**: say the checkable thing plainly. Never raise W by going
  vague: on a sourced imprint credibility comes from being right in a way
  the viewer can see, and a specific claim that holds is worth more than a
  safe one.
- **R weak**: name the larger subject the niche belongs to (a company, AI,
  money) where the film is truly about it; if it is not, accept the niche.

## Rules

- **Never move a pillar with something the page does not say.** A title is
  held to its film's captions and the edition's corrections (Decisions log,
  20 Oct 2026); a hook is held to the facts gate. A higher score bought
  with an overstatement is the failure the house exists to avoid.
- **Never use outrage or out-group language as a lever.** The research is
  real (a 27-study meta-analysis puts each moral-emotional word at about
  +13% in shares, IRR 1.13; Rathje et al. 2021 found out-group words did
  several times more), and it is exactly why this check does not reward
  it: arousal from a true contrast is fine, arousal manufactured against a
  group is not.
- **It is a checklist, not a forecast.** Its weights are theoretical. On
  our own twenty titles, scored blind to their views, it correlated 0.32
  with views (p 0.08), no better than memorability alone (0.33), and
  credibility as scored from a title said nothing (0.01). Use it to find
  the weak link and compare candidates, never to promise a number.
- **Score blind when calibrating.** Whoever scores a line must not know how
  it did, or the score learns the answer.
- **The scorer is a judge, so say who scored.** An LLM scoring cultural
  features has not been shown to be a reliable coder (Suyama and
  Nakawake's 2026 preprint found one over-attributing them; VERDICTS.md,
  1.6, which flags it to the owner); a disagreement between two scorers
  on a pillar is worth more than either number.

## Feeding the data

A title, Short title or hook scored before it ships gets a row in a dated
CSV under `research/narrative-survival/`, with its views read later from
`youtube.yml`'s list: the columns of `titles-2026-12-18.csv`, the first
file (video id, upload day, the four pillars, views and the day they were
read, the day scored, who scored, and whether the scorer saw the views).
That file was scored after publishing, so it calibrates nothing about
choosing; rows scored before publishing are the ones that can. Nothing
enforces the habit. Fitting the weights needs far more than fifty rows
across two formats and many subjects; until then the defaults are
theory, and say so.
