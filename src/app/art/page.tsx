import type { Metadata } from 'next';
import { api, settle } from '@/lib/api';
import { Room, type SearchParams } from '@/components/section/Room';
import { SalonWall } from '@/components/section/Features';

export const metadata: Metadata = { title: 'Art & Architecture', description: 'Mithila (Madhubani) painting, kohbar, motifs, artists, Manjusha art, Sikki craft and the architecture of Mithila.' };

export default function ArtPage({ searchParams }: { searchParams: SearchParams }) {
  return <Room section="art" searchParams={searchParams} archiveTitle="Art forms, motifs, artists, crafts and buildings"
    feature={async ({ locale }) => { const r = await settle(api.entries({ section: 'art', pageSize: 60 })); return r ? <SalonWall items={r.data} locale={locale} /> : null; }} />;
}
