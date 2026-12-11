import Link from 'next/link';
import { pick } from '@/lib/i18n';
import { entryHref, styleOf } from '@/lib/sections';
import type { EntryCard, Locale } from '@/lib/types';
import { KindLabel } from './Badges';
import { Motif } from '../art/Motifs';

function Title({ e, locale, className, dark = false }: { e: EntryCard; locale: Locale; className: string; dark?: boolean }) {
  const tr = pick(e.translations, locale);
  const mai = e.translations.mai?.title;
  return (
    <>
      <span lang={tr.used} className={`font-display ${className}`}>{tr.title}</span>
      {mai && tr.used !== 'mai' && <span lang="mai" className={`mt-0.5 block font-deva text-[0.95rem] ${dark ? 'text-haldi/90' : 'text-ink-soft'}`}>{mai}</span>}
    </>
  );
}

/** Image-led card with a painted double frame. */
export function Folio({ e, locale, size = 'md' }: { e: EntryCard; locale: Locale; size?: 'md' | 'lg' }) {
  const tr = pick(e.translations, locale);
  const st = styleOf(e.section);
  return (
    <Link href={entryHref(e)} className="group block h-full focus-visible:outline-offset-4">
      <article className="flex h-full flex-col">
        <div className="relative overflow-hidden border-[1.5px] border-ink p-[6px]">
          <div className="relative overflow-hidden border border-ink/60">
            {e.cover?.kind === 'image' ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={e.cover.url} alt={e.cover.altText ?? ''} loading="lazy" decoding="async"
                className={`w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] ${size === 'lg' ? 'aspect-[4/3]' : 'aspect-[5/4]'}`} />
            ) : (
              <div className={`flex items-center justify-center paper-deep ${size === 'lg' ? 'aspect-[4/3]' : 'aspect-[5/4]'}`}>
                <Motif name={st.motif} className="h-1/2 w-1/2 opacity-90" />
                <span className="absolute bottom-1.5 right-2 text-[0.65rem] uppercase tracking-wide text-ink-soft">Illustration</span>
              </div>
            )}
          </div>
        </div>
        <div className="flex flex-1 flex-col pt-3">
          <KindLabel kind={e.kind} />
          <h3 className="mt-0.5 leading-snug"><Title e={e} locale={locale} className={`${size === 'lg' ? 'text-2xl' : 'text-xl'} text-night group-hover:underline group-hover:decoration-terracotta group-hover:underline-offset-4`} /></h3>
          {tr.summary && <p lang={tr.used} className="mt-2 line-clamp-3 text-[0.95rem] text-ink-soft">{tr.summary}</p>}
          {e.dateLabel && <p className="mt-auto pt-3 text-xs uppercase tracking-wide text-ink-soft">{e.dateLabel}</p>}
        </div>
      </article>
    </Link>
  );
}

/** Text plate: for entries without photographs, carried by the section motif. */
export function Plate({ e, locale, dark = false }: { e: EntryCard; locale: Locale; dark?: boolean }) {
  const tr = pick(e.translations, locale);
  const st = styleOf(e.section);
  return (
    <Link href={entryHref(e)} className="group block h-full">
      <article className={`relative flex h-full flex-col border-[1.5px] p-5 transition-colors ${dark ? 'border-paper/40 hover:border-haldi' : 'border-ink/70 hover:border-night hover:bg-paper-deep/60'}`}>
        <Motif name={st.motif} className="absolute right-3 top-3 h-10 w-10 opacity-80 transition-transform group-hover:rotate-6" />
        <KindLabel kind={e.kind} className={dark ? 'text-haldi' : ''} />
        <h3 className="mt-1 max-w-[85%] leading-snug"><Title e={e} locale={locale} dark={dark} className={`text-xl ${dark ? 'text-paper' : 'text-night'}`} /></h3>
        {tr.summary && <p lang={tr.used} className={`mt-2 line-clamp-4 text-[0.95rem] ${dark ? 'text-paper/80' : 'text-ink-soft'}`}>{tr.summary}</p>}
        {e.dateLabel && <p className={`mt-auto pt-3 text-xs uppercase tracking-wide ${dark ? 'text-paper/60' : 'text-ink-soft'}`}>{e.dateLabel}</p>}
      </article>
    </Link>
  );
}

/** Dense row for search results and lists. */
export function Row({ e, locale }: { e: EntryCard; locale: Locale }) {
  const tr = pick(e.translations, locale);
  const st = styleOf(e.section);
  return (
    <Link href={entryHref(e)} className="group grid grid-cols-[3.5rem_1fr] items-start gap-4 border-b border-ink/15 py-4 hover:bg-paper-deep/50 sm:grid-cols-[5rem_1fr_10rem]">
      <div className="aspect-square overflow-hidden border border-ink/40">
        {e.cover?.kind === 'image'
          // eslint-disable-next-line @next/next/no-img-element
          ? <img src={e.cover.url} alt="" loading="lazy" className="h-full w-full object-cover" />
          : <div className="flex h-full items-center justify-center paper-deep"><Motif name={st.motif} className="h-3/4 w-3/4" /></div>}
      </div>
      <div>
        <KindLabel kind={e.kind} /> <span className="text-xs text-ink-soft">· {st.title}</span>
        <h3 className="leading-snug"><Title e={e} locale={locale} className="text-lg text-night group-hover:underline group-hover:decoration-terracotta" /></h3>
        {tr.summary && <p lang={tr.used} className="mt-1 line-clamp-2 text-sm text-ink-soft">{tr.summary}</p>}
      </div>
      <p className="hidden text-right text-xs uppercase tracking-wide text-ink-soft sm:block">{e.dateLabel ?? e.regions[0] ?? ''}</p>
    </Link>
  );
}
