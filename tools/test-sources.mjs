#!/usr/bin/env node
/**
 * What tools/lib/sources.mjs calls the same number, offline (verify.yml runs it): the forms a script speaks against the
 * forms a filing prints, and the near misses that must not pass. node tools/test-sources.mjs
 */
import { claims, norm } from './lib/sources.mjs';
import { numbersIn } from './lib/facts.mjs';

const on = (said, printed, unit) => { const n = numbersIn(printed), nums = [...n.primary, ...n.scaled]; return claims(said, unit).filter((c) => !nums.some(c.ok)).map((c) => c.shown); };
const cases = [
  // [the script, the source, a chart's unit, the numbers that should be reported missing]
  ['16,313 megawatts short', '16,313.3 MW UCAP below the RTO Reliability Requirement', '', []],
  ['16,331 megawatts short', '16,313.3 MW UCAP below the RTO Reliability Requirement', '', ['16,331']],
  ['337 dollars and 83 cents', 'all prices cleared at the price cap of $337.83', '', []],
  ['337 dollars and 38 cents', 'all prices cleared at the price cap of $337.83', '', ['337.38']],
  ['28 dollars and 5 cents', '$28.05 per MW-day', '', []],
  ['6.3 billion dollars', 'an increase of $6,267,819,123, or 61.8 percent', '', []],
  ['6.4 billion dollars', 'an increase of $6,267,819,123, or 61.8 percent', '', ['6.4']],
  ['6.3', 'an increase of $6,267,819,123', 'B', []],
  ['$29.4B | OF $63.6B', 'equal $29.4B, or 46.2 percent', '', ['63.6']],
  ['6,517', 'Reserve cleared in excess of IRM (6,516.6)', '', []],
  ['996.9 million dollars', 'Net loss (in thousands) (996,870)', '', []],
  ['1.15 billion', 'Convertible notes, in millions 1,150', '', []],
  ['the first eleven months', 'In the first eleven months of 2026', '', []],
  ['seven companies', 'Amazon, Google, Meta, Microsoft, OpenAI, Oracle and xAI signed', '', ['7']],
];
let bad = 0;
for (const [said, printed, unit, want] of cases) {
  const got = on(said, printed, unit);
  if (JSON.stringify(got) !== JSON.stringify(want)) { bad++; console.error(`sources: "${said}" against "${printed}": missing ${JSON.stringify(got)}, wanted ${JSON.stringify(want)}`); }
}
if (norm('They’re on\n the clock.') !== norm("They're on the clock.")) { bad++; console.error('sources: a curly quote or a line break changed the words'); }
console.log(bad ? `sources: ${bad} wrong` : `sources: ${cases.length + 1} readings right`);
process.exit(bad ? 1 : 0);
