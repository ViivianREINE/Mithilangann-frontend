import Link from 'next/link';
import type { ReactNode } from 'react';
import { KIND_LABEL, t } from '@/lib/i18n';
import type { SectionStyle } from '@/lib/sections';
import type { EntryCard, Locale, PageMeta } from '@/lib/types';
import { Motif } from '../art/Motifs';
import { Folio, Plate } from '../entry/Cards';

const THEME = {
  paper: 'bg-transparent text-ink',
  deep: 'paper-deep text-ink',
  night: 'night-sky on-dark',
  dusk: 'dusk on-dark',
} as const;

/** Section opening. Composition differs by theme; the numbered plate is the museum's room label. */
export function SectionHero({ s, total, children }: { s: SectionStyle; total?: number; children?: ReactNode }) {
  const dark = s.theme === 'night' || s.theme === 'dusk';
  return (
    <header className={`relative overflow-hidden border-b border-ink/15 ${THEME[s.theme]}`}>
      <div className="mx-auto grid max-w-[1320px] items-end gap-8 px-4 pb-14 pt-14 sm:px-6 md:grid-cols-12 lg:pb-20 lg:pt-24">
        <div className="md:col-span-8">
          <p className={`flex items-center gap-3 text-sm uppercase tracking-[0.25em] ${dark ? 'text-haldi' : 'text-terracotta'}`}>
            <span className="font-display text-5xl normal-case tracking-normal">{s.no}</span><span aria-hidden className="h-px w-12 bg-current" />Room
          </p>
          <h1 className={`mt-4 font-display text-[clamp(2.8rem,8vw,6.5rem)] leading-[0.95] ${dark ? 'text-paper' : 'text-night'}`}>{s.title}</h1>
          <p lang="mai" className={`mt-2 font-deva text-[clamp(1.6rem,3.5vw,2.6rem)] ${dark ? 'text-haldi' : 'text-terracotta'}`}>{s.deva}</p>
          <p className={`mt-6 max-w-2xl text-xl leading-relaxed ${dark ? 'text-paper/85' : 'text-ink-soft'}`}>{s.lede}</p>
          {typeof total === 'number' && <p className={`mt-4 text-sm ${dark ? 'text-paper/60' : 'text-ink-soft'}`}>{total} published entries in this room</p>}
        </div>
        <div className="relative md:col-span-4">
          <Motif name={s.motif} className="mx-auto h-56 w-56 drop-shadow-[0_2px_0_rgba(0,0,0,0.15)] md:h-72 md:w-72" title={`Illustration: ${s.title} motif`} />
        </div>
      </div>
      {children}
    </header>
  );
}

/** Kind chips + search within the room. Plain GET form: works without JavaScript and is shareable by URL. */
export function FilterBar({ route, kinds, counts, active, q, locale }: { route: string; kinds: string[]; counts: Record<string, number>; active?: string; q?: string; locale: Locale }) {
  const d = t(locale);
  const href = (k?: string) => { const p = new URLSearchParams(); if (k) p.set('kind', k); if (q) p.set('q', q); const s = p.toString(); return `${route}${s ? `?${s}` : ''}#archive`; };
  return (
    <div id="archive" className="flex scroll-mt-24 flex-col gap-4 border-y border-ink/20 py-4 lg:flex-row lg:items-center">
      <nav aria-label={d.filter} className="flex flex-wrap gap-2">
        <Link href={href()} aria-current={!active ? 'page' : undefined} className={`min-h-9 border px-3 py-1 text-sm ${!active ? 'border-night bg-night text-paper' : 'border-ink/30 hover:border-night'}`}>{d.all}</Link>
        {kinds.filter((k) => counts[k]).map((k) => (
          <Link key={k} href={href(k)} aria-current={active === k ? 'page' : undefined} className={`min-h-9 border px-3 py-1 text-sm ${active === k ? 'border-night bg-night text-paper' : 'border-ink/30 hover:border-night'}`}>
            {KIND_LABEL[k] ?? k} <span className="opacity-60">{counts[k]}</span>
          </Link>
        ))}
      </nav>
      <form action={`${route}#archive`} method="get" role="search" className="flex lg:ml-auto">
        {active && <input type="hidden" name="kind" value={active} />}
        <label htmlFor={`q-${route}`} className="sr-only">{d.search}</label>
        <input id={`q-${route}`} name="q" defaultValue={q} placeholder={d.searchPlaceholder} className="min-h-10 w-full border border-ink/40 bg-paper px-3 text-sm placeholder:text-ink-soft/70 lg:w-72" />
        <button className="min-h-10 bg-night px-4 text-sm text-paper">{d.search}</button>
      </form>
    </div>
  );
}

