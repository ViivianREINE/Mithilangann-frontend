import type { Metadata } from 'next';
import { api, settle } from '@/lib/api';
import { Room, type SearchParams } from '@/components/section/Room';
import { ScriptSpecimen } from '@/components/section/Features';

export const metadata: Metadata = { title: 'Language', description: 'Maithili, Angika, Bajjika and the Tirhuta script: history, literature and everyday phrases.' };

export default function LanguagePage({ searchParams }: { searchParams: SearchParams }) {
  return <Room section="language" searchParams={searchParams} archiveTitle="Languages, scripts, literature and phrases"
    feature={async ({ locale }) => {
      const p = await settle(api.entries({ section: 'language', kind: 'phrase,proverb', pageSize: 12 }));
      return p ? <ScriptSpecimen phrases={p.data} locale={locale} /> : null;
    }} />;
}
