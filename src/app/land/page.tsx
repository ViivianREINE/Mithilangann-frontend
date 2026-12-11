import type { Metadata } from 'next';
import { api, settle } from '@/lib/api';
import { toPoints } from '@/lib/mapPoints';
import { Room, type SearchParams } from '@/components/section/Room';
import { MithilaMap } from '@/components/section/MithilaMap';
import { SectionHeading } from '@/components/section/SectionParts';

export const metadata: Metadata = { title: 'The Land', description: 'An interactive map of Mithila: cities, villages, rivers and heritage sites in Bihar and Nepal.' };

export default function LandPage({ searchParams }: { searchParams: SearchParams }) {
  return <Room section="land" searchParams={searchParams} archiveTitle="Regions, places and rivers"
    feature={async ({ locale }) => {
      const places = await settle(api.places());
      if (!places) return null;
      return (
        <section className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6">
          <SectionHeading kicker="Map" title="Every place in the archive">Markers include places from every room: temples, ruins, villages of painters, rivers. Choose a marker or switch to the list.</SectionHeading>
          <div className="mt-8"><MithilaMap points={toPoints(places.features, locale)} /></div>
        </section>
      );
    }} />;
}
