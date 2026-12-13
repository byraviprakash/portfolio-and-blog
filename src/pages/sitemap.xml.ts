/**
 * /sitemap.xml — lists every public page and profile image so Google Search & Google Images can index them.
 * Built automatically at build time; new articles are added without any extra work.
 */
import type { APIRoute } from 'astro';
import { freelanceMode, siteConfig, showPhoto } from '../config/site';
import { getPublishedPosts, getPostUrl, getCategoryUrl, getTagUrl } from '../lib/posts';

const escapeXml = (str: string) =>
  str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL(siteConfig.url);
  const posts = await getPublishedPosts();
  const today = new Date().toISOString().slice(0, 10);
  const portraitUrl = showPhoto ? new URL('/images/ravi-prakash-portrait-navy-balanced.png', base).href : undefined;

  const pages: { path: string; lastmod: string; changefreq: string; priority: string; withPortrait?: boolean }[] = [
    { path: '/', lastmod: today, changefreq: 'weekly', priority: '1.0', withPortrait: true },
    { path: '/experience/', lastmod: today, changefreq: 'monthly', priority: '0.9' },
    { path: '/recognition/', lastmod: today, changefreq: 'monthly', priority: '0.8' },
    { path: '/about/', lastmod: today, changefreq: 'monthly', priority: '0.8', withPortrait: true },
    ...(freelanceMode ? [{ path: '/services/', lastmod: today, changefreq: 'monthly', priority: '0.7' }] : []),
    { path: '/blog/', lastmod: today, changefreq: 'weekly', priority: '0.8' },
    { path: '/contact/', lastmod: today, changefreq: 'yearly', priority: '0.6' },
    ...posts.map((post) => ({
      path: getPostUrl(post),
      lastmod: (post.data.updatedDate ?? post.data.pubDate).toISOString().slice(0, 10),
      changefreq: 'monthly',
      priority: '0.7',
    })),
    ...[...new Set(posts.map((p) => p.data.category))].map((c) => ({
      path: getCategoryUrl(c),
      lastmod: today,
      changefreq: 'monthly',
      priority: '0.4',
    })),
    ...[...new Set(posts.flatMap((p) => p.data.tags))].map((t) => ({
      path: getTagUrl(t),
      lastmod: today,
      changefreq: 'monthly',
      priority: '0.3',
    })),
  ];

  const urls = pages
    .map(({ path, lastmod, changefreq, priority, withPortrait }) => {
      const loc = escapeXml(new URL(path, base).href);
      const imageXml =
        withPortrait && portraitUrl
          ? `<image:image><image:loc>${escapeXml(portraitUrl)}</image:loc><image:title>${escapeXml(`${siteConfig.name} — ${siteConfig.role}`)}</image:title><image:caption>${escapeXml(`Portrait of ${siteConfig.name}, ${siteConfig.role}`)}</image:caption></image:image>`
          : '';
      return `  <url><loc>${loc}</loc><lastmod>${lastmod}</lastmod><changefreq>${changefreq}</changefreq><priority>${priority}</priority>${imageXml}</url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
