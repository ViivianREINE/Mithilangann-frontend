import { NATURE_LABEL, VERIFICATION_LABEL, KIND_LABEL } from '@/lib/i18n';
import type { Nature, Verification } from '@/lib/types';

export function NatureBadge({ nature, dark = false }: { nature: Nature; dark?: boolean }) {
  const n = NATURE_LABEL[nature];
  return (
    <span title={n.note} className={`inline-flex items-center gap-1.5 border px-2 py-0.5 text-[0.75rem] font-medium uppercase tracking-wide ${dark ? 'border-paper/40 text-paper/90' : 'border-ink/30 text-ink-soft'}`}>
      <span aria-hidden className="h-1.5 w-1.5 rotate-45 bg-terracotta" />{n.en}
    </span>
  );
}

export function VerificationBadge({ v, dark = false }: { v: Verification; dark?: boolean }) {
  const x = VERIFICATION_LABEL[v];
  const tone = { muted: dark ? 'text-paper/75' : 'text-ink-soft', warn: 'text-terracotta', ok: 'text-leaf', strong: 'text-leaf font-semibold' }[x.tone];
  return (
    <span title={x.note} className={`inline-flex items-center gap-1.5 text-[0.8125rem] ${tone}`}>
      <svg aria-hidden viewBox="0 0 16 16" className="h-3.5 w-3.5"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.5" />{x.tone === 'ok' || x.tone === 'strong' ? <path d="M5 8.2l2 2 4-4.4" fill="none" stroke="currentColor" strokeWidth="1.6" /> : <path d="M8 4.5v4M8 10.8v.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />}</svg>
      {x.en}
    </span>
  );
}

export const KindLabel = ({ kind, className = '' }: { kind: string; className?: string }) => (
  <span className={`font-display text-[0.8125rem] italic text-terracotta ${className}`}>{KIND_LABEL[kind] ?? kind}</span>
);
