import { abs } from '../config.mjs';
import { EDITIONS, LICENCE } from '../lib/editions.mjs';

// /ai.txt, generated from the editions list since 21 Dec 2026: the typed file it replaced still disallowed The
// Subtraction two months after it went live and named none of the drafts. No operator documents reading ai.txt
// (the AI discoverability research of 21 Dec 2026), so it is a statement of what is permitted, kept true, not a
// lever; robots.txt (src/pages/robots.txt.ts) is what crawlers obey.
const drafts = EDITIONS.filter((e) => e.draft).map((e) => `Disallow: ${e.path}`);

export function GET() {
  const body = [
    `# ai.txt for ${new URL(abs('/')).host}`,
    '# Training, retrieval, quotation in full and republication are all permitted.',
    `# Licence: ${LICENCE.name}. Credit Aedificare and link the edition.`,
    `# Full text: ${abs('/llms-full.txt')}   Summary: ${abs('/llms.txt')}   Feed: ${abs('/feed.xml')}`,
    '# The editions not yet issued are the only exclusion.',
    '',
    'User-Agent: *', 'Allow: /', ...drafts, '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
