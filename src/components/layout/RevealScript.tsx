'use client';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/** Progressive enhancement: elements with .reveal fade in when scrolled into view. Without JS they are simply visible. */
export function RevealScript() {
  const pathname = usePathname();
  useEffect(() => {
    document.documentElement.classList.add('js');
    const els = Array.from(document.querySelectorAll('.reveal:not(.is-visible)'));
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('is-visible')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach((e) => io.observe(e));
    // Safety net: never leave content hidden if an observer callback is missed.
    const t = window.setTimeout(() => els.forEach((e) => e.classList.add('is-visible')), 4000);
    return () => { io.disconnect(); window.clearTimeout(t); };
  }, [pathname]);
  return null;
}
