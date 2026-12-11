import type { MetadataRoute } from 'next';
import { api, settle } from '@/lib/api';
import { entryHref, SECTION_STYLES } from '@/lib/sections';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';
  const rooms = SECTION_STYLES.map((s) => ({ url: `${site}${s.route}`, changeFrequency: 'weekly' as const, priority: s.key === 'arrival' ? 1 : 0.8 }));
  const entries: MetadataRoute.Sitemap = [];
  for (let page = 1; page <= 20; page++) {
    const r = await settle(api.entries({ page, pageSize: 100 }));
    if (!r) break;
    entries.push(...r.data.map((e) => ({ url: `${site}${entryHref(e)}`, lastModified: e.publishedAt, priority: 0.6 })));
    if (page >= r.meta.totalPages) break;
  }
  return [...rooms, ...entries];
}
