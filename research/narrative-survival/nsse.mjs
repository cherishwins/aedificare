// NSSE arithmetic check. Plain node, no dependencies.
// Reconstructs the formulas lost in the paste, recomputes the document's
// table from its own component columns, and runs the robustness tests.
// Run: node research/narrative-survival/nsse.mjs

const W = { C: 0.25, M: 0.30, W: 0.30, P: 0.15 };
const c0 = 0.25, TAU = 3, K_CONTACT = 3.2, N0 = 5;
const dSRE = 0.15, dBLAND = 0.25, PHI = 0.70, ETA = 0.85, PSI0 = 0.25, GAMMA = 3.0;
const f3 = (x) => (Number.isFinite(x) ? x.toFixed(3) : String(x));
const out = [];
const log = (...a) => out.push(a.join(' '));

// ---- reconstructed formulas -------------------------------------------
// Normalized Hill gate: G(0)=0, G(1)=1.
const gate = (C) => (C ** TAU / (C ** TAU + c0 ** TAU)) * (1 + c0 ** TAU);
const gateInv = (G) => { const g = G / (1 + c0 ** TAU); return g >= 1 ? 1 : c0 * (g / (1 - g)) ** (1 / TAU); };
const meff = (M, E) => M * (1 + dSRE * E * M - dBLAND * E * (1 - M));
const psi = (E, F, K) => PSI0 + (1 - PSI0) * (1 - (1 - E) * (1 - F * K));
const bConf = (F, K) => 1 + GAMMA * F * K;            // odds multiplier per confirmation
const odds = (p) => p / (1 - p), prob = (o) => o / (1 + o);
const harm = (C, M, Wp, P, w = W) => 1 / (w.C / C + w.M / M + w.W / Wp + w.P / P);
const powmean = (xs, ws, p) => Math.pow(xs.reduce((s, x, i) => s + ws[i] * x ** p, 0), 1 / p);
const nsse = (C, M, Wp, P, w = W) => gate(C) * harm(C, M, Wp, P, w);
const qfid = (C, M) => gate(C) * C ** 0.55 * M ** 0.45;
const ptell = (M, P) => 0.65 * M + 0.35 * P;
const reff = (M, P, Wp, q, omega = 1) => K_CONTACT * omega * ptell(M, P) * Wp * q;
function psurv(R, n, n0 = N0) { let q = 0; for (let i = 0; i < n; i++) q = Math.exp(R * (q - 1)); return 1 - q ** n0; }

// ---- the document's table ----------------------------------------------
const cols = ['W', 'Wp', 'M', 'Psi', 'G', 'S', 'q', 'P3', 'Rcog', 'Rsoc', 'Ps20'];
const raw = `Parable|.850 .856 .954 .867 .993 .885 .906 .637 2.292 3.553 1.000
Karma|.840 .843 .906 .940 .994 .884 .898 .610 2.224 3.335 1.000
Germ theory public|.720 .971 .750 .932 .988 .840 .778 .457 1.965 3.243 1.000
Conspiracy echo chamber|.860 .842 .934 .706 .968 .769 .759 .368 1.747 2.708 1.000
Failed prophecy high-belt 1st|.920 .895 .842 .512 .986 .760 .807 .470 1.679 2.687 1.000
Failed prophecy mod-belt 5th|.900 .291 .836 .438 .986 .482 .804 .152 .522 .679 .001
Horoscope|.780 .782 .187 .940 .975 .391 .383 .044 .432 .367 .000
Conspiracy public|.180 .157 .852 .628 .968 .337 .728 .061 .283 .184 .000
Date prophecy public|.150 .047 .787 .363 .986 .132 .783 .023 .075 .053 .000
Technical paper|.720 .971 .295 .917 .276 .096 .062 .000 .099 .129 .000
Sky purple|.200 .016 .579 .288 .996 .050 .744 .007 .018 .011 .000`;
const rows = raw.split('\n').map((l) => { const [name, v] = l.split('|'); const n = v.trim().split(/\s+/).map(Number); const r = { name }; cols.forEach((c, i) => (r[c] = n[i])); return r; });

const H = 0.0005; // half a unit in the third decimal
const near = (x, t) => Math.abs(Number(x.toFixed(3)) - t) < 1e-9;
const hits = (lo, hi, t) => hi >= t - H && lo <= t + H; // can rounded inputs reach the printed cell?
const bad = [];

