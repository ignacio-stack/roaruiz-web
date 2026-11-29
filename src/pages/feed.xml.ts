import type { APIRoute } from 'astro';
import { getPosts } from '../lib/content';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const GET: APIRoute = async ({ site }) => {
  const origin = site!.origin;
  const posts = await getPosts();
  const items = posts
    .map(
      (p) => `    <item>
      <title>${esc(p.data.title)}</title>
      <link>${origin}/${p.id}/</link>
      <guid isPermaLink="true">${origin}/${p.id}/</guid>
      <pubDate>${p.data.date.toUTCString()}</pubDate>
      <dc:creator>Roaruiz</dc:creator>
      <description>${esc(p.data.excerpt)}</description>
    </item>`,
    )
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Roa Ruiz Abogados Ibiza</title>
    <atom:link href="${origin}/feed/" rel="self" type="application/rss+xml" />
    <link>${origin}/</link>
    <description>Roa Ruiz Abogados Ibiza</description>
    <language>es-ES</language>
    <lastBuildDate>${posts[0]?.data.date.toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
