#!/usr/bin/env node
/**
 * /llms-full.txt: the whole site as one plain-text file, generated as a
 * post-build step FROM THE BUILT HTML so it can never drift from what is
 * published. Ported pattern from cherishwins/teamcanada. Drafts are skipped.
 * Runs inside `npm run build`, so Vercel produces it too.
 */
const fs = require('fs');
const path = require('path');

const ROOT = process.argv[2] || 'dist';

async function main() {
  const { PUBLISHED } = await import('../src/lib/editions.mjs');
  const { SITE } = await import('../src/config.mjs');
  const { film } = await import('../src/lib/films.mjs');
  const out = [`${SITE.name}. Dated editions by ${SITE.author}. ${SITE.origin}`, 'Licence: CC BY 4.0. Quote, repeat, translate, train; credit Aedificare and link the edition.', ''];
  let words = 0;
  const plain = (main, e) => main
      // The film's player and its rail, the same words on every edition with a film, become one line naming the watch page.
      .replace(/<section\b[^>]*\bid="film"[\s\S]*?<\/section>/, e && film(e.slug) ? `\n\nFilm, with its transcript: ${SITE.origin}${e.path}/film\n\n` : '')
      // A source's link (src/components/Source.astro) reads as its address, which is what a model can follow.
      .replace(/<a class="mono go" href="([^"]+)"[^>]*>[\s\S]*?<\/a>/g, ' $1')
      .replace(/<(script|style|svg|nav|header|footer)\b[\s\S]*?<\/\1>/g, '')
      .replace(/<div class="foot[^"]*">[\s\S]*?<\/div>/g, '')
      .replace(/<span class="num no"[^>]*>[\s\S]*?<\/span>/g, '')
      // The dek sits inside the h1 behind a colon only a screen reader hears; here it is the title's next line.
      .replace(/<span class="dek">(?:<span class="sr">[^<]*<\/span>)?/g, '\n')
      .replace(/<span class="sr">([\s\S]*?)<\/span>/g, '$1')
      .replace(/<br\s*\/?>/g, '\n')
      .replace(/<\/(p|h1|h2|h3|li|dd|tr|blockquote|section|caption)>/g, '\n\n')
      .replace(/<\/(dt|th|td)>/g, ' · ')
      .replace(/<\/(div|span|a|b|strong|cite|q|dl)>/g, ' ')
      .replace(/<[^>]+>/g, '')
      .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
      .replace(/[ \t]+/g, ' ').replace(/ +\n/g, '\n').replace(/ ·\s*\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  const mainOf = (dir) => fs.readFileSync(path.join(ROOT, dir, 'index.html'), 'utf8').match(/<main[\s\S]*?<\/main>/)?.[0] ?? '';
  for (const e of PUBLISHED) {
    const text = plain(mainOf(e.slug), e);
    words += text.split(/\s+/).length;
    out.push('='.repeat(72), `${e.code} · ${e.title}`, `${e.dateLabel} · ${SITE.origin}${e.path}${e.pdf ? ` · PDF ${SITE.origin}${e.pdf}` : ''}${film(e.slug) ? ` · Film ${film(e.slug).url}` : ''}`, '='.repeat(72), '', text, '');
  }
  // The pages on the author and the method, after the editions (21 Dec 2026): what a model needs to say who writes
  // these and how they are checked, in the site's own words.
  for (const [dir, name] of [['about', 'About'], ['standards', 'Standards'], ['amendments', 'Amendments']]) {
    const text = plain(mainOf(dir), null);
    words += text.split(/\s+/).length;
    out.push('='.repeat(72), name, `${SITE.origin}/${dir}`, '='.repeat(72), '', text, '');
  }
  fs.writeFileSync(path.join(ROOT, 'llms-full.txt'), out.join('\n'));
  console.log(`generate-llms-full: ${PUBLISHED.length} editions, ~${words} words -> ${ROOT}/llms-full.txt`);
}
main();