log('=== 0. Reconstructed formulas, checked against the document\'s worked numbers');
log(`G_C(0.18)=${f3(gate(0.18))} (doc .276); G_C(0.65)=${f3(gate(0.65))} (doc >=.96); G_C(1)=${f3(gate(1))}`);
log(`M_eff horoscope M=.22,E=.92: ${f3(meff(0.22, 0.92))} (doc .187); karma M=.84,E=.92: ${f3(meff(0.84, 0.92))} (doc .906)`);
{ // parable: solve E from M_eff=.954, and from Psi=.867
  let lo = 0, hi = 1; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; meff(0.88, m) < 0.954 ? (lo = m) : (hi = m); }
  log(`M_eff parable M=.88,E=.92: ${f3(meff(0.88, 0.92))} (doc .954) -> E implied by .954 = ${f3(lo)}; E implied by Psi=.867 (K=0): ${f3((0.867 - PSI0) / (1 - PSI0))}`);
}
log(`Psi = psi0+(1-psi0)[1-(1-E)(1-FK)]: E=.92,FK=0 -> ${f3(psi(0.92, 0, 0))} (horoscope/karma .940); sky Psi .288 -> E=${f3((0.288 - PSI0) / (1 - PSI0))}`);
log(`Corroboration B=1+gamma*F*K: F=.92,K=.95 -> ${f3(bConf(0.92, 0.95))} (doc 3.62); F=.08,K=.05 -> ${f3(bConf(0.08, 0.05))} (doc 1.012)`);
log(`Germ public W .72, two confirmations at 3.622: W_post=${f3(prob(odds(0.72) * bConf(0.92, 0.95) ** 2))} (doc .971)`);
log(`Horoscope W .78, one weak confirmation: W_post=${f3(prob(odds(0.78) * bConf(0.08, 0.05)))} (doc .782)`);
{ const w1 = prob(odds(0.25) * bConf(0.92, 0.95));
  log(`Science W0=.25 -> ${f3(w1)} after one confirmation; R scales with W_post so .501 -> ${f3(0.501 * w1 / 0.25)} (doc 1.100; needs factor ${f3(odds(0.25 * 1.100 / 0.501) / odds(0.25))})`); }
{ // sky theta and failure update
  const Esky = (0.288 - PSI0) / (1 - PSI0);
  const Itot = 1 - (1 - PHI * Esky) * (1 - 0.02);
  log(`Sky: E=${f3(Esky)} (from Psi), I_tot=1-(1-phi E)(1-I_belt)=${f3(Itot)}`);
  log(`  theta=F*D*(1-min(I_tot,eta))=${f3(0.98 * (1 - Math.min(Itot, ETA)))}; theta=F*D*(1-eta*I_tot)=${f3(0.98 * (1 - ETA * Itot))} (doc .935)`);
  log(`  failure update odds*(1-theta): W .200 -> ${f3(prob(odds(0.2) * (1 - 0.935)))} (doc .016)`);
  log(`  master score: ${f3(gate(0.92) * harm(0.92, 0.579, 0.016, 0.288))} with G(.92)=${f3(gate(0.92))} (doc .050, G .996)`);
}

