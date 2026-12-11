import Link from 'next/link';
import { Fish, Lotus, Peacock, Bamboo, Lamp, Parrot } from '../art/Motifs';
import { AripanBand } from '../art/Borders';

function DoorPanel({ side }: { side: 'left' | 'right' }) {
  return (
    <div aria-hidden className={`door-${side} absolute inset-y-0 ${side === 'left' ? 'left-0' : 'right-0'} z-20 w-1/2 night-sky`}>
      <div className={`absolute inset-4 border-[1.5px] border-haldi/70 ${side === 'left' ? 'mr-0' : 'ml-0'}`}>
        <div className="absolute inset-[9px] border-[1.5px] border-haldi/70" />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-6">
          <Fish tone="dark" className={`h-16 w-32 ${side === 'left' ? '' : '-scale-x-100'}`} />
          <Lotus className="h-24 w-24" />
          <Fish tone="dark" className={`h-16 w-32 ${side === 'left' ? '-scale-x-100' : ''}`} />
        </div>
        <span className={`absolute top-1/2 h-10 w-3 -translate-y-1/2 bg-haldi ${side === 'left' ? 'right-4' : 'left-4'}`} />
      </div>
    </div>
  );
}

/** 01 · The Arrival — the doors of the house open onto the courtyard. */
export function Arrival() {
  return (
    <section aria-labelledby="arrival-title" className="relative isolate overflow-hidden border-b border-ink/20">
      <DoorPanel side="left" /><DoorPanel side="right" />
      <div className="mx-auto grid min-h-[calc(100dvh-4rem)] max-w-[1320px] grid-cols-12 items-center gap-6 px-4 py-12 sm:px-6">
        <div aria-hidden className="relative col-span-12 hidden h-full md:col-span-2 md:block">
          <Bamboo className="anim-sway absolute bottom-0 left-2 h-[80%] w-16" />
        </div>
        <div className="anim-rise col-span-12 text-center md:col-span-8">
          <p className="text-sm uppercase tracking-[0.3em] text-terracotta">A living museum of Mithila</p>
          <h1 id="arrival-title" className="mt-4">
            <span lang="mai" className="block font-deva text-[clamp(4rem,14vw,10rem)] leading-[1.05] text-night">मिथिलांगन</span>
            <span className="mt-1 block font-display text-[clamp(1.5rem,3.4vw,2.4rem)] italic text-ink-soft">Mithilangan</span>
          </h1>
          <div className="mx-auto mt-6 flex max-w-md items-center justify-center gap-3"><span className="double-rule-bottom h-[9px] flex-1 text-ink/70" /><Lotus className="h-8 w-8" /><span className="double-rule-bottom h-[9px] flex-1 text-ink/70" /></div>
          <p className="mx-auto mt-6 max-w-2xl text-xl leading-relaxed text-ink">
            The courtyard where our history, language, art, traditions and memories live. Ten rooms, from Videha’s philosopher-kings to Chhath on the ghat, from the kohbar wall to the songs of Vidyapati.
          </p>
          <p lang="mai" className="mt-3 font-deva text-xl text-ink-soft">अँगना मे स्वागत अछि</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a href="#rooms" className="inline-flex min-h-12 items-center gap-2 bg-night px-6 text-paper hover:bg-plum">Enter the courtyard <span aria-hidden>↓</span></a>
            <Link href="/festivals/chhath-puja" className="inline-flex min-h-12 items-center gap-2 border-[1.5px] border-night px-6 text-night hover:bg-night hover:text-paper">Chhath at the ghat</Link>
          </div>
        </div>
        <div aria-hidden className="relative col-span-12 hidden h-full md:col-span-2 md:block">
          <Peacock className="absolute right-0 top-[18%] h-40 w-44" /><Parrot className="absolute bottom-[12%] right-6 h-28 w-24" />
        </div>
      </div>
      <div aria-hidden className="absolute bottom-6 left-1/2 -translate-x-1/2"><Lamp className="h-14 w-14" /></div>
      <div aria-hidden className="night-sky"><AripanBand className="h-8 w-full opacity-60" /></div>
    </section>
  );
}
