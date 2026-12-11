import Link from 'next/link';
import { Lamp } from '@/components/art/Motifs';

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60dvh] max-w-xl flex-col items-center justify-center gap-4 px-4 py-20 text-center">
      <Lamp className="h-20 w-20" />
      <h1 className="font-display text-4xl text-night">This room does not exist</h1>
      <p lang="mai" className="font-deva text-xl text-terracotta">ई कोठरी नहि भेटल</p>
      <p className="text-ink-soft">The page may have moved, or the entry has not been published yet.</p>
      <Link href="/" className="mt-2 inline-flex min-h-11 items-center bg-night px-5 text-paper">Back to the courtyard</Link>
    </div>
  );
}