log('\n=== 1. Rows recomputed from the table\'s own component columns');
log('C backed out from G_C; near G=1 the inverse is ill-conditioned, so C is also solved from q_fid and from NSSE.');
log('A cell is flagged only if no inputs inside their printed rounding (+-.0005) can reproduce it.');
for (const r of rows) {
  const C = gateInv(r.G), Clo = gateInv(r.G - H), Chi = Math.min(1, gateInv(r.G + H));
  const solve = (f, t) => { let lo = 0.01, hi = 1; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; f(m) < t ? (lo = m) : (hi = m); } return lo; };
  const CfromQ = solve((c) => qfid(c, r.M), r.q), CfromS = solve((c) => nsse(c, r.M, r.Wp, r.Psi), r.S);
  r.C = C;
  const S = gate(C) * harm(C, r.M, r.Wp, r.Psi);
  const Slo = (r.G - H) * harm(Clo, r.M - H, r.Wp - H, r.Psi - H), Shi = (r.G + H) * harm(Chi, r.M + H, r.Wp + H, r.Psi + H);
  const q = (r.G) * C ** 0.55 * r.M ** 0.45;
  const qlo = (r.G - H) * Clo ** 0.55 * (r.M - H) ** 0.45, qhi = (r.G + H) * Chi ** 0.55 * (r.M + H) ** 0.45;
  const P3plain = r.q ** 3, P3w = r.Wp * r.q ** 3;
  const P3lo = (r.Wp - H) * (r.q - H) ** 3, P3hi = (r.Wp + H) * (r.q + H) ** 3;
  const R = reff(r.M, r.Psi, r.Wp, r.q);
  const Rlo = reff(r.M - H, r.Psi - H, r.Wp - H, r.q - H), Rhi = reff(r.M + H, r.Psi + H, r.Wp + H, r.q + H);
  const omega = r.Rsoc / r.Rcog;
  const ps = psurv(r.Rsoc, 20), psCog = psurv(r.Rcog, 20);
  const bf = odds(r.Wp) / odds(r.W);
  log(`\n${r.name}: C from G=${f3(C)} [${f3(Clo)}..${f3(Chi)}], from q_fid=${f3(CfromQ)}, from NSSE=${f3(CfromS)}`);
  log(`  NSSE ${f3(S)} vs ${f3(r.S)} ${hits(Slo, Shi, r.S) ? 'ok' : 'NO'} | q_fid ${f3(q)} vs ${f3(r.q)} ${hits(qlo, qhi, r.q) ? 'ok' : 'NO'}`);
  log(`  P_chain(3): q^3=${f3(P3plain)}, W_post*q^3=${f3(P3w)} vs ${f3(r.P3)} ${hits(P3lo, P3hi, r.P3) ? 'ok (W_post*q^3)' : 'NO'}`);
  log(`  R_eff,cog ${f3(R)} vs ${f3(r.Rcog)} ${hits(Rlo, Rhi, r.Rcog) ? 'ok' : 'NO'} | implied Omega=${f3(omega)}`);
  log(`  P_surv(20;5) from R_soc=${f3(ps)} vs ${f3(r.Ps20)} ${near(ps, r.Ps20) ? 'ok' : 'NO'}; from R_cog=${f3(psCog)}`);
  log(`  odds factor W->W_post=${f3(bf)}${bf < 1 ? ` (one failure: theta=${f3(1 - bf)}; five: theta=${f3(1 - bf ** 0.2)})` : ''}`);
  if (!hits(Slo, Shi, r.S)) bad.push(`${r.name} NSSE ${f3(r.S)} (computed ${f3(S)})`);
  if (!hits(qlo, qhi, r.q)) bad.push(`${r.name} q_fid ${f3(r.q)} (computed ${f3(q)})`);
  if (!hits(P3lo, P3hi, r.P3)) bad.push(`${r.name} P_chain(3) ${f3(r.P3)} (W_post*q^3 ${f3(P3w)})`);
  if (!near(P3plain, r.P3)) bad.push(`${r.name} P_chain(3) ${f3(r.P3)} != q_fid^3 ${f3(P3plain)} (stated formula)`);
  if (!hits(Rlo, Rhi, r.Rcog)) bad.push(`${r.name} R_eff,cog ${f3(r.Rcog)} (computed ${f3(R)})`);
  if (!near(ps, r.Ps20)) bad.push(`${r.name} P_surv(20) ${f3(r.Ps20)} (computed ${f3(ps)})`);
}
log(`\nKarma P_chain(10): q^10=${f3(0.898 ** 10)}, W_post*q^10=${f3(0.843 * 0.898 ** 10)} (doc .287); parable q^10=${f3(0.906 ** 10)}, W_post*q^10=${f3(0.856 * 0.906 ** 10)} (doc .319)`);

log('\n=== 1b. Four-regime table at C=.85');
const reg = [['A failed bare claim', .105, .701, .288, .241, .144], ['B horoscope', .801, .168, .963, .379, .463], ['C karma/parable', .844, .931, .911, .871, 2.188], ['D confirmed science', .971, .770, .929, .858, 2.066]];
for (const [n, Wp, M, P, S0, R0] of reg) {
  const S = nsse(0.85, M, Wp, P), q = qfid(0.85, M), R = reff(M, P, Wp, q);
  log(`${n}: NSSE ${f3(S)} vs ${S0} ${near(S, S0) ? 'ok' : 'NO'}; R_cog ${f3(R)} vs ${R0} ${near(R, R0) ? 'ok' : 'NO'} (q_fid ${f3(q)})`);
  if (!near(S, S0)) bad.push(`regime ${n} NSSE ${S0} (computed ${f3(S)})`);
  if (!near(R, R0)) bad.push(`regime ${n} R ${R0} (computed ${f3(R)})`);
}

log('\n=== 3. Critical compressibility C* (M_eff=.80, W_post=.85, Psi=.90, Omega=1)');
{ let lo = 0.05, hi = 1; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; reff(0.8, 0.9, 0.85, qfid(m, 0.8)) < 1 ? (lo = m) : (hi = m); }
  log(`C*=${lo.toFixed(4)} G_C=${f3(gate(lo))} q_fid=${f3(qfid(lo, 0.8))} (doc .396, .811, .441)`); }

// ---- ranking utilities ----
const ranks = (a) => { const idx = a.map((v, i) => [v, i]).sort((x, y) => x[0] - y[0]); const r = Array(a.length); for (let i = 0; i < idx.length;) { let j = i; while (j + 1 < idx.length && idx[j + 1][0] === idx[i][0]) j++; for (let k = i; k <= j; k++) r[idx[k][1]] = (i + j) / 2 + 1; i = j + 1; } return r; };
const pearson = (a, b) => { const n = a.length, ma = a.reduce((s, x) => s + x, 0) / n, mb = b.reduce((s, x) => s + x, 0) / n; let sab = 0, saa = 0, sbb = 0; for (let i = 0; i < n; i++) { sab += (a[i] - ma) * (b[i] - mb); saa += (a[i] - ma) ** 2; sbb += (b[i] - mb) ** 2; } return sab / Math.sqrt(saa * sbb); };
const spearman = (a, b) => pearson(ranks(a), ranks(b));
const order = (a) => a.map((v, i) => [v, rows[i].name]).sort((x, y) => y[0] - x[0]).map((x) => x[1]);

