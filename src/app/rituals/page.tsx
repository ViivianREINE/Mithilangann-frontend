import type { Metadata } from 'next';
import { api, settle } from '@/lib/api';
import { Room, type SearchParams } from '@/components/section/Room';
import { LifeJourney } from '@/components/section/Features';

export const metadata: Metadata = { title: 'Life & Rituals', description: 'Mithila life-cycle rituals from Chhathiyar and Mundan to Vivah, Kohbar and Shraddha, with regional variations.' };

export default function RitualsPage({ searchParams }: { searchParams: SearchParams }) {
  return <Room section="rituals" searchParams={searchParams} archiveTitle="All life-cycle rituals"
    feature={async ({ locale }) => { const r = await settle(api.entries({ section: 'rituals', pageSize: 100 })); return r ? <LifeJourney items={r.data} locale={locale} /> : null; }} />;
}
