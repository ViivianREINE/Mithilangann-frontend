'use client';
import { useEffect } from 'react';
import { Lamp } from '@/components/art/Motifs';

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return (
    <div role="alert" className="mx-auto flex min-h-[60dvh] max-w-xl flex-col items-center justify-center gap-4 px-4 py-20 text-center">
      <Lamp className="h-20 w-20" />
      <h1 className="font-display text-4xl text-night">The courtyard is quiet for a moment</h1>
      <p className="text-ink-soft">Something went wrong while opening this page.</p>
      <button type="button" onClick={reset} className="mt-2 inline-flex min-h-11 items-center bg-night px-5 text-paper">Try again</button>
    </div>
  );
}
