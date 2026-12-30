import { listPosts } from '../../lib/publicData';
import { BLOG_BASE, xmlEscape, SITE_NAME } from '../../lib/seo';

export default async function handler(req, res) {
  try {
    const posts = await listPosts({ limit: 30, pinFirst: false });
    const items = posts.map(p => `    <item>
      <title>${xmlEscape(p.title)}</title>
      <link>${BLOG_BASE}/${xmlEscape(p.slug)}</link>
      <guid isPermaLink="true">${BLOG_BASE}/${xmlEscape(p.slug)}</guid>
      <pubDate>${new Date(p.publish_at).toUTCString()}</pubDate>
      <description>${xmlEscape(p.excerpt || '')}</description>
    </item>`).join('\n');
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
    <title>${SITE_NAME} Blog</title>
    <link>${BLOG_BASE}/</link>
    <description>Notes on PR, web development, QA and shipping real projects from Lagos.</description>
    <language>en</language>
${items}
</channel></rss>
`;
    res.setHeader('Content-Type', 'application/rss+xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=900');
    res.status(200).send(xml);
  } catch (err) {
    console.error(err);
    res.status(500).send('RSS error');
  }
}
