'use client';
import { useRef, useState } from 'react';
import type { Media } from '@/lib/types';

/**
 * Plays only real, permitted media:
 * - audio files uploaded with recorded permission → native <audio> with custom accessible controls
 * - official YouTube uploads → click-to-load privacy-enhanced embed (youtube-nocookie), never autoplayed on page load
 */
export function ListeningRoom({ items, dark = true }: { items: Media[]; dark?: boolean }) {
  const playable = items.filter((m) => (m.kind === 'video_embed' && m.embedProvider === 'youtube' && m.embedId) || m.kind === 'audio');
  const [active, setActive] = useState(0);
  if (!playable.length) return null;
  const cur = playable[Math.min(active, playable.length - 1)];
  return (
    <section aria-label="Listening room" className={`grid gap-0 border-[1.5px] md:grid-cols-[1.4fr_1fr] ${dark ? 'on-dark border-paper/40 bg-night text-paper' : 'border-ink'}`}>
      <div className="p-3 sm:p-4">
        {cur.kind === 'audio' ? <AudioPlayer key={cur.id} m={cur} /> : <YouTubeFacade key={cur.id} m={cur} />}
        <Credit m={cur} />
      </div>
      <ol className={`max-h-[26rem] overflow-y-auto border-t md:border-l md:border-t-0 ${dark ? 'border-paper/25' : 'border-ink/20'}`}>
        {playable.map((m, i) => (
          <li key={m.id}>
            <button type="button" onClick={() => setActive(i)} aria-current={i === active}
              className={`flex w-full items-start gap-3 px-4 py-3 text-left transition-colors ${i === active ? (dark ? 'bg-plum/60' : 'bg-paper-deep') : (dark ? 'hover:bg-plum/30' : 'hover:bg-paper-deep/60')}`}>
              <span aria-hidden className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center border ${dark ? 'border-haldi text-haldi' : 'border-night text-night'}`}>
                {i === active ? <svg viewBox="0 0 10 10" className="h-3 w-3"><rect x="1" y="2" width="2" height="6" fill="currentColor" /><rect x="4.5" y="1" width="2" height="8" fill="currentColor" /><rect x="8" y="3" width="1.5" height="4" fill="currentColor" /></svg>
                  : <svg viewBox="0 0 10 10" className="h-3 w-3"><path d="M2 1l7 4-7 4z" fill="currentColor" /></svg>}
              </span>
              <span>
                <span className="block font-display leading-snug">{m.title}</span>
                <span className={`block text-xs ${dark ? 'text-paper/65' : 'text-ink-soft'}`}>{m.creator}{m.kind === 'video_embed' ? ' · YouTube' : ''}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Credit({ m }: { m: Media }) {
  return (
    <p className="mt-2 text-xs opacity-75">
      {m.caption ? <>{m.caption} </> : null}
      {m.credit ?? m.creator}{m.license ? ` · ${m.license}` : ''}
      {m.sourcePageUrl ? <> · <a className="underline underline-offset-2" href={m.sourcePageUrl} target="_blank" rel="noopener noreferrer">Original</a></> : null}
    </p>
  );
}

function YouTubeFacade({ m }: { m: Media }) {
  const [loaded, setLoaded] = useState(false);
  if (loaded) {
    return (
      <div className="relative aspect-video w-full bg-kajal">
        <iframe className="absolute inset-0 h-full w-full" src={`https://www.youtube-nocookie.com/embed/${m.embedId}?autoplay=1&rel=0`}
          title={m.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
      </div>
    );
  }
  return (
    <div className="relative flex aspect-video w-full flex-col items-center justify-center gap-4 bg-kajal p-6 text-center text-paper">
      <svg aria-hidden viewBox="0 0 200 60" className="absolute inset-x-0 top-1/2 h-24 w-full -translate-y-1/2 opacity-20">
        {Array.from({ length: 50 }, (_, i) => <rect key={i} x={i * 4} y={30 - ((i * 37) % 26)} width="2" height={((i * 37) % 26) * 2 + 2} fill="#D5A64C" />)}
      </svg>
      <p className="relative font-display text-xl">{m.title}</p>
      <button type="button" onClick={() => setLoaded(true)} className="relative flex min-h-11 items-center gap-2 bg-haldi px-5 font-semibold text-kajal hover:bg-paper">
        <svg aria-hidden viewBox="0 0 10 10" className="h-3.5 w-3.5"><path d="M2 1l7 4-7 4z" fill="currentColor" /></svg> Play from YouTube
      </button>
      <p className="relative max-w-sm text-xs text-paper/70">Loads YouTube’s privacy-enhanced player. YouTube may set cookies once you press play.</p>
    </div>
  );
}

function fmt(s: number) { if (!Number.isFinite(s)) return '0:00'; const m = Math.floor(s / 60); return `${m}:${String(Math.floor(s % 60)).padStart(2, '0')}`; }

function AudioPlayer({ m }: { m: Media }) {
  const ref = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [dur, setDur] = useState(m.durationSec ?? 0);
  const [error, setError] = useState(false);
  const toggle = () => { const a = ref.current; if (!a) return; if (a.paused) a.play().catch(() => setError(true)); else a.pause(); };
  return (
    <div className="flex aspect-video w-full flex-col justify-center gap-4 bg-kajal p-6 text-paper">
      <audio ref={ref} src={m.url} preload="metadata" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)} onLoadedMetadata={(e) => setDur(e.currentTarget.duration)} onError={() => setError(true)} />
      <p className="font-display text-xl">{m.title}</p>
      {error ? <p role="alert" className="text-sm text-haldi">This recording could not be loaded.</p> : (
        <div className="flex items-center gap-4">
          <button type="button" onClick={toggle} aria-label={playing ? 'Pause' : 'Play'} className="flex h-12 w-12 items-center justify-center bg-haldi text-kajal">
            {playing ? <svg viewBox="0 0 10 10" className="h-4 w-4"><rect x="2" y="1" width="2" height="8" fill="currentColor" /><rect x="6" y="1" width="2" height="8" fill="currentColor" /></svg>
              : <svg viewBox="0 0 10 10" className="h-4 w-4"><path d="M2 1l7 4-7 4z" fill="currentColor" /></svg>}
          </button>
          <input type="range" min={0} max={dur || 0} step={0.1} value={time} aria-label="Seek" aria-valuetext={`${fmt(time)} of ${fmt(dur)}`}
            onChange={(e) => { if (ref.current) ref.current.currentTime = Number(e.target.value); }} className="flex-1 accent-haldi" />
          <span className="w-20 text-right text-sm tabular-nums">{fmt(time)} / {fmt(dur)}</span>
        </div>
      )}
    </div>
  );
}
