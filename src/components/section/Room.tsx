import type { ReactNode } from 'react';
import { api, settle } from '@/lib/api';
import { getLocale } from '@/lib/locale';
import { styleOf } from '@/lib/sections';
import type { Locale, SectionInfo } from '@/lib/types';
import { ArchiveGrid, ArchiveUnavailable, FilterBar, Pagination, SectionHero, SectionHeading } from './SectionParts';
import { Frieze } from '../art/Borders';

export type SearchParams = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

/**
 * A museum room: hero, a room-specific feature (timeline, map, journey…), then the full filterable archive of the room.
 */
export async function Room({ section, searchParams, feature, archiveTitle }: {
  section: string; searchParams: SearchParams; archiveTitle?: string;
  feature?: (ctx: { locale: Locale; info: SectionInfo | undefined }) => Promise<ReactNode> | ReactNode;
}) {
  const s = styleOf(section);
  const sp = await searchParams;
  const kind = one(sp.kind)?.slice(0, 40);
  const q = one(sp.q)?.slice(0, 200);
  const page = Math.max(1, Number(one(sp.page)) || 1);
  const locale = await getLocale();
  const [sections, list] = await Promise.all([
    settle(api.sections()),
    settle(api.entries({ section, kind, q, page, pageSize: 18, sort: section === 'origins' ? 'chronological' : undefined })),
  ]);
  const info = sections?.find((x) => x.key === section);
  if (!list) return (<><SectionHero s={s} /><ArchiveUnavailable locale={locale} /></>);
  const featureNode = feature && !kind && !q && page === 1 ? await feature({ locale, info }) : null;
  return (
    <>
      <SectionHero s={s} total={info?.total} />
      {featureNode}
      <section className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6">
        <Frieze className="mb-10" />
        <SectionHeading kicker={`${s.no} · Archive`} title={archiveTitle ?? `Everything in ${s.title}`} />
        <div className="mt-8"><FilterBar route={s.route} kinds={info?.kinds ?? []} counts={info?.kindCounts ?? {}} active={kind} q={q} locale={locale} /></div>
        {q && <p className="mt-4 text-sm text-ink-soft">{list.meta.total} results for “{q}”</p>}
        <div className="mt-10"><ArchiveGrid items={list.data} locale={locale} /></div>
        <Pagination meta={list.meta} route={s.route} params={{ kind, q }} locale={locale} />
      </section>
    </>
  );
}
