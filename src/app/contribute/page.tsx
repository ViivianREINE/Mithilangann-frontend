import type { Metadata } from 'next';
import { SectionHeading } from '@/components/section/SectionParts';
import { Lotus } from '@/components/art/Motifs';

export const metadata: Metadata = { title: 'Contribute' };
const URL_ = process.env.NEXT_PUBLIC_CONTRIBUTE_URL;

export default function Contribute() {
  return (
    <div className="mx-auto grid max-w-[1100px] gap-12 px-4 py-16 sm:px-6 md:grid-cols-12">
      <div className="md:col-span-8">
        <SectionHeading kicker="Contribute" title="Bring a memory home" deva="अपन स्मृति आनू" />
        <div className="prose-mithila mt-8 text-lg">
          <p>The archive grows through people who know Mithila from the inside. We especially need:</p>
          <ul>
            <li><strong>Native-speaker review</strong> of Maithili and Angika text, phrases and ritual names.</li>
            <li><strong>Village and family variations</strong> of rituals and festivals: who does what, on which day, with which songs.</li>
            <li><strong>Recordings</strong> of songs and oral histories, with the singer’s or speaker’s consent.</li>
            <li><strong>Photographs</strong> you took yourself of festivals, wall paintings and everyday life, with permission from the people shown.</li>
            <li><strong>Corrections</strong>, with a source where possible.</li>
          </ul>
          <h2>What happens to a contribution</h2>
          <ol>
            <li>An editor records it as a draft, with your name as you want it credited.</li>
            <li>A reviewer from the community checks it.</li>
            <li>It is published only after review, with your licence and permission recorded.</li>
          </ol>
        </div>
        {URL_ ? (
          <a href={URL_} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex min-h-12 items-center bg-night px-6 text-paper hover:bg-plum">Send a contribution</a>
        ) : (
          <p className="mt-8 border-l-[3px] border-haldi bg-paper-deep/70 p-4 text-ink-soft">The public contribution channel opens with the community review programme. Until then, contributions are taken directly by the editorial team.</p>
        )}
      </div>
      <div className="flex items-start justify-center md:col-span-4"><Lotus className="h-56 w-56" /></div>
    </div>
  );
}
