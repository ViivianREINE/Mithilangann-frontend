import type { ReactNode } from 'react';
import { Fish, Lotus } from './Motifs';

/** The Mithila double border: two rules with a hatched band between, framing a panel. */
export function DoubleBorder({ children, className = '', tone = 'ink', corners = true }: { children: ReactNode; className?: string; tone?: 'ink' | 'paper' | 'haldi'; corners?: boolean }) {
  const color = tone === 'paper' ? 'text-paper' : tone === 'haldi' ? 'text-haldi' : 'text-ink';
  return (
    <div className={`relative ${color} ${className}`}>
      <div aria-hidden className="pointer-events-none absolute inset-0 border-[1.5px] border-current" />
      <div aria-hidden className="pointer-events-none absolute inset-[9px] border-[1.5px] border-current" />
      <div aria-hidden className="pointer-events-none absolute inset-[1.5px] [mask:linear-gradient(#000_0_0)_content-box_exclude,linear-gradient(#000_0_0)] p-[7.5px] opacity-80"
        style={{ backgroundImage: 'repeating-linear-gradient(-55deg, currentColor 0 1px, transparent 1px 5px)' }} />
      {corners && (['left-0 top-0', 'right-0 top-0', 'left-0 bottom-0', 'right-0 bottom-0'] as const).map((pos) => (
        <span key={pos} aria-hidden className={`absolute ${pos} block h-[18px] w-[18px] bg-terracotta`} style={{ clipPath: 'polygon(50% 0,100% 50%,50% 100%,0 50%)' }} />
      ))}
      <div className="relative p-[18px]">{children}</div>
    </div>
  );
}

/** A repeating frieze used between sections. Motifs alternate like a painted border. */
export function Frieze({ className = '', variant = 'fish' }: { className?: string; variant?: 'fish' | 'lotus' | 'triangles' }) {
  if (variant === 'triangles') {
    return (
      <div aria-hidden className={`h-6 w-full ${className}`}
        style={{ backgroundImage: 'linear-gradient(135deg, var(--color-terracotta) 25%, transparent 25%), linear-gradient(225deg, var(--color-terracotta) 25%, transparent 25%)', backgroundSize: '24px 24px', backgroundPosition: '0 0' }} />
    );
  }
  return (
    <div aria-hidden className={`flex items-center gap-4 overflow-hidden py-3 ${className}`}>
      <div className="double-rule-bottom flex-1 text-ink/70" />
      {variant === 'fish' ? (
        <div className="flex items-center gap-2">
          <Fish className="h-7 w-14 -scale-x-100" />
          <Lotus className="h-9 w-9" />
          <Fish className="h-7 w-14" />
        </div>
      ) : (
        <div className="flex items-center gap-3"><Lotus className="h-7 w-7" /><Lotus className="h-10 w-10" /><Lotus className="h-7 w-7" /></div>
      )}
      <div className="double-rule-bottom flex-1 text-ink/70" />
    </div>
  );
}

/** Aripan-style threshold pattern drawn with dots and petals (rice-paste idiom), as an SVG band. */
export function AripanBand({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden className={className} viewBox="0 0 600 60" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id="aripan" width="60" height="60" patternUnits="userSpaceOnUse">
          <circle cx="30" cy="30" r="10" fill="none" stroke="#F4E9D9" strokeWidth="2" />
          {[0, 90, 180, 270].map((a) => <path key={a} transform={`rotate(${a} 30 30)`} d="M30 20 Q25 10 30 2 Q35 10 30 20 Z" fill="#F4E9D9" />)}
          {[45, 135, 225, 315].map((a) => <circle key={a} cx={30 + Math.cos((a * Math.PI) / 180) * 20} cy={30 + Math.sin((a * Math.PI) / 180) * 20} r="2.4" fill="#F4E9D9" />)}
          <circle cx="30" cy="30" r="3" fill="#F4E9D9" />
        </pattern>
      </defs>
      <rect width="600" height="60" fill="url(#aripan)" />
    </svg>
  );
}
