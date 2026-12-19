#!/usr/bin/env node
// Weakest-link score for a line meant to travel (a title, a hook, a lede,
// a Short's first sentence). The four pillars are scored by hand, 0 to 1,
// by the rubric in SKILL.md; this only does the arithmetic, so two people
// who agree on the pillars get the same score.
//
//   node .claude/skills/narrative-survival/score.mjs C M W R
//   node .claude/skills/narrative-survival/score.mjs C M W R --fail 1 --theta .9 --F .95
//   node .claude/skills/narrative-survival/score.mjs C M W R --confirm 1 --F .9 --K .95
//   node .claude/skills/narrative-survival/score.mjs --csv file.csv
//
// The CSV needs id,C,M,W,R columns; fail,theta,confirm,F,K are optional,
// and any other column (title, scorer, views...) is ignored. Weights and
// the evidence update are the framework's own (audited in
// research/narrative-survival/VERDICTS.md); none was fitted to data.

import { readFileSync } from 'node:fs';

export const WEIGHTS = { C: 0.25, M: 0.30, W: 0.30, R: 0.15 };
const ORDER = Object.keys(WEIGHTS);
const FLOOR = 0.01;
const NAMES = { C: 'compressibility', M: 'memorability', W: 'credibility', R: 'reach' };

function unit(name, v) {
  const s = String(v ?? '').trim();
  const n = Number(s);
  if (s === '' || !Number.isFinite(n) || n < 0 || n > 1) throw new Error(`${name} must be a number from 0 to 1, got "${s}"`);
  return n;
}
function count(name, v) {
  const s = String(v ?? '').trim();
  if (s === '') return 0;
  const n = Number(s);
  if (!Number.isInteger(n) || n < 0) throw new Error(`${name} must be a whole number of 0 or more, got "${s}"`);
  return n;
}

// Credibility after evidence, on the odds. Each visible failure multiplies
// them by (1 - F theta): theta is how unbuffered the failure was, F how
// falsifiable the claim (the framework's shock is F times D times the
// unshielded share, so a vague claim's "failure" costs little). Each
// confirmation multiplies them by (1 + 3 F K): K is how clean it was, so a
// vague claim earns almost nothing from one. With no evidence W is
// returned as given.
export function afterEvidence(w, { fail = 0, theta = 0.9, confirm = 0, F, K } = {}) {
  w = unit('W', w);
  fail = count('fail', fail);
  confirm = count('confirm', confirm);
  if (!fail && !confirm) return w;
  if (F === undefined || String(F).trim() === '') throw new Error('--fail and --confirm need --F, how falsifiable the claim is (0 to 1)');
  F = unit('F', F);
  theta = unit('theta', theta);
  if (confirm) {
    if (K === undefined || String(K).trim() === '') throw new Error('--confirm needs --K, how clean the confirmation was (0 to 1)');
    K = unit('K', K);
  } else K = 0;
  const p = Math.min(0.99, Math.max(0.01, w));
  const odds = (p / (1 - p)) * (1 - F * theta) ** fail * (1 + 3 * F * K) ** confirm;
  return odds / (1 + odds);
}

export function score(pillars) {
  const x = Object.fromEntries(ORDER.map((k) => [k, Math.max(FLOOR, unit(k, pillars[k]))]));
  const terms = Object.fromEntries(ORDER.map((k) => [k, WEIGHTS[k] / x[k]]));
  const sum = ORDER.reduce((a, k) => a + terms[k], 0);
  // A pillar's share of the sum is its elasticity, d ln S / d ln x: how
  // much of a change in the score a change in that pillar carries. The
  // largest is the link that is breaking; a tie names every pillar in it.
  const share = Object.fromEntries(ORDER.map((k) => [k, terms[k] / sum]));
  const top = Math.max(...Object.values(share));
  const weakest = ORDER.filter((k) => top - share[k] < 1e-9);
  return { S: 1 / sum, share, weakest };
}

function line(id, p) {
  const r = score(p);
  const shares = ORDER.map((k) => `${k} ${(r.share[k] * 100).toFixed(0)}%`).join('  ');
  return `${id ? String(id).padEnd(8) : ''}S ${r.S.toFixed(3)}  binding: ${r.weakest.map((k) => NAMES[k]).join(' = ')}  (${shares}, W used ${Number(p.W).toFixed(3)})`;
}

const evidenceOf = (v) => ({ fail: v.fail, theta: v.theta === undefined || String(v.theta).trim() === '' ? 0.9 : v.theta, confirm: v.confirm, F: v.F, K: v.K });

function cli(argv) {
  const opt = {};
  const pos = [];
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith('--')) {
      if (i + 1 >= argv.length) throw new Error(`${argv[i]} needs a value`);
      opt[argv[i].slice(2)] = argv[++i];
    } else pos.push(argv[i]);
  }
  if (opt.csv) {
    const lines = readFileSync(opt.csv, 'utf8').split(/\r?\n/).filter((l) => l.trim() !== '');
    if (lines.some((l) => l.includes('"'))) throw new Error('quoted CSV fields are not read; keep commas and quotes out of the fields, or put the title in its own file');
    const cols = lines[0].split(',').map((s) => s.trim());
    for (const need of ['id', ...ORDER]) if (!cols.includes(need)) throw new Error(`the CSV has no "${need}" column`);
    lines.slice(1).forEach((row, n) => {
      const cells = row.split(',');
      if (cells.length !== cols.length) throw new Error(`row ${n + 2} has ${cells.length} fields, the header ${cols.length}`);
      const v = Object.fromEntries(cells.map((s, i) => [cols[i], s.trim()]));
      try {
        console.log(line(v.id, { ...v, W: afterEvidence(v.W, evidenceOf(v)) }));
      } catch (e) {
        throw new Error(`row ${n + 2} (${v.id}): ${e.message}`);
      }
    });
    return;
  }
  if (pos.length !== 4) {
    console.error('usage: score.mjs C M W R [--fail n --theta t --F f] [--confirm n --F f --K k] | --csv file');
    process.exit(2);
  }
  const [C, M, W, R] = pos;
  console.log(line('', { C, M, W: afterEvidence(W, evidenceOf(opt)), R }));
}

if (import.meta.url === `file://${process.argv[1]}`) {
  try {
    cli(process.argv.slice(2));
  } catch (e) {
    console.error(`score.mjs: ${e.message}`);
    process.exit(1);
  }
}
