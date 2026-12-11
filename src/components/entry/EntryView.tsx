import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import { LOCALE_NAMES, pick, t } from '@/lib/i18n';
import { styleOf } from '@/lib/sections';
import type { Locale, Media, PublicEntry } from '@/lib/types';
import { KindLabel, NatureBadge, VerificationBadge } from './Badges';
import { Folio, Plate } from './Cards';
import { ListeningRoom } from './ListeningRoom';
import { Motif } from '../art/Motifs';
import { Frieze } from '../art/Borders';

const Md = ({ children, lang }: { children: string; lang: string }) => (
  <div className="prose-mithila" lang={lang}><ReactMarkdown skipHtml>{children}</ReactMarkdown></div>
);

export function Figure({ m, className = '', priority = false }: { m: Media; className?: string; priority?: boolean }) {
  return (
    <figure className={className}>
      <div className="border-[1.5px] border-ink p-[6px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={m.url} alt={m.altText ?? ''} loading={priority ? 'eager' : 'lazy'} decoding="async" className="w-full border border-ink/60 object-cover" />
      </div>
      <figcaption className="mt-2 text-xs leading-relaxed text-ink-soft">
        {m.caption && <span className="text-ink">{m.caption} </span>}
        {m.isIllustration && <span className="mr-1 bg-haldi/40 px-1">Illustration</span>}
        <span>{m.creator}</span>{m.license && <> · {m.licenseUrl ? <a className="underline" href={m.licenseUrl} target="_blank" rel="noopener noreferrer">{m.license}</a> : m.license}</>}
        {m.sourcePageUrl && <> · <a className="underline" href={m.sourcePageUrl} target="_blank" rel="noopener noreferrer">source</a></>}
      </figcaption>
    </figure>
  );
}

function Attributes({ e }: { e: PublicEntry }) {
  const a = e.attributes as Record<string, unknown>;
  const rows: [string, string][] = [];
  const add = (label: string, v: unknown) => { if (v == null || v === '') return; rows.push([label, Array.isArray(v) ? v.join(', ') : String(v)]); };
  add('Life stage', typeof a.lifeStage === 'string' ? a.lifeStage.replace('_', ' ') : null);
  add('When', a.timing); add('Month', a.month); add('Lunar date', a.lunarDate); add('Duration', a.duration); add('Devotion to', a.deity);
  add('Performed by', a.performedBy); add('Place', a.place); add('Also called', a.alsoCalled); add('Occasion', a.occasion);
  add('Country', a.country); add('District', a.district); add('Role', a.role); add('Languages', a.languages); add('Honours', a.honours);
  add('Symbolism', a.symbolism); add('Botanical name', a.botanical); add('Geographical Indication', a.gi);
  add('Period', e.period); add('Date', e.dateLabel); add('Regions', e.regions.length ? e.regions : null);
  if (!rows.length) return null;
  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 border-y border-ink/20 py-4 text-sm">
      {rows.map(([k, v]) => (<div key={k} className="contents"><dt className="text-ink-soft">{k}</dt><dd className="capitalize-first">{v}</dd></div>))}
    </dl>
  );
}

function PhrasePanel({ a }: { a: Record<string, unknown> }) {
  if (!a.native) return null;
  return (
    <div className="my-8 border-[1.5px] border-night bg-night p-6 text-paper on-dark">
      <p lang="mai" className="font-deva text-4xl leading-snug text-haldi sm:text-5xl">{String(a.native)}</p>
      {typeof a.transliteration === 'string' && <p className="mt-2 font-display text-xl italic">{a.transliteration}</p>}
      {typeof a.meaning === 'string' && <p className="mt-3 text-paper/90">“{a.meaning}”</p>}
      {typeof a.usage === 'string' && <p className="mt-3 text-sm text-paper/70">{a.usage}</p>}
    </div>
  );
}

function FestivalDays({ days }: { days: { name: string; note: string }[] }) {
  return (
    <ol className="my-8 grid gap-px border-[1.5px] border-ink bg-ink sm:grid-cols-2 lg:grid-cols-4">
      {days.map((d, i) => (
        <li key={d.name} className="bg-paper p-4">
          <span className="font-display text-3xl text-terracotta">{i + 1}</span>
          <p className="font-display text-lg text-night">{d.name}</p>
          <p className="mt-1 text-sm text-ink-soft">{d.note}</p>
        </li>
      ))}
    </ol>
  );
}

