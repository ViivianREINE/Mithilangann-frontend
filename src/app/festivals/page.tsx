import type { Metadata } from 'next';
import { api, settle } from '@/lib/api';
import { Room, type SearchParams } from '@/components/section/Room';
import { ChhathBanner, FestivalCalendar } from '@/components/section/Features';

export const metadata: Metadata = { title: 'Festivals', description: 'Chhath, Sama-Chakeva, Jur Sital, Madhushravani, Chaurchan, Kojagara and the festival calendar of Mithila.' };

export default function FestivalsPage({ searchParams }: { searchParams: SearchParams }) {
  return <Room section="festivals" searchParams={searchParams} archiveTitle="Every festival"
    feature={async ({ locale }) => {
      const cal = await settle(api.calendar());
      return (<><ChhathBanner />{cal && <FestivalCalendar months={cal.months} festivals={cal.festivals} locale={locale} />}</>);
    }} />;
}
