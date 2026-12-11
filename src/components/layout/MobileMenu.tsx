'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { SECTION_STYLES } from '@/lib/sections';
import type { Locale } from '@/lib/types';
import { LangSwitch } from './LangSwitch';

/** Full-screen "angan" menu for small screens: the ten rooms laid out like a courtyard plan. */
export function MobileMenu({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const btn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    panel.current?.querySelector<HTMLElement>('a,button')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); btn.current?.focus(); }
      if (e.key === 'Tab' && panel.current) {
        const f = Array.from(panel.current.querySelectorAll<HTMLElement>('a,button'));
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [open]);
  return (
    <div className="xl:hidden">
      <button ref={btn} type="button" onClick={() => setOpen(true)} aria-expanded={open} aria-controls="angan-menu"
        className="flex min-h-10 items-center gap-2 bg-night px-3 text-sm text-paper">
        <span aria-hidden className="flex flex-col gap-[3px]"><span className="block h-[2px] w-4 bg-paper" /><span className="block h-[2px] w-4 bg-haldi" /><span className="block h-[2px] w-4 bg-paper" /></span>
        Rooms
      </button>
      {open && (
        <div ref={panel} id="angan-menu" role="dialog" aria-modal="true" aria-label="Rooms of the museum" className="on-dark fixed inset-0 z-50 overflow-y-auto night-sky">
          <div className="mx-auto flex max-w-xl flex-col px-5 pb-10 pt-4">
            <div className="flex items-center justify-between">
              <span className="font-deva text-2xl text-haldi" lang="mai">मिथिलांगन</span>
              <button type="button" onClick={() => { setOpen(false); btn.current?.focus(); }} className="min-h-10 border border-paper/40 px-3 text-sm">Close</button>
            </div>
            <p className="mt-6 text-sm text-paper/70">Ten rooms around one courtyard.</p>
            <ol className="mt-3 grid grid-cols-2 gap-px border border-paper/25 bg-paper/25">
              {SECTION_STYLES.map((s) => (
                <li key={s.key} className="bg-night">
                  <Link href={s.route} onClick={() => setOpen(false)} className={`flex min-h-24 flex-col justify-between p-3 hover:bg-plum ${pathname === s.route ? 'bg-plum' : ''}`}>
                    <span className="font-display text-sm text-haldi">{s.no}</span>
                    <span><span className="block font-display text-lg leading-tight">{s.title}</span><span className="block font-deva text-sm text-paper/70" lang="mai">{s.deva}</span></span>
                  </Link>
                </li>
              ))}
            </ol>
            <div className="mt-6"><LangSwitch current={locale} dark /></div>
            <Link href="/about" onClick={() => setOpen(false)} className="mt-6 text-sm text-paper/80 underline decoration-haldi underline-offset-4">About this archive</Link>
          </div>
        </div>
      )}
    </div>
  );
}
