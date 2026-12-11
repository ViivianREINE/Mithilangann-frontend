'use client';
import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { LANG_COOKIE, LOCALE_NAMES, LOCALES } from '@/lib/i18n';
import type { Locale } from '@/lib/types';

function persistLocale(l: Locale) {
  document.cookie = `${LANG_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
  document.documentElement.setAttribute('lang', l);
}

export function LangSwitch({ current, dark = false }: { current: Locale; dark?: boolean }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const choose = (l: Locale) => {
    persistLocale(l);
    start(() => router.refresh());
  };
  return (
    <div role="group" aria-label="Language" className={`flex items-center gap-1 text-[0.8125rem] ${pending ? 'opacity-60' : ''}`}>
      {LOCALES.map((l) => (
        <button key={l} type="button" lang={l} onClick={() => choose(l)} aria-pressed={current === l}
          className={`min-h-9 px-2 transition-colors ${current === l
            ? (dark ? 'bg-haldi text-kajal' : 'bg-night text-paper')
            : (dark ? 'text-paper/80 hover:text-haldi' : 'text-ink-soft hover:text-night')}`}>
          {LOCALE_NAMES[l]}
        </button>
      ))}
    </div>
  );
}