export function Pagination({ meta, route, params, locale }: { meta: PageMeta; route: string; params: Record<string, string | undefined>; locale: Locale }) {
  if (meta.totalPages <= 1) return null;
  const d = t(locale);
  const href = (p: number) => { const u = new URLSearchParams(Object.entries(params).filter(([, v]) => v) as [string, string][]); u.set('page', String(p)); return `${route}?${u}#archive`; };
  return (
    <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-2 text-sm">
      {meta.page > 1 ? <Link href={href(meta.page - 1)} className="min-h-10 border border-ink/40 px-4 py-2 hover:border-night">← {d.prev}</Link> : <span className="min-h-10 px-4 py-2 opacity-40">← {d.prev}</span>}
      <span className="px-3">{d.page} {meta.page} / {meta.totalPages}</span>
      {meta.page < meta.totalPages ? <Link href={href(meta.page + 1)} className="min-h-10 border border-ink/40 px-4 py-2 hover:border-night">{d.next} →</Link> : <span className="min-h-10 px-4 py-2 opacity-40">{d.next} →</span>}
    </nav>
  );
}

/** Asymmetric editorial grid: first item large, then a rhythm of image folios and text plates. */
export function ArchiveGrid({ items, locale, dark = false }: { items: EntryCard[]; locale: Locale; dark?: boolean }) {
  if (!items.length) return <EmptyState locale={locale} />;
  const [lead, ...rest] = items;
  return (
    <div className="grid gap-x-8 gap-y-12 md:grid-cols-6 lg:grid-cols-12">
      <div className="md:col-span-6 lg:col-span-7">{lead.cover ? <Folio e={lead} locale={locale} size="lg" /> : <Plate e={lead} locale={locale} dark={dark} />}</div>
      <div className="grid gap-8 md:col-span-6 lg:col-span-5">{rest.slice(0, 2).map((e) => <Plate key={e.id} e={e} locale={locale} dark={dark} />)}</div>
      {rest.slice(2).map((e, i) => (
        <div key={e.id} className={`md:col-span-3 lg:col-span-4 ${i % 5 === 3 ? 'lg:translate-y-8' : ''}`}>
          {e.cover ? <Folio e={e} locale={locale} /> : <Plate e={e} locale={locale} dark={dark} />}
        </div>
      ))}
    </div>
  );
}

export function EmptyState({ locale, children }: { locale: Locale; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3 border border-dashed border-ink/40 px-6 py-14 text-center">
      <Motif name="Lamp" className="h-16 w-16" />
      <p className="font-display text-xl text-night">{t(locale).noResults}</p>
      {children}
    </div>
  );
}

export function ArchiveUnavailable({ locale }: { locale: Locale }) {
  const d = t(locale);
  return (
    <div role="alert" className="mx-auto my-16 flex max-w-xl flex-col items-center gap-3 border-[1.5px] border-terracotta px-6 py-12 text-center">
      <Motif name="Lamp" className="h-16 w-16" />
      <p className="font-display text-2xl text-night">{d.errorTitle}</p>
      <p className="text-ink-soft">{d.errorBody}</p>
    </div>
  );
}

export function SectionHeading({ kicker, title, deva, children, dark = false }: { kicker?: string; title: string; deva?: string; children?: ReactNode; dark?: boolean }) {
  return (
    <div className="max-w-3xl">
      {kicker && <p className={`text-sm uppercase tracking-[0.22em] ${dark ? 'text-haldi' : 'text-terracotta'}`}>{kicker}</p>}
      <h2 className={`mt-2 font-display text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.05] ${dark ? 'text-paper' : 'text-night'}`}>{title}</h2>
      {deva && <p lang="mai" className={`font-deva text-2xl ${dark ? 'text-haldi' : 'text-terracotta'}`}>{deva}</p>}
      {children && <div className={`mt-4 text-lg ${dark ? 'text-paper/80' : 'text-ink-soft'}`}>{children}</div>}
    </div>
  );
}
