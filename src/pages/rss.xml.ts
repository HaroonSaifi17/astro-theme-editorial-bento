import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
import { SITE } from '../lib/config';

export const GET: APIRoute = async ({ site }) => {
  if (!site) {
    return new Response('Site not configured', { status: 500 });
  }

  const posts = (await getCollection('blog')).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );

  const items = posts.map((post) => {
    const link = new URL(`/blog/${post.id}`, site).toString();
    const pubDate = new Date(post.data.pubDate).toUTCString();
    const lastBuildDate = new Date(
      post.data.updatedDate ?? post.data.pubDate,
    ).toUTCString();
    const description = post.data.description;
    const categories = (post.data.tags ?? [])
      .map((tag) => `<category>${escapeXml(tag)}</category>`)
      .join('');
    return `
    <item>
      <title>${escapeXml(post.data.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${pubDate}</pubDate>
      <lastBuildDate>${lastBuildDate}</lastBuildDate>
      <dc:creator><![CDATA[${SITE.name}]]></dc:creator>
      <description>${escapeXml(description)}</description>
      ${categories}
    </item>`;
  });

  const lastBuildDate = posts[0]
    ? new Date(posts[0].data.updatedDate ?? posts[0].data.pubDate).toUTCString()
    : new Date().toUTCString();

  const xml = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${SITE.name} — Engineering Blog</title>
    <link>${site.toString()}</link>
    <description>Engineering blog by ${SITE.name} on web development, modern workflows, and programming.</description>
    <language>en-us</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${new URL('/rss.xml', site).toString()}" rel="self" type="application/rss+xml" />
    <managingEditor>${SITE.email} (${SITE.name})</managingEditor>
    <webMaster>${SITE.email} (${SITE.name})</webMaster>
    <copyright>Copyright © ${new Date().getFullYear()} ${SITE.name}</copyright>
    <dc:creator>${SITE.name}</dc:creator>
    ${items.join('\n')}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  });
};

function escapeXml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}
