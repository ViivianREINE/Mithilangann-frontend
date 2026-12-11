import type { Metadata } from 'next';
import { api, settle } from '@/lib/api';
import { getLocale } from '@/lib/locale';
import { t } from '@/lib/i18n';
import { SECTION_STYLES } from '@/lib/sections';
import { Row } from '@/components/entry/Cards';
import { ArchiveUnavailable, EmptyState, Pagination, SectionHeading } from '@/components/section/SectionParts';

export const metadata: Metadata = { title: 'Search', robots: { index: false } };
type SP = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? '';

export default async function SearchPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const q = one(sp.q).trim().slice(0, 200);
  const section = one(sp.section);
  const page = Math.max(1, Number(one(sp.page)) || 1);
  const locale = await getLocale();
  const d = t(locale);
  const res = q ? await settle(api.search(q, { section: section || undefined, page, pageSize: 20 })) : null;
  return (
    <div className="mx-auto max-w-[1100px] px-4 py-14 sm:px-6">
      <SectionHeading kicker="The whole archive" title={d.search} deva="ताकू">Search works in English and in Devanagari: try <em>Chhath</em>, <em>कोहबर</em>, <em>Vidyapati</em> or <em>makhana</em>.</SectionHeading>
      <form role="search" method="get" action="/search" className="mt-8 grid gap-3 sm:grid-cols-[1fr_14rem_auto]">
        <label htmlFor="q" className="sr-only">{d.search}</label>
        <input id="q" name="q" defaultValue={q} autoFocus placeholder={d.searchPlaceholder} className="min-h-12 border-[1.5px] border-ink bg-paper px-4 text-lg" />
        <label htmlFor="section" className="sr-only">Room</label>
        <select id="section" name="section" defaultValue={section} className="min-h-12 border-[1.5px] border-ink bg-paper px-3">
          <option value="">All rooms</option>
          {SECTION_STYLES.slice(1).map((s) => <option key={s.key} value={s.key}>{s.no} {s.title}</option>)}
        </select>
        <button className="min-h-12 bg-night px-6 text-paper hover:bg-plum">{d.search}</button>
      </form>
      <div id="archive" className="mt-10" aria-live="polite">
        {!q ? null : !res ? <ArchiveUnavailable locale={locale} /> : res.data.length === 0 ? <EmptyState locale={locale}><p className="text-sm text-ink-soft">Try a different spelling (Chhath, Chhat, छठ) or a broader word.</p></EmptyState> : (
          <>
            <p className="mb-2 text-sm text-ink-soft">{res.meta.total} {d.results} for “{q}”</p>
            <div className="border-t border-ink/15">{res.data.map((e) => <Row key={e.id} e={e} locale={locale} />)}</div>
            <Pagination meta={res.meta} route="/search" params={{ q, section }} locale={locale} />
          </>
        )}
      </div>
    </div>
  );
}