export function EntryView({ e, locale }: { e: PublicEntry; locale: Locale }) {
  const d = t(locale);
  const tr = pick(e.translations, locale);
  const st = styleOf(e.section);
  const images = e.media.filter((m) => m.kind === 'image');
  const cover = images.find((m) => m.role === 'cover') ?? images[0];
  const gallery = images.filter((m) => m !== cover);
  const sound = e.media.filter((m) => m.kind === 'audio' || m.kind === 'video_embed');
  const otherLangs = (['mai', 'anp', 'hi', 'en'] as Locale[]).filter((l) => l !== tr.used && e.translations[l]?.title);
  const a = e.attributes as Record<string, unknown>;

  return (
    <article>
      {e.preview && <div role="status" className="bg-terracotta px-4 py-2 text-center text-sm text-paper">Preview of an unpublished working copy. Not visible to the public.</div>}
      <header className="relative overflow-hidden border-b border-ink/15">
        <div className="mx-auto grid max-w-[1320px] gap-10 px-4 pb-12 pt-10 sm:px-6 lg:grid-cols-12 lg:pt-16">
          <div className="lg:col-span-7">
            <nav aria-label="Breadcrumb" className="text-sm text-ink-soft">
              <Link href={st.route} className="hover:text-night"><span className="text-terracotta">{st.no}</span> {st.title}</Link> <span aria-hidden>/</span> <KindLabel kind={e.kind} />
            </nav>
            <h1 lang={tr.used} className="mt-4 font-display text-[clamp(2.4rem,6vw,4.6rem)] leading-[1.02] text-night">{tr.title}</h1>
            {tr.subtitle && <p lang={tr.used} className="mt-3 font-display text-2xl italic text-ink-soft">{tr.subtitle}</p>}
            {otherLangs.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1">
                {otherLangs.map((l) => <li key={l} className="text-lg"><span lang={l} className="font-deva text-night">{e.translations[l]!.title}</span> <span className="text-xs text-ink-soft">{LOCALE_NAMES[l]}</span></li>)}
              </ul>
            )}
            {tr.summary && <p lang={tr.used} className="mt-6 max-w-2xl text-xl leading-relaxed text-ink">{tr.summary}</p>}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <NatureBadge nature={e.nature} /><VerificationBadge v={e.verification} />
              {e.isIllustrative && <span className="bg-haldi/40 px-2 text-xs">Illustrative</span>}
            </div>
            {tr.used !== locale && <p className="mt-4 border-l-2 border-terracotta pl-3 text-sm text-ink-soft" lang={locale === 'anp' ? 'hi' : locale}>{d.translationMissing}: {LOCALE_NAMES[tr.used]}.</p>}
          </div>
          <div className="lg:col-span-5">
            {cover ? <Figure m={cover} priority /> : (
              <div className="flex aspect-[4/3] items-center justify-center border-[1.5px] border-ink paper-deep">
                <Motif name={st.motif} className="h-2/3 w-2/3" title={`${d.illustration}: ${st.motif}`} />
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1320px] gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <PhrasePanel a={a} />
          {Array.isArray(a.days) && <FestivalDays days={a.days as { name: string; note: string }[]} />}
          {tr.body && <Md lang={tr.body === e.translations.en?.body ? 'en' : tr.used}>{tr.body}</Md>}
          {tr.significance && (
            <section className="mt-10 bg-night p-6 text-paper on-dark">
              <h2 className="font-display text-sm uppercase tracking-[0.2em] text-haldi">{d.significance}</h2>
              <p className="mt-2 font-display text-xl leading-relaxed">{tr.significance}</p>
            </section>
          )}
          {sound.length > 0 && <div className="mt-12"><h2 className="mb-4 font-display text-2xl text-night">{d.listen}</h2><ListeningRoom items={sound} /></div>}
          {gallery.length > 0 && (
            <section className="mt-12">
              <h2 className="mb-4 font-display text-2xl text-night">{d.gallery}</h2>
              <div className="columns-1 gap-6 sm:columns-2 [&>*]:mb-6 [&>*]:break-inside-avoid">{gallery.map((m) => <Figure key={m.id} m={m} />)}</div>
            </section>
          )}
        </div>

        <aside className="space-y-8 lg:col-span-4 lg:col-start-9">
          <Attributes e={e} />
          {tr.regionalVariation && (
            <section className="border-l-[3px] border-terracotta bg-paper-deep/70 p-5">
              <h2 className="font-display text-lg text-night">{d.regionalVariation}</h2>
              <p className="mt-2 text-[0.95rem] text-ink">{tr.regionalVariation}</p>
            </section>
          )}
          <section>
            <h2 className="font-display text-lg text-night">{d.sources}</h2>
            {e.sources.length ? (
              <ol className="mt-3 space-y-3 text-sm">
                {e.sources.map((s, i) => (
                  <li key={s.id} className="grid grid-cols-[1.5rem_1fr]">
                    <span className="font-display text-terracotta">{i + 1}.</span>
                    <span>
                      {s.url ? <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-night underline decoration-terracotta underline-offset-2">{s.title}</a> : s.title}
                      <span className="block text-ink-soft">{[s.author, s.institution, s.year].filter(Boolean).join(' · ')}{s.locator ? ` · ${s.locator}` : ''}</span>
                      <span className="text-xs uppercase tracking-wide text-ink-soft">{s.sourceType}</span>
                    </span>
                  </li>
                ))}
              </ol>
            ) : <p className="mt-2 text-sm text-ink-soft">{d.noSources}</p>}
          </section>
          <p className="text-xs text-ink-soft">{d.updated} {new Date(e.publishedAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })} · <Link href="/contribute" className="underline">Suggest a correction</Link></p>
        </aside>
      </div>

      {(e.related.length > 0 || e.more.length > 0) && (
        <section className="paper-deep border-t border-ink/15">
          <div className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6">
            <Frieze />
            {e.related.length > 0 && (
              <>
                <h2 className="mt-8 font-display text-3xl text-night">{d.related}</h2>
                <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{e.related.slice(0, 8).map((r) => r.cover ? <Folio key={r.id} e={r} locale={locale} /> : <Plate key={r.id} e={r} locale={locale} />)}</div>
              </>
            )}
            {e.more.length > 0 && (
              <>
                <h2 className="mt-14 font-display text-2xl text-night">{d.more}: {st.title}</h2>
                <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{e.more.slice(0, 6).map((r) => <Plate key={r.id} e={r} locale={locale} />)}</div>
              </>
            )}
          </div>
        </section>
      )}
    </article>
  );
}
