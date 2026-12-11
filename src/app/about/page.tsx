import type { Metadata } from 'next';
import { NATURE_LABEL, VERIFICATION_LABEL } from '@/lib/i18n';
import { SectionHeading } from '@/components/section/SectionParts';
import { DoubleBorder } from '@/components/art/Borders';
import type { Nature, Verification } from '@/lib/types';

export const metadata: Metadata = { title: 'About & cultural integrity' };

export default function About() {
  return (
    <div className="mx-auto max-w-[1100px] px-4 py-16 sm:px-6">
      <SectionHeading kicker="About" title="How this archive works" deva="एहि संग्रहक विषय मे" />
      <div className="prose-mithila mt-8 text-lg">
        <p>Mithilangan is a digital museum of the Mithila cultural region in India and Nepal, including the neighbouring Anga region where Angika is spoken. It is built to be trustworthy first and beautiful second, though we hope it is both.</p>
        <h2>Every entry says what kind of knowledge it is</h2>
        <p>History, religious belief, folklore and living custom are different kinds of truth. We label each entry so that a story told about Sita is never confused with an archaeological finding, and a custom from one village is never presented as the rule for all of Mithila.</p>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {(Object.keys(NATURE_LABEL) as Nature[]).map((k) => <div key={k} className="border border-ink/30 p-4"><p className="font-display text-lg text-night">{NATURE_LABEL[k].en}</p><p className="text-sm text-ink-soft">{NATURE_LABEL[k].note}</p></div>)}
      </div>
      <div className="prose-mithila mt-12 text-lg">
        <h2>And how far it has been reviewed</h2>
        <p>The starter archive was researched from encyclopaedic and institutional sources, which are cited on every page. None of it has yet been reviewed by community elders or subject experts. That is the next stage, and entries will show their new status as it happens.</p>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {(Object.keys(VERIFICATION_LABEL) as Verification[]).map((k) => <div key={k} className="border border-ink/30 p-4"><p className="font-display text-lg text-night">{VERIFICATION_LABEL[k].en}</p><p className="text-sm text-ink-soft">{VERIFICATION_LABEL[k].note}</p></div>)}
      </div>
      <div className="mt-14">
        <DoubleBorder>
          <div className="prose-mithila bg-paper p-6">
            <h2>What we will not do</h2>
            <ul>
              <li>Present AI-generated pictures as photographs, manuscripts or documentation. Illustrations on this site are original artwork and labelled as such.</li>
              <li>Invent Maithili or Angika text, songs, rituals, quotations or biographies.</li>
              <li>Imitate the voices of elders. Oral histories will be real recordings, made with consent and credited.</li>
              <li>Re-host music or videos without permission. Recordings play from their official publishers.</li>
            </ul>
          </div>
        </DoubleBorder>
      </div>
    </div>
  );
}
