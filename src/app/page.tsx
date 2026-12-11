import Link from 'next/link';
import { api, settle } from '@/lib/api';
import { getLocale } from '@/lib/locale';
import { pick } from '@/lib/i18n';
import { entryHref, SECTION_STYLES } from '@/lib/sections';
import { toPoints } from '@/lib/mapPoints';
import type { EntryCard, Locale } from '@/lib/types';
import { Arrival } from '@/components/home/Arrival';
import { Motif, Lotus, Fish } from '@/components/art/Motifs';
import { Frieze, DoubleBorder } from '@/components/art/Borders';
import { Folio, Plate } from '@/components/entry/Cards';
import { SectionHeading, ArchiveUnavailable } from '@/components/section/SectionParts';
import { Timeline, LifeJourney, ChhathBanner, FestivalCalendar, ScriptSpecimen, SalonWall, EmblemStillLife } from '@/components/section/Features';
import { MithilaMap } from '@/components/section/MithilaMap';
import { ListeningRoom } from '@/components/entry/ListeningRoom';
import ReactMarkdown from 'react-markdown';

const CONTRIBUTE = process.env.NEXT_PUBLIC_CONTRIBUTE_URL;

function RoomIndex({ counts }: { counts: Record<string, number> }) {
  return (
    <section id="rooms" aria-labelledby="rooms-h" className="scroll-mt-16 border-b border-ink/15">
      <div className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6">
        <div id="rooms-h"><SectionHeading kicker="The house" title="Ten rooms around one courtyard" deva="एक अँगना, दस कोठरी" /></div>
        <ol className="mt-10 grid grid-cols-2 border-l-[1.5px] border-t-[1.5px] border-ink lg:grid-cols-5">
          {SECTION_STYLES.slice(1).map((s) => (
            <li key={s.key} className="border-b-[1.5px] border-r-[1.5px] border-ink bg-paper">
              <Link href={s.route} className="group flex h-full min-h-40 flex-col p-4 sm:min-h-56 sm:p-5 transition-colors hover:bg-night hover:text-paper">
                <span className="flex items-start justify-between"><span className="font-display text-3xl text-terracotta group-hover:text-haldi">{s.no}</span><Motif name={s.motif} className="h-12 w-12 transition-transform group-hover:scale-110" /></span>
                <span className="mt-auto font-display text-xl leading-tight text-night group-hover:text-paper">{s.title}</span>
                <span lang="mai" className="font-deva text-ink-soft group-hover:text-haldi">{s.deva}</span>
                {counts[s.key] ? <span className="mt-2 text-xs text-ink-soft group-hover:text-paper/70">{counts[s.key]} entries</span> : null}
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Strip({ title, deva, no, href, items, locale, kicker }: { title: string; deva: string; no: string; href: string; items: EntryCard[]; locale: Locale; kicker?: string }) {
  if (!items.length) return null;
  return (
    <section className="border-b border-ink/15">
      <div className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading kicker={kicker ?? `${no} · Room`} title={title} deva={deva} />
          <Link href={href} className="text-night underline decoration-terracotta underline-offset-4">Enter the room →</Link>
        </div>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.slice(0, 4).map((e) => (e.cover ? <Folio key={e.id} e={e} locale={locale} /> : <Plate key={e.id} e={e} locale={locale} />))}
        </div>
      </div>
    </section>
  );
}

export default async function Home() {
  const locale = await getLocale();
  const [sections, welcome, timeline, places, language, rituals, calendar, art, music, everyday, today, vidyapati, sharda] = await Promise.all([
    settle(api.sections()), settle(api.entry('welcome-to-the-angan')), settle(api.timeline()), settle(api.places()),
    settle(api.entries({ section: 'language', pageSize: 40 })), settle(api.entries({ section: 'rituals', pageSize: 60 })), settle(api.calendar()),
    settle(api.entries({ section: 'art', pageSize: 40 })), settle(api.entries({ section: 'music', pageSize: 12 })),
    settle(api.entries({ section: 'everyday', featured: true, pageSize: 8 })), settle(api.entries({ section: 'today', pageSize: 8 })),
    settle(api.entry('vidyapati')), settle(api.entry('sharda-sinha')),
  ]);
  if (!sections) return (<><Arrival /><ArchiveUnavailable locale={locale} /></>);
  const counts = Object.fromEntries(sections.map((s) => [s.key, s.total]));
  const welcomeTr = welcome ? pick(welcome.translations, locale) : null;
  const sounds = [...(sharda?.media ?? []), ...(vidyapati?.media ?? [])].filter((m, i, arr) => (m.kind === 'video_embed' || m.kind === 'audio') && arr.findIndex((x) => x.id === m.id) === i);
  const phrases = (language?.data ?? []).filter((e) => e.kind === 'phrase' || e.kind === 'proverb');
  const langs = (language?.data ?? []).filter((e) => ['language', 'script'].includes(e.kind));

  return (
    <>
      {/* 01 Arrival */}
      <Arrival />
      <RoomIndex counts={counts} />

      {/* Welcome / identity */}
      {welcomeTr && (
        <section className="border-b border-ink/15 paper-deep">
          <div className="mx-auto grid max-w-[1320px] gap-10 px-4 py-20 sm:px-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading kicker="01 · Welcome" title={welcomeTr.title} deva={welcome?.translations.mai?.title ?? undefined} />
              {welcomeTr.subtitle && <p className="mt-3 font-display text-xl italic text-ink-soft">{welcomeTr.subtitle}</p>}
            </div>
            <div className="reveal lg:col-span-6 lg:col-start-7">
              <DoubleBorder><div className="prose-mithila bg-paper p-6 text-[1.05rem]" lang={welcomeTr.used}><ReactMarkdown skipHtml>{welcomeTr.body ?? ''}</ReactMarkdown></div></DoubleBorder>
            </div>
          </div>
        </section>
      )}

      {/* 02 Origins */}
      {timeline && timeline.length > 0 && (
        <>
          <div className="on-dark night-sky"><div className="mx-auto flex max-w-[1320px] flex-wrap items-end justify-between gap-4 px-4 pt-16 sm:px-6"><SectionHeading dark kicker="02 · Origins" title="Where it all began" deva="उद्गम" /><Link href="/origins" className="text-haldi underline underline-offset-4">Enter Origins →</Link></div></div>
          <Timeline items={timeline.slice(0, 12)} locale={locale} />
        </>
      )}

      {/* 03 The Land */}
      {places && places.features.length > 0 && (
        <section className="border-b border-ink/15">
          <div className="mx-auto grid max-w-[1320px] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading kicker="03 · The Land" title="Rivers, ponds and two countries" deva="धरती">Mithila spans north Bihar and Nepal’s Madhesh, from the Himalayan foothills to the Ganga. Every marker opens a place in the archive.</SectionHeading>
              <Link href="/land" className="mt-6 inline-block text-night underline decoration-terracotta underline-offset-4">Explore the land →</Link>
            </div>
            <div className="lg:col-span-8"><MithilaMap points={toPoints(places.features, locale)} compact /></div>
          </div>
        </section>
      )}

      {/* 04 Language */}
      {langs.length > 0 && (
        <section className="border-b border-ink/15 bg-night on-dark night-sky">
          <div className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6">
            <div className="flex flex-wrap items-end justify-between gap-4"><SectionHeading dark kicker="04 · Language" title="Maithili, Angika and the script of Mithila" deva="भाषा" /><Link href="/language" className="text-haldi underline underline-offset-4">Enter Language →</Link></div>
            <div className="mt-10 grid gap-6 md:grid-cols-3">{langs.slice(0, 3).map((e) => <Plate key={e.id} e={e} locale={locale} dark />)}</div>
          </div>
        </section>
      )}
      {phrases.length > 0 && <ScriptSpecimen phrases={phrases.slice(0, 3)} locale={locale} />}

      {/* 05 Life & Rituals */}
      {rituals && <LifeJourney items={rituals.data} locale={locale} />}

      {/* 06 Festivals */}
      <ChhathBanner />
      {calendar && <FestivalCalendar months={calendar.months} festivals={calendar.festivals} locale={locale} />}

      {/* 07 Art */}
      {art && <SalonWall items={art.data.slice(0, 12)} locale={locale} />}

      {/* 08 Music */}
      {sounds.length > 0 && (
        <section className="on-dark night-sky border-b border-paper/10">
          <div className="mx-auto grid max-w-[1320px] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading dark kicker="08 · Music" title="Voices that carry Mithila" deva="गीत">Six centuries of song, from Vidyapati’s padavali to the Chhath geet of Sharda Sinha. Recordings play from their official publishers.</SectionHeading>
              <Link href="/music" className="mt-6 inline-block text-haldi underline underline-offset-4">Enter Music & Oral Traditions →</Link>
              <ul className="mt-8 space-y-3">
                {(music?.data ?? []).filter((e) => e.kind === 'musician').map((e) => (
                  <li key={e.id}><Link href={entryHref(e)} className="group flex items-center gap-3"><Fish tone="dark" className="h-6 w-12" /><span className="font-display text-lg group-hover:text-haldi">{pick(e.translations, locale).title}</span></Link></li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-8"><ListeningRoom items={sounds.slice(0, 7)} /></div>
          </div>
        </section>
      )}

      {/* 09 Everyday */}
      <EmblemStillLife />
      <Strip no="09" title="Everyday Mithila" deva="नित्यक मिथिला" href="/everyday" items={everyday?.data ?? []} locale={locale} />

      {/* 10 Today */}
      <Strip no="10" title="Mithila Today" deva="आजुक मिथिला" href="/today" items={today?.data ?? []} locale={locale} />

      {/* Contribute */}
      <section className="paper-deep">
        <div className="mx-auto grid max-w-[1320px] items-center gap-10 px-4 py-20 sm:px-6 md:grid-cols-12">
          <div className="md:col-span-7">
            <SectionHeading kicker="Your courtyard" title="Bring a memory home" deva="अपन स्मृति आनू">
              A sohar your grandmother sang, the name of a ritual step in your village, a photograph of your family’s kohbar wall. Contributions are reviewed, credited and published only with your consent.
            </SectionHeading>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/contribute" className="inline-flex min-h-12 items-center bg-night px-6 text-paper hover:bg-plum">How to contribute</Link>
              {CONTRIBUTE && <a href={CONTRIBUTE} className="inline-flex min-h-12 items-center border-[1.5px] border-night px-6 text-night hover:bg-night hover:text-paper" rel="noopener noreferrer" target="_blank">Send a contribution</a>}
            </div>
          </div>
          <div className="flex justify-center md:col-span-5"><Lotus className="h-60 w-60" /></div>
        </div>
      </section>
      <Frieze variant="triangles" />
    </>
  );
}
