import type { Metadata } from 'next';
import { api, settle } from '@/lib/api';
import { Room, type SearchParams } from '@/components/section/Room';
import { ListeningRoom } from '@/components/entry/ListeningRoom';
import { SectionHeading } from '@/components/section/SectionParts';

export const metadata: Metadata = { title: 'Music & Oral Traditions', description: 'Vidyapati, Sharda Sinha, Maithili Thakur, Chhath geet, Sama geet, Nachari and the oral traditions of Mithila.' };

export default function MusicPage({ searchParams }: { searchParams: SearchParams }) {
  return <Room section="music" searchParams={searchParams} archiveTitle="Song traditions, singers and recordings"
    feature={async () => {
      const list = await settle(api.entries({ section: 'music', pageSize: 50 }));
      const withSound = (list?.data ?? []).filter((e) => (e.mediaCount?.listen ?? 0) > 0);
      const details = await Promise.all(withSound.map((e) => settle(api.entry(e.slug))));
      const media = details.flatMap((d) => d?.media ?? []).filter((m, i, a) => (m.kind === 'audio' || m.kind === 'video_embed') && a.findIndex((x) => x.id === m.id) === i);
      if (!media.length) return null;
      return (
        <section className="on-dark night-sky border-b border-paper/10">
          <div className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6">
            <SectionHeading dark kicker="Listening room" title="Press play on Mithila">Every recording here is embedded from its official publisher, or uploaded with recorded permission. Nothing is re-hosted without consent, and nothing plays until you choose it.</SectionHeading>
            <div className="mt-8"><ListeningRoom items={media} /></div>
          </div>
        </section>
      );
    }} />;
}
