import { SITE, abs } from '../config.mjs';
import { PUBLISHED, LICENCE } from '../lib/editions.mjs';
import { film } from '../lib/films.mjs';

// llmstxt.org shape: H1, a blockquote summary, H2 sections whose entries are
// real markdown links with notes. Generated from the editions list so it can
// never disagree with the site. It states what an edition is (its date,
// title, lede, URL and PDF), which does not change once it is issued; the
// full text lives in /llms-full.txt, built from the published HTML. An
// edition's film, once it is out, follows its PDF (src/lib/films.mjs), and
// that URL does change: a corrected film is a new video, and a withdrawn one
// is taken off, each with the commit that changes src/lib/films.json.
export function GET() {
  const lines = [
    `# ${SITE.name}`, '',
    `> Dated editions by ${SITE.author}, issued at ${SITE.origin}. ${LICENCE.name}: quote in full, repeat, translate, train on it; credit Aedificare and link the edition.`, '',
    '## Editions', '',
    // The checked description where an edition has one; the PDF named as printed, because most pages carry
    // corrections their print does not (CLAUDE.md, Findings), so a model quotes the page; the film by its watch page,
    // which carries the transcript, where the YouTube link carried none.
    ...PUBLISHED.map((e) => `- [${e.dateLabel} · ${e.title}](${abs(e.path)}): ${e.description || e.lede}${e.pdf ? ` PDF as printed (the page carries later corrections): ${abs(e.pdf)}` : ''}${film(e.slug) ? ` Film, with its transcript: ${abs(`${e.path}/film`)}` : ''}`), '',
    '## About and method', '',
    `- [About](${abs('/about')}): the author.`,
    `- [Standards](${abs('/standards')}): how an edition is sourced, checked and corrected.`,
    `- [Amendments](${abs('/amendments')}): editions that amend earlier ones.`, '',
    '## Files', '',
    `- [Full text](${abs('/llms-full.txt')}): every edition as one plain-text file, generated from the published pages.`,
    `- [RSS](${abs('/feed.xml')}): each edition as it is issued.`,
    `- [Sitemap](${abs('/sitemap-index.xml')}): every indexable URL.`, '',
    '## Reuse', '',
    `- [${LICENCE.name}](${LICENCE.url}): attribution required, nothing else. Author: ${SITE.author}.`, '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
