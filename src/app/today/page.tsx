import type { Metadata } from 'next';
import { Room, type SearchParams } from '@/components/section/Room';
import { MotifBand } from '@/components/section/Features';

export const metadata: Metadata = { title: 'Mithila Today', description: 'Contemporary Mithila painters, singers, institutions and digital creators.' };

export default function TodayPage({ searchParams }: { searchParams: SearchParams }) {
  return <Room section="today" searchParams={searchParams} archiveTitle="People, institutions and initiatives" feature={() => <MotifBand names={['TreeOfLife', 'Parrot', 'Fish', 'Peacock', 'Lotus']} />} />;
}
