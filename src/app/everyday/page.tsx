import type { Metadata } from 'next';
import { Room, type SearchParams } from '@/components/section/Room';
import { EmblemStillLife } from '@/components/section/Features';

export const metadata: Metadata = { title: 'Everyday Mithila', description: 'Makhana, fish, thekua, sattu, the paag, the soop and the agricultural year of Mithila.' };

export default function EverydayPage({ searchParams }: { searchParams: SearchParams }) {
  return <Room section="everyday" searchParams={searchParams} archiveTitle="Food, dress, objects and seasons" feature={() => <EmblemStillLife />} />;
}
