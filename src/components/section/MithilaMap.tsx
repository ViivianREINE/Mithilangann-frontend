'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import 'maplibre-gl/dist/maplibre-gl.css';

import type { MapPoint } from '@/lib/mapPoints';
export type { MapPoint };


const STYLE = process.env.NEXT_PUBLIC_MAP_STYLE_URL || 'https://tiles.openfreemap.org/styles/positron';

/** Interactive map with a full list alternative (keyboard and screen-reader friendly; also shown if the map cannot load). */
export function MithilaMap({ points, compact = false }: { points: MapPoint[]; compact?: boolean }) {
  const el = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<'map' | 'list'>('map');
  const [failed, setFailed] = useState(false);
  const [active, setActive] = useState<MapPoint | null>(null);

  useEffect(() => {
    if (view !== 'map' || !el.current) return;
    let map: import('maplibre-gl').Map | undefined;
    let cancelled = false;
    (async () => {
      try {
        const maplibre = await import('maplibre-gl');
        if (cancelled || !el.current) return;
        const m0 = new maplibre.Map({ container: el.current, style: STYLE, center: [86.1, 26.15], zoom: compact ? 6.4 : 6.8, attributionControl: { compact: true }, cooperativeGestures: compact });
        map = m0;
        m0.addControl(new maplibre.NavigationControl({ showCompass: false }), 'top-right');
        m0.on('error', (e) => { if (String((e as unknown as { error?: { message?: string } }).error?.message ?? '').match(/style|Failed to fetch/i)) setFailed(true); });
        for (const p of points) {
          const m = document.createElement('button');
          m.type = 'button';
          m.className = 'mithila-marker';
          m.setAttribute('aria-label', p.title);
          m.style.cssText = `width:22px;height:22px;transform:rotate(45deg);border:2px solid #1E1426;background:${p.section === 'land' ? '#C65C42' : p.section === 'art' ? '#79509B' : '#D5A64C'};cursor:pointer;${p.approximate ? 'border-style:dashed;' : ''}`;
          m.addEventListener('click', () => setActive(p));
          new maplibre.Marker({ element: m }).setLngLat([p.lng, p.lat]).addTo(m0);
        }
      } catch { setFailed(true); }
    })();
    return () => { cancelled = true; map?.remove(); };
  }, [view, points, compact]);

  const showList = view === 'list' || failed;
  return (
    <div>
      <div className="mb-3 flex items-center gap-2" role="group" aria-label="View">
        {(['map', 'list'] as const).map((v) => (
          <button key={v} type="button" onClick={() => setView(v)} aria-pressed={view === v}
            className={`min-h-9 border px-3 text-sm ${view === v ? 'border-night bg-night text-paper' : 'border-ink/40'}`}>{v === 'map' ? 'Map' : 'List'}</button>
        ))}
        <span className="ml-auto text-xs text-ink-soft">Dashed markers are approximate locations.</span>
      </div>
      {failed && view === 'map' && <p role="status" className="mb-3 border-l-2 border-terracotta pl-3 text-sm">The base map could not be loaded, so places are shown as a list.</p>}
      {!showList && (
        <div className="relative border-[1.5px] border-ink p-[6px]">
          <div ref={el} className={`w-full border border-ink/60 ${compact ? 'h-[420px]' : 'h-[560px]'}`} aria-label="Map of Mithila places" role="region" />
          {active && (
            <div className="absolute bottom-6 left-6 right-6 max-w-sm border-[1.5px] border-ink bg-paper p-4 shadow-[6px_6px_0_#42205D] sm:right-auto">
              <button type="button" onClick={() => setActive(null)} className="absolute right-2 top-1 text-xl" aria-label="Close">×</button>
              <p className="font-display text-xs italic text-terracotta">{active.kind.replace('_', ' ')}</p>
              <p className="font-display text-xl text-night">{active.title}</p>
              {active.summary && <p className="mt-1 line-clamp-3 text-sm text-ink-soft">{active.summary}</p>}
              <Link href={active.href} className="mt-2 inline-block text-sm text-night underline decoration-terracotta underline-offset-4">Open entry →</Link>
            </div>
          )}
        </div>
      )}
      {showList && (
        <ul className="grid border-l-[1.5px] border-t-[1.5px] border-ink sm:grid-cols-2 lg:grid-cols-3">
          {(compact ? points.slice(0, 9) : points).map((p) => (
            <li key={p.slug} className="border-b-[1.5px] border-r-[1.5px] border-ink bg-paper p-4">
              <Link href={p.href} className="group block">
                <span className="font-display text-xs italic text-terracotta">{p.kind.replace('_', ' ')}{p.approximate ? ' · approximate' : ''}</span>
                <span className="block font-display text-lg text-night group-hover:underline">{p.title}</span>
                <span className="text-xs text-ink-soft">{p.lat.toFixed(2)}° N, {p.lng.toFixed(2)}° E</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {showList && compact && points.length > 9 && <Link href="/land" className="mt-3 inline-block text-sm text-night underline decoration-terracotta underline-offset-4">All {points.length} places →</Link>}
    </div>
  );
}

