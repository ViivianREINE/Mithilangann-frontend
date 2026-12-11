import type { Metadata } from 'next';
import { api, settle } from '@/lib/api';
import { Room, type SearchParams } from '@/components/section/Room';
import { Timeline } from '@/components/section/Features';

export const metadata: Metadata = { title: 'Origins', description: 'History of Mithila from Vedic Videha to Raj Darbhanga and modern recognition of Maithili.' };

export default function OriginsPage({ searchParams }: { searchParams: SearchParams }) {
  return <Room section="origins" searchParams={searchParams} archiveTitle="Eras, events, people and texts"
    feature={async ({ locale }) => { const items = await settle(api.timeline()); return items ? <Timeline items={items} locale={locale} /> : null; }} />;
}
