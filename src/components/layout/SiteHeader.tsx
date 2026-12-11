import Link from 'next/link';
import { SECTION_STYLES } from '@/lib/sections';
import { t } from '@/lib/i18n';
import type { Locale } from '@/lib/types';
import { LangSwitch } from './LangSwitch';
import { MobileMenu } from './MobileMenu';
import { Fish } from '../art/Motifs';

export function SiteHeader({ locale }: { locale: Locale }) {
  const d = t(locale);
  const rooms = SECTION_STYLES.slice(1);
  return (
    <header className="sticky top-0 z-40 border-b border-ink/15 bg-paper/95 backdrop-blur-[2px]">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:bg-night focus:px-4 focus:py-2 focus:text-paper">{d.skip}</a>
      <div className="mx-auto flex h-16 max-w-[1320px] items-center gap-4 px-4 sm:px-6">
        <Link href="/" className="group flex shrink-0 items-center gap-2" aria-label="Mithilangan home">
          <Fish className="h-6 w-12 transition-transform group-hover:-translate-x-0.5" />
          <span className="font-deva text-[1.55rem] leading-none text-night" lang="mai">मिथिलांगन</span>
          <span className="hidden font-display text-sm italic text-ink-soft sm:inline">Mithilangan</span>
        </Link>
        <nav aria-label="Rooms of the museum" className="ml-4 hidden flex-1 xl:block">
          <ul className="flex items-center gap-0.5 text-[0.875rem]">
            {rooms.map((s) => (
              <li key={s.key}>
                <Link href={s.route} className="group flex items-baseline gap-1 whitespace-nowrap px-2 py-2 text-ink-soft hover:text-night">
                  <span className="font-display text-[0.7rem] text-terracotta">{s.no}</span>
                  <span className="group-hover:underline group-hover:decoration-terracotta group-hover:underline-offset-4">{s.short}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <Link href="/search" className="flex min-h-10 items-center gap-2 border border-ink/25 px-3 text-sm text-ink-soft hover:border-night hover:text-night" aria-label={d.search}>
            <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M13 13l4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            <span className="hidden md:inline">{d.search}</span>
          </Link>
          <div className="hidden lg:block"><LangSwitch current={locale} /></div>
          <MobileMenu locale={locale} />
        </div>
      </div>
      {locale === 'anp' && <p className="bg-haldi/30 px-4 py-1 text-center text-xs text-ink" lang="hi">{d.angikaNotice}</p>}
    </header>
  );
}
