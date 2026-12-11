import Link from 'next/link';
import { pick, t } from '@/lib/i18n';
import { entryHref } from '@/lib/sections';
import type { EntryCard, Locale } from '@/lib/types';
import { Motif, Lotus, Fish, SunFace, Soop, Lamp } from '../art/Motifs';
import { SectionHeading } from './SectionParts';
import { KindLabel } from '../entry/Badges';

const yearLabel = (y: number) => (y < 0 ? `${Math.abs(y)} BCE` : `${y} CE`);

/** Origins: a horizontal river of time on desktop, a vertical one on phones. */
export function Timeline({ items, locale }: { items: EntryCard[]; locale: Locale }) {
  if (!items.length) return null;
  return (
    <section className="on-dark night-sky border-b border-paper/10" aria-labelledby="timeline-h">
      <div className="mx-auto max-w-[1320px] px-4 pt-14 sm:px-6">
        <div id="timeline-h"><SectionHeading dark kicker="Timeline" title="Three thousand years, one courtyard">Dated entries only; traditional dates are marked as such in each entry.</SectionHeading></div>
      </div>
      <ol className="scrollbar-none mx-auto mt-10 flex max-w-[1320px] snap-x snap-mandatory flex-col gap-0 overflow-x-auto px-4 pb-16 sm:px-6 md:flex-row" tabIndex={0} aria-label="Timeline, scroll horizontally">
        {items.map((e, i) => {
          const tr = pick(e.translations, locale);
          return (
            <li key={e.id} className="relative shrink-0 snap-start md:w-72">
              <div aria-hidden className="absolute left-[7px] top-0 h-full w-px bg-haldi/50 md:left-0 md:top-[9px] md:h-px md:w-full" />
              <div aria-hidden className={`absolute left-0 top-1 h-4 w-4 rotate-45 border-2 border-haldi md:top-[2px] ${i % 2 ? 'bg-terracotta' : 'bg-night'}`} />
              <Link href={entryHref(e)} className="group block pb-8 pl-8 md:pl-0 md:pr-6 md:pt-8">
                <span className="font-display text-2xl text-haldi">{e.startYear != null ? yearLabel(e.startYear) : ''}</span>
                <span className="block text-xs uppercase tracking-wide text-paper/60">{e.dateLabel}</span>
                <span lang={tr.used} className="mt-2 block font-display text-xl leading-snug group-hover:underline group-hover:decoration-haldi">{tr.title}</span>
                {tr.summary && <span lang={tr.used} className="mt-1 line-clamp-3 block text-sm text-paper/70">{tr.summary}</span>}
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

const STAGES: { key: string; label: string; deva: string }[] = [
  { key: 'birth', label: 'Birth', deva: 'जन्म' }, { key: 'infancy', label: 'Infancy', deva: 'शैशव' }, { key: 'childhood', label: 'Childhood', deva: 'बचपन' },
  { key: 'youth', label: 'Coming of age', deva: 'किशोरावस्था' }, { key: 'marriage', label: 'Marriage', deva: 'विवाह' }, { key: 'married_life', label: 'Married life', deva: 'गृहस्थ' },
  { key: 'death', label: 'Death', deva: 'मृत्यु' }, { key: 'remembrance', label: 'Remembrance', deva: 'स्मरण' },
];

/** Life & Rituals: a single path from birth to remembrance, painted as a winding line of lotus nodes. */
export function LifeJourney({ items, locale }: { items: EntryCard[]; locale: Locale }) {
  const d = t(locale);
  const byStage = STAGES.map((s) => ({ ...s, rites: items.filter((e) => (e.attributes as { lifeStage?: string }).lifeStage === s.key) })).filter((s) => s.rites.length);
  if (!byStage.length) return null;
  return (
    <section className="border-b border-ink/15" aria-labelledby="journey-h">
      <div className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6">
        <div id="journey-h"><SectionHeading kicker="The journey" title={d.lifeJourney} deva="जन्म सँ स्मरण धरि">Rites are listed in the order they come in a life. Each family keeps its own customs; every entry notes how practices vary.</SectionHeading></div>
        <ol className="relative mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {byStage.map((s, i) => (
            <li key={s.key} className="reveal relative border-t-[1.5px] border-ink pt-5">
              <span aria-hidden className="absolute -top-[13px] left-0 bg-paper pr-2"><Lotus className="h-6 w-6" /></span>
              <p className="font-display text-sm text-terracotta">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="font-display text-2xl text-night">{s.label}</h3>
              <p lang="hi" className="font-deva text-ink-soft">{s.deva}</p>
              <ul className="mt-3 space-y-2">
                {s.rites.map((e) => {
                  const tr = pick(e.translations, locale);
                  return (
                    <li key={e.id}>
                      <Link href={entryHref(e)} className="group block">
                        <span lang={tr.used} className="font-display text-lg text-night underline decoration-transparent underline-offset-4 group-hover:decoration-terracotta">{tr.title}</span>
                        {typeof e.attributes.timing === 'string' && <span className="block text-sm text-ink-soft">{e.attributes.timing as string}</span>}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Festivals: the twelve Mithila months as a painted ring of cells. */
export function FestivalCalendar({ months, festivals, locale }: { months: string[]; festivals: EntryCard[]; locale: Locale }) {
  const d = t(locale);
  return (
    <section className="border-b border-ink/15 paper-deep" aria-labelledby="cal-h">
      <div className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6">
        <div id="cal-h"><SectionHeading kicker="Calendar" title={d.calendar} deva="पाबनिक बरख">Mithila follows a lunisolar calendar, so dates move each year against the Gregorian calendar. Months run from Baisakh (April–May) to Chait (March–April).</SectionHeading></div>
        <ol className="mt-10 grid grid-cols-2 gap-px border-[1.5px] border-ink bg-ink sm:grid-cols-3 lg:grid-cols-6">
          {months.map((m, i) => {
            const fs = festivals.filter((f) => String(f.attributes.month ?? '').toLowerCase() === m.toLowerCase());
            return (
              <li key={m} className={`min-h-36 p-3 ${fs.length ? 'bg-paper' : 'bg-paper-deep'}`}>
                <p className="flex items-baseline justify-between"><span className="font-display text-lg text-night">{m}</span><span className="text-xs text-ink-soft">{String(i + 1).padStart(2, '0')}</span></p>
                <ul className="mt-2 space-y-1.5">
                  {fs.map((f) => {
                    const tr = pick(f.translations, locale);
                    return <li key={f.id}><Link href={entryHref(f)} className="block border-l-[3px] border-terracotta pl-2 text-sm leading-snug text-ink hover:text-night hover:underline"><span lang={tr.used}>{tr.title}</span></Link></li>;
                  })}
                </ul>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/** Festivals: the Chhath doorway, leading to the dedicated experience. */
export function ChhathBanner() {
  return (
    <section className="dusk on-dark relative overflow-hidden" aria-labelledby="chhath-b">
      <div className="mx-auto grid max-w-[1320px] items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="text-sm uppercase tracking-[0.22em] text-haldi">Featured experience</p>
          <h2 id="chhath-b" className="mt-2 font-display text-[clamp(2.4rem,6vw,4.8rem)] leading-none">Chhath at the ghat</h2>
          <p lang="hi" className="mt-1 font-deva text-3xl text-haldi">छठि</p>
          <p className="mt-5 max-w-xl text-lg text-paper/85">Four days of purity and fasting, from Nahay-khay to the dawn offering. Walk through them as the light changes from dusk to sunrise.</p>
          <Link href="/festivals/chhath-puja" className="mt-8 inline-flex min-h-12 items-center gap-3 bg-haldi px-6 font-semibold text-kajal hover:bg-paper">Enter the Chhath experience <span aria-hidden>→</span></Link>
        </div>
        <div className="relative flex justify-center md:col-span-5">
          <SunFace className="h-64 w-64 md:h-80 md:w-80" title="Illustration: the sun with a face, as painted in Mithila" />
          <Soop className="absolute -bottom-6 left-4 h-28 w-32 -rotate-12" /><Lamp className="absolute -bottom-2 right-6 h-20 w-20" />
        </div>
      </div>
    </section>
  );
}

const TIRHUTA_CONSONANTS: [string, string, string][] = [
  [String.fromCodePoint(0x1148f), 'क', 'ka'], [String.fromCodePoint(0x11490), 'ख', 'kha'], [String.fromCodePoint(0x11491), 'ग', 'ga'], [String.fromCodePoint(0x11492), 'घ', 'gha'],
  [String.fromCodePoint(0x11494), 'च', 'ca'], [String.fromCodePoint(0x11496), 'ज', 'ja'], [String.fromCodePoint(0x1149e), 'त', 'ta'], [String.fromCodePoint(0x114a0), 'द', 'da'],
  [String.fromCodePoint(0x114a2), 'न', 'na'], [String.fromCodePoint(0x114a3), 'प', 'pa'], [String.fromCodePoint(0x114a5), 'ब', 'ba'], [String.fromCodePoint(0x114a7), 'म', 'ma'],
  [String.fromCodePoint(0x114a8), 'य', 'ya'], [String.fromCodePoint(0x114a9), 'र', 'ra'], [String.fromCodePoint(0x114aa), 'ल', 'la'], [String.fromCodePoint(0x114ae), 'स', 'sa'],
];

/** Language: a specimen of Tirhuta characters rendered from Unicode with Noto Sans Tirhuta, beside Devanagari. */
export function ScriptSpecimen({ phrases, locale }: { phrases: EntryCard[]; locale: Locale }) {
  return (
    <section className="border-b border-ink/15" aria-labelledby="script-h">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div id="script-h"><SectionHeading kicker="Mithilakshar" title="Tirhuta, Mithila’s own script" deva="तिरहुता">Rendered from Unicode (U+11480–U+114DF). Each letter is shown with its Devanagari equivalent.</SectionHeading></div>
          <ol className="mt-8 grid grid-cols-4 gap-px border-[1.5px] border-ink bg-ink sm:grid-cols-8 lg:grid-cols-4 xl:grid-cols-8">
            {TIRHUTA_CONSONANTS.map(([tir, dev, lat]) => (
              <li key={lat} className="flex flex-col items-center bg-paper py-3">
                <span lang="mai-Tirh" className="font-tirhuta text-4xl leading-tight text-night">{tir}</span>
                <span lang="mai" className="font-deva text-lg text-terracotta">{dev}</span>
                <span className="text-xs text-ink-soft">{lat}</span>
              </li>
            ))}
          </ol>
          <Link href="/language/tirhuta-script" className="mt-4 inline-block text-sm text-night underline decoration-terracotta underline-offset-4">The history of Tirhuta →</Link>
        </div>
        <div className="lg:col-span-6">
          <SectionHeading kicker="Say it in Maithili" title="Everyday words" deva="नित्यक बोली" />
          <ul className="mt-8 space-y-4">
            {phrases.map((p) => {
              const a = p.attributes as { native?: string; transliteration?: string; meaning?: string };
              return (
                <li key={p.id}>
                  <Link href={entryHref(p)} className="group grid grid-cols-[1fr_auto] items-center gap-4 border-[1.5px] border-ink p-4 hover:bg-night hover:text-paper">
                    <span><span lang="mai" className="block font-deva text-3xl text-night group-hover:text-haldi">{a.native ?? pick(p.translations, locale).title}</span>
                      {a.transliteration && <span className="font-display italic">{a.transliteration}</span>}
                      {a.meaning && <span className="block text-sm text-ink-soft group-hover:text-paper/80">{a.meaning}</span>}</span>
                    <span aria-hidden className="text-2xl text-terracotta">→</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="mt-4 text-sm text-ink-soft">Phrases are marked “awaiting community review” until native speakers confirm them. Angika phrases will appear once contributed by Angika speakers.</p>
        </div>
      </div>
    </section>
  );
}

/** Art: a salon-hang of painted works and craft, with credits visible on hover/focus and always on mobile. */
export function SalonWall({ items, locale }: { items: EntryCard[]; locale: Locale }) {
  const withImg = items.filter((e) => e.cover?.kind === 'image');
  if (!withImg.length) return null;
  return (
    <section className="on-dark bg-kajal py-16" aria-labelledby="salon-h">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <div id="salon-h"><SectionHeading dark kicker="The painted wall" title="Line, colour, and every space filled">Photographs are of works by named and unnamed Mithila artists, shared on Wikimedia Commons under open licences.</SectionHeading></div>
        <div className="mt-10 columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4 [&>*]:break-inside-avoid">
          {withImg.map((e) => {
            const tr = pick(e.translations, locale);
            return (
              <Link key={e.id} href={entryHref(e)} className="group relative block border-[6px] border-paper bg-paper">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={e.cover!.url} alt={e.cover!.altText ?? ''} loading="lazy" className="w-full" />
                <span className="block bg-paper px-2 py-1.5 text-ink">
                  <KindLabel kind={e.kind} /><span lang={tr.used} className="block font-display leading-tight text-night">{tr.title}</span>
                  <span className="block text-[0.7rem] text-ink-soft">{e.cover!.creator} · {e.cover!.license}</span>
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Everyday: the still life of Mithila's emblems, as an original composition. */
export function EmblemStillLife() {
  return (
    <section className="border-b border-ink/15" aria-labelledby="emblem-h">
      <div className="mx-auto grid max-w-[1320px] items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2">
        <div>
          <div id="emblem-h"><SectionHeading kicker="A saying" title="Pāg, pān, māchh, makhān" deva="पाग, पान, माछ, मखान">The headdress, the betel leaf, the fish and the fox nut: four everyday things that people of Mithila name as emblems of home.</SectionHeading></div>
          <Link href="/language/paan-machh-makhan" className="mt-6 inline-block text-night underline decoration-terracotta underline-offset-4">Read about the saying →</Link>
        </div>
        <figure className="relative mx-auto aspect-square w-full max-w-md">
          <svg viewBox="0 0 400 400" className="h-full w-full" role="img" aria-labelledby="still-t">
            <title id="still-t">Original illustration: a paan leaf, a fish, a bowl of makhana and a paag headdress arranged on a painted mat</title>
            <rect x="10" y="10" width="380" height="380" fill="#EADBC4" stroke="#1E1426" strokeWidth="3" />
            <rect x="22" y="22" width="356" height="356" fill="none" stroke="#1E1426" strokeWidth="1.5" />
            <path d="M200 60 Q250 90 236 150 Q220 196 200 206 Q180 196 164 150 Q150 90 200 60 Z" fill="#526B48" stroke="#1E1426" strokeWidth="2.5" />
            <path d="M200 70 L200 204 M200 110 L222 96 M200 110 L178 96 M200 140 L226 128 M200 140 L174 128 M200 170 L220 160 M200 170 L180 160" stroke="#1E1426" strokeWidth="1.4" />
            <ellipse cx="290" cy="290" rx="70" ry="26" fill="#C65C42" stroke="#1E1426" strokeWidth="2.5" />
            <path d="M220 290 Q240 340 290 344 Q340 340 360 290" fill="#C65C42" stroke="#1E1426" strokeWidth="2.5" />
            {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={238 + (i % 7) * 17} cy={282 + Math.floor(i / 7) * 12 - (i % 2) * 4} r="8" fill="#F4E9D9" stroke="#1E1426" strokeWidth="1.4" />)}
            <path d="M60 250 Q70 210 120 206 Q170 210 178 250 Q120 262 60 250 Z" fill="#C65C42" stroke="#1E1426" strokeWidth="2.5" />
            <path d="M60 250 Q120 270 178 250 L178 262 Q120 282 60 262 Z" fill="#D5A64C" stroke="#1E1426" strokeWidth="2" />
            <path d="M84 232 Q120 222 156 232" stroke="#1E1426" strokeWidth="1.4" fill="none" strokeDasharray="4 3" />
          </svg>
          <Fish className="absolute bottom-[14%] left-[8%] h-20 w-40 -rotate-6" />
          <figcaption className="mt-2 text-center text-xs text-ink-soft">Original illustration for Mithilangan</figcaption>
        </figure>
      </div>
    </section>
  );
}

export function MotifBand({ names }: { names: Parameters<typeof Motif>[0]['name'][] }) {
  return <div aria-hidden className="flex flex-wrap items-center justify-center gap-8 py-6">{names.map((n) => <Motif key={n} name={n} className="h-14 w-14" />)}</div>;
}