// seeded RNG + gamma/Dirichlet
let seed = 20261219; const rnd = () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const normal = () => Math.sqrt(-2 * Math.log(rnd() || 1e-12)) * Math.cos(2 * Math.PI * rnd());
const gamma = (a) => { const d = a - 1 / 3, c = 1 / Math.sqrt(9 * d); for (;;) { let x, v; do { x = normal(); v = 1 + c * x; } while (v <= 0); v = v ** 3; const u = rnd(); if (Math.log(u) < 0.5 * x * x + d - d * v + d * Math.log(v)) return d * v; } };

const docS = rows.map((r) => r.S);
const base = rows.map((r) => gate(r.C) * harm(r.C, r.M, r.Wp, r.Psi));
log('\n=== 4. Robustness on the 11 rows');
log(`Spearman(recomputed NSSE, doc NSSE)=${spearman(base, docS).toFixed(4)}`);
{ const N = 5000, conc = 25; let sum = 0, min = 1, exact = 0;
  for (let k = 0; k < N; k++) { const g = ['C', 'M', 'W', 'P'].map((key) => gamma(conc * W[key])); const t = g.reduce((s, x) => s + x, 0); const w = { C: g[0] / t, M: g[1] / t, W: g[2] / t, P: g[3] / t };
    const s = rows.map((r) => gate(r.C) * harm(r.C, r.M, r.Wp, r.Psi, w)); const rho = spearman(s, base); sum += rho; min = Math.min(min, rho); if (rho > 0.99999) exact++; }
  log(`Dirichlet(25*w), ${N} draws: mean Spearman=${(sum / N).toFixed(4)}, min=${min.toFixed(4)}, identical order in ${(100 * exact / N).toFixed(1)}% (doc mean .985)`); }
{ const wv = [W.C, W.M, W.W, W.P]; const ref = order(base);
  for (const p of [-0.5, -0.75, -1, -1.25, -1.5, -1.75, -2]) {
    const s = rows.map((r) => gate(r.C) * powmean([r.C, r.M, r.Wp, r.Psi], wv, p)); const o = order(s);
    const swaps = ref.map((n, i) => (o[i] !== n ? `${i + 1}:${o[i]}` : null)).filter(Boolean);
    log(`p=${p}: Spearman=${spearman(s, base).toFixed(4)} ${swaps.length ? 'reordered at ' + swaps.join('; ') : 'same order'}`); } }

log('\n=== 5. Simple versions against the doc\'s NSSE column');
const simple = {
  'harmonic(C,M_eff,W_post,Psi), no gate': rows.map((r) => harm(r.C, r.M, r.Wp, r.Psi)),
  'arithmetic(C,M_eff,W_post,Psi), no gate': rows.map((r) => W.C * r.C + W.M * r.M + W.W * r.Wp + W.P * r.Psi),
  'harmonic with raw W (no Bayes), no gate': rows.map((r) => harm(r.C, r.M, r.W, r.Psi)),
  'arithmetic with raw W (no Bayes), no gate': rows.map((r) => W.C * r.C + W.M * r.M + W.W * r.W + W.P * r.Psi),
  'geometric(C,M_eff,W_post,Psi), no gate': rows.map((r) => r.C ** W.C * r.M ** W.M * r.Wp ** W.W * r.Psi ** W.P),
  'min of the four pillars': rows.map((r) => Math.min(r.C, r.M, r.Wp, r.Psi)),
};
const refOrder = order(docS);
log('doc order: ' + refOrder.join(' > '));
for (const [k, v] of Object.entries(simple)) { const o = order(v); const diff = refOrder.map((n, i) => (o[i] !== n ? `${i + 1}:${o[i]}` : null)).filter(Boolean);
  log(`${k}: Spearman=${spearman(v, docS).toFixed(4)}${diff.length ? ' | differs at ' + diff.join('; ') : ' | same order'}`); }
log('C used for each row (from G_C): ' + rows.map((r) => `${r.name.split(' ')[0]} ${f3(r.C)}`).join(', '));

log('\n=== 6. Cells that do not reproduce');
log(bad.length ? bad.map((b) => '- ' + b).join('\n') : '(none)');

const text = out.join('\n') + '\n';
process.stdout.write(text);
const { writeFileSync } = await import('node:fs');
writeFileSync(new URL('./nsse-output.txt', import.meta.url), text);
