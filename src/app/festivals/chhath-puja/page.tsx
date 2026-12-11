import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import { api, ApiUnavailable } from '@/lib/api';
import { getLocale } from '@/lib/locale';
import { pick } from '@/lib/i18n';
import { entryHref } from '@/lib/sections';
import { SunFace, Soop, Lamp, Fish } from '@/components/art/Motifs';
import { Figure } from '@/components/entry/EntryView';
import { ListeningRoom } from '@/components/entry/ListeningRoom';
import { NatureBadge, VerificationBadge } from '@/components/entry/Badges';
import { ArchiveUnavailable } from '@/components/section/SectionParts';
import { Plate } from '@/components/entry/Cards';

export const metadata: Metadata = { title: 'Chhath Puja at the ghat', description: 'The four days of Chhath: Nahay-khay, Kharna, Sandhya arghya and Usha arghya, with songs, photographs and sources.' };

/** The four days, each painted in the light of its hour: morning, night, dusk, dawn. */
const LIGHT = [
  { bg: 'linear-gradient(180deg,#F4E9D9 0%,#EADBC4 100%)', ink: 'text-ink', hour: 'Morning', motif: 'water' },
  { bg: 'linear-gradient(180deg,#1b0d27 0%,#42205D 100%)', ink: 'text-paper', hour: 'Night', motif: 'lamp' },
  { bg: 'linear-gradient(180deg,#42205D 0%,#79509B 45%,#C65C42 80%,#D5A64C 100%)', ink: 'text-paper', hour: 'Dusk', motif: 'sunset' },
  { bg: 'linear-gradient(180deg,#120A18 0%,#42205D 35%,#C65C42 75%,#F4E9D9 100%)', ink: 'text-paper', hour: 'Dawn', motif: 'sunrise' },
] as const;

function Water({ light = false }: { light?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 1200 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-24 w-full">
      {[0, 1, 2].map((r) => <path key={r} d={`M0 ${40 + r * 28} Q150 ${25 + r * 28} 300 ${40 + r * 28} T600 ${40 + r * 28} T900 ${40 + r * 28} T1200 ${40 + r * 28} V120 H0 Z`} fill={light ? '#79509B' : '#120A18'} opacity={0.25 + r * 0.2} />)}
    </svg>
  );
}

