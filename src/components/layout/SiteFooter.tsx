import Link from 'next/link';
import { SECTION_STYLES } from '@/lib/sections';
import { AripanBand } from '../art/Borders';

export function SiteFooter() {
  return (
    <footer className="on-dark night-sky mt-0">
      <AripanBand className="h-10 w-full opacity-40" />
      <div className="mx-auto grid max-w-[1320px] gap-10 px-4 py-14 sm:px-6 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-deva text-4xl text-haldi" lang="mai">मिथिलांगन</p>
          <p className="mt-3 max-w-md text-paper/80">A living digital museum of Mithila: the courtyard where our history, language, art, traditions and memories live.</p>
          <p className="mt-6 max-w-md text-sm text-paper/60">
            Every entry is labelled by the kind of knowledge it holds and how far it has been reviewed. Customs vary from village to village; corrections from the community are part of how this archive grows.
          </p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm md:col-span-4">
          {SECTION_STYLES.map((s) => (
            <Link key={s.key} href={s.route} className="text-paper/80 hover:text-haldi"><span className="mr-2 text-haldi/80">{s.no}</span>{s.title}</Link>
          ))}
        </nav>
        <div className="space-y-2 text-sm md:col-span-3">
          <Link href="/about" className="block text-paper/80 hover:text-haldi">About & cultural integrity</Link>
          <Link href="/credits" className="block text-paper/80 hover:text-haldi">Credits & licences</Link>
          <Link href="/contribute" className="block text-paper/80 hover:text-haldi">Contribute a memory</Link>
          <Link href="/search" className="block text-paper/80 hover:text-haldi">Search the archive</Link>
          <p className="pt-4 text-xs text-paper/50">Photographs: Wikimedia Commons contributors under their stated licences. Recordings: embedded from their official publishers. Illustrations: original artwork for Mithilangan.</p>
        </div>
      </div>
    </footer>
  );
}
