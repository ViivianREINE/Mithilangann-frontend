import type { Metadata } from 'next';
import manifest from '../../../public/assets/manifest.json';
import { SectionHeading } from '@/components/section/SectionParts';
import { Motif, type MotifName } from '@/components/art/Motifs';

export const metadata: Metadata = { title: 'Credits & licences' };

export default function Credits() {
  return (
    <div className="mx-auto max-w-[1100px] px-4 py-16 sm:px-6">
      <SectionHeading kicker="Credits" title="Who made what you see" deva="श्रेय" />
      <div className="prose-mithila mt-8 text-lg">
        <p><strong>Photographs</strong> are by Wikimedia Commons contributors, used under the licence stated beneath each image (CC BY, CC BY-SA, CC0, public domain or the Government Open Data Licence – India). Each caption links to the original file page.</p>
        <p><strong>Recordings</strong> are embedded from their official publishers on YouTube. Rights remain with the artists and labels.</p>
        <p><strong>Texts</strong> are written for Mithilangan from the cited sources.</p>
        <p><strong>Illustrations</strong> are original artwork in the Mithila idiom, drawn as vector graphics for this site. They are interface illustrations, not reproductions of any particular painting or documentation of any ritual.</p>
      </div>
      <h2 className="mt-12 font-display text-2xl text-night">Illustration register</h2>
      <ul className="mt-6 grid border-l-[1.5px] border-t-[1.5px] border-ink sm:grid-cols-2 lg:grid-cols-3">
        {manifest.illustrations.map((a) => (
          <li key={a.id} className="flex gap-4 border-b-[1.5px] border-r-[1.5px] border-ink bg-paper p-4">
            <Motif name={a.component as MotifName} className="h-16 w-16 shrink-0" />
            <div><p className="font-display text-night">{a.title}</p><p className="text-xs text-ink-soft">{a.alt}</p><p className="mt-1 text-xs">{a.licence}</p></div>
          </li>
        ))}
      </ul>
    </div>
  );
}