export default async function ChhathPage() {
  const locale = await getLocale();
  let e;
  try { e = await api.entry('chhath-puja'); } catch (err) {
    if (err instanceof ApiUnavailable && err.status === 404) notFound();
    return <ArchiveUnavailable locale={locale} />;
  }
  const tr = pick(e.translations, locale);
  const days = (e.attributes.days as { name: string; note: string }[] | undefined) ?? [];
  const images = e.media.filter((m) => m.kind === 'image');
  const sound = e.media.filter((m) => m.kind === 'video_embed' || m.kind === 'audio');
  const a = e.attributes as Record<string, string>;

  return (
    <article>
      <header className="dusk on-dark relative overflow-hidden">
        <div className="mx-auto grid min-h-[86dvh] max-w-[1320px] items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-12">
          <div className="relative z-10 md:col-span-7">
            <nav className="text-sm text-paper/70"><Link href="/festivals" className="hover:text-haldi">06 Festivals</Link> / Chhath</nav>
            <h1 className="mt-4 font-display text-[clamp(3.4rem,10vw,8rem)] leading-[0.9]">{tr.title}</h1>
            <p lang="mai" className="mt-2 font-deva text-4xl text-haldi">{e.translations.mai?.title ?? 'छठि'} <span lang="hi" className="text-paper/70">· {e.translations.hi?.title}</span></p>
            <p className="mt-6 max-w-xl text-xl text-paper/90">{tr.summary}</p>
            <dl className="mt-8 grid max-w-xl grid-cols-2 gap-4 text-sm">
              <div><dt className="text-paper/60">When</dt><dd>{a.lunarDate}</dd></div>
              <div><dt className="text-paper/60">Devotion to</dt><dd>{a.deity}</dd></div>
            </dl>
            <div className="mt-6 flex flex-wrap gap-3"><NatureBadge nature={e.nature} dark /><VerificationBadge v={e.verification} dark /></div>
          </div>
          <div className="relative flex justify-center md:col-span-5">
            <SunFace className="h-72 w-72 md:h-[26rem] md:w-[26rem]" title="Original illustration: the sun with a face" />
          </div>
        </div>
        <Water />
      </header>

      <ol aria-label="The four days of Chhath">
        {days.map((d, i) => {
          const L = LIGHT[i] ?? LIGHT[0];
          return (
            <li key={d.name} className={`relative overflow-hidden ${L.ink} ${i > 0 ? 'on-dark' : ''}`} style={{ backgroundImage: `var(--paper-fibres), ${L.bg}` }}>
              <div className="mx-auto grid min-h-[70dvh] max-w-[1320px] items-center gap-10 px-4 py-20 sm:px-6 md:grid-cols-12">
                <div className="reveal md:col-span-6">
                  <p className={`text-sm uppercase tracking-[0.25em] ${i === 0 ? 'text-terracotta' : 'text-haldi'}`}>Day {i + 1} · {L.hour}</p>
                  <h2 className="mt-2 font-display text-[clamp(2.6rem,7vw,5.5rem)] leading-none">{d.name}</h2>
                  <p className="mt-6 max-w-lg text-xl leading-relaxed">{d.note}</p>
                </div>
                <div aria-hidden className="relative flex h-64 items-center justify-center md:col-span-6">
                  {L.motif === 'water' && <Fish className="anim-swim h-32 w-64" />}
                  {L.motif === 'lamp' && <div className="flex gap-6">{[0, 1, 2].map((k) => <Lamp key={k} className="h-24 w-24" />)}</div>}
                  {L.motif === 'sunset' && <><SunFace className="h-56 w-56 translate-y-10" /><Soop className="absolute bottom-0 left-[12%] h-28 w-32 -rotate-12" /></>}
                  {L.motif === 'sunrise' && <><SunFace className="h-60 w-60 -translate-y-4" /><Soop className="absolute bottom-2 right-[12%] h-28 w-32 rotate-12" /></>}
                </div>
              </div>
              {i >= 2 && <Water light={i === 3} />}
            </li>
          );
        })}
      </ol>

      <div className="mx-auto grid max-w-[1320px] gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="prose-mithila" lang="en"><ReactMarkdown skipHtml>{tr.body ?? ''}</ReactMarkdown></div>
          {tr.significance && <p className="mt-8 border-l-[3px] border-terracotta pl-4 font-display text-2xl leading-snug text-night">{tr.significance}</p>}
        </div>
        <aside className="space-y-6 lg:col-span-4 lg:col-start-9">
          {tr.regionalVariation && <div className="border-l-[3px] border-terracotta bg-paper-deep/70 p-5"><h2 className="font-display text-lg text-night">Regional variation</h2><p className="mt-2 text-sm">{tr.regionalVariation}</p></div>}
          <div>
            <h2 className="font-display text-lg text-night">Sources</h2>
            <ol className="mt-2 space-y-2 text-sm">{e.sources.map((s) => <li key={s.id}>{s.url ? <a href={s.url} className="text-night underline decoration-terracotta" target="_blank" rel="noopener noreferrer">{s.title}</a> : s.title}</li>)}</ol>
          </div>
        </aside>
      </div>

      {sound.length > 0 && (
        <section className="on-dark night-sky">
          <div className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6">
            <h2 className="font-display text-4xl">Chhath geet</h2>
            <p className="mt-2 max-w-2xl text-paper/80">The songs sung while cooking prasad and walking to the ghat. Recordings play from their official publishers.</p>
            <div className="mt-8"><ListeningRoom items={sound} /></div>
          </div>
        </section>
      )}

      {images.length > 0 && (
        <section className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6">
          <h2 className="font-display text-4xl text-night">At the ghats</h2>
          <p className="mt-2 text-ink-soft">Photographs shared on Wikimedia Commons by their photographers, credited below each image.</p>
          <div className="mt-8 columns-1 gap-6 sm:columns-2 lg:columns-3 [&>*]:mb-6 [&>*]:break-inside-avoid">{images.map((m) => <Figure key={m.id} m={m} />)}</div>
        </section>
      )}

      {e.related.length > 0 && (
        <section className="paper-deep">
          <div className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6">
            <h2 className="font-display text-3xl text-night">Around Chhath</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{e.related.map((r) => <Plate key={r.id} e={r} locale={locale} />)}</div>
            <Link href={entryHref({ section: 'festivals', slug: 'sama-chakeva' })} className="mt-8 inline-block text-night underline decoration-terracotta underline-offset-4">Next in the festival year: Sama-Chakeva →</Link>
          </div>
        </section>
      )}
    </article>
  );
}
