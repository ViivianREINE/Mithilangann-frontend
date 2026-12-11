/**
 * Original Mithila-idiom motifs drawn for Mithilangan (see public/assets/manifest.json).
 * These are interface ILLUSTRATIONS, not documentation of any artwork or ritual.
 * Idiom: closed ink outlines, doubled contours, hatched (kachni) infill, frontal eyes, every space filled.
 */
import type { SVGProps } from 'react';

type P = SVGProps<SVGSVGElement> & { title?: string; tone?: 'light' | 'dark' };
const INK = '#1E1426';

function Svg({ title, children, viewBox, ...rest }: P & { viewBox: string }) {
  return (
    <svg viewBox={viewBox} role={title ? 'img' : 'presentation'} aria-hidden={title ? undefined : true} {...rest}>
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}

/** Hatch pattern: diagonal kachni lines in a given colour. */
export function HatchDefs({ id, color = INK, gap = 4, angle = 45 }: { id: string; color?: string; gap?: number; angle?: number }) {
  return (
    <pattern id={id} width={gap} height={gap} patternUnits="userSpaceOnUse" patternTransform={`rotate(${angle})`}>
      <line x1="0" y1="0" x2="0" y2={gap} stroke={color} strokeWidth="0.9" />
    </pattern>
  );
}

export function Fish({ title, tone = 'light', ...p }: P) {
  const ink = tone === 'dark' ? '#F4E9D9' : INK;
  return (
    <Svg viewBox="0 0 220 110" title={title} {...p}>
      <defs>
        <HatchDefs id={`fish-hatch-${tone}`} color={ink} gap={4} />
        <pattern id={`fish-scale-${tone}`} width="14" height="10" patternUnits="userSpaceOnUse">
          <path d="M0 10 Q7 0 14 10" fill="none" stroke={ink} strokeWidth="1.1" />
        </pattern>
      </defs>
      {/* tail */}
      <path d="M168 55 L212 18 Q200 55 212 92 Z" fill="#C65C42" stroke={ink} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M176 55 L203 32 M176 55 L200 55 M176 55 L203 78" stroke={ink} strokeWidth="1.3" />
      {/* body: outer and inner contour */}
      <path d="M14 55 Q60 4 130 18 Q160 26 172 55 Q160 84 130 92 Q60 106 14 55 Z" fill="#D5A64C" stroke={ink} strokeWidth="2.6" />
      <path d="M26 55 Q64 15 128 27 Q152 34 162 55 Q152 76 128 83 Q64 95 26 55 Z" fill="none" stroke={ink} strokeWidth="1.2" />
      {/* scale field */}
      <path d="M70 32 Q120 20 150 44 L150 66 Q120 90 70 78 Q86 55 70 32 Z" fill={`url(#fish-scale-${tone})`} stroke={ink} strokeWidth="1.2" />
      {/* gill band, hatched */}
      <path d="M58 30 Q74 55 58 80 L68 80 Q84 55 68 30 Z" fill={`url(#fish-hatch-${tone})`} stroke={ink} strokeWidth="1.2" />
      {/* fins */}
      <path d="M96 22 Q104 4 122 8 Q116 18 118 24" fill="#79509B" stroke={ink} strokeWidth="1.8" />
      <path d="M96 88 Q104 104 122 102 Q116 92 118 86" fill="#79509B" stroke={ink} strokeWidth="1.8" />
      {/* frontal Mithila eye */}
      <circle cx="38" cy="50" r="9" fill="#F4E9D9" stroke={ink} strokeWidth="2" />
      <circle cx="38" cy="50" r="4.2" fill={ink} />
      <circle cx="36.6" cy="48.6" r="1.2" fill="#F4E9D9" />
      <path d="M17 60 Q24 64 30 61" stroke={ink} strokeWidth="1.6" fill="none" />
    </Svg>
  );
}

export function Lotus({ title, ...p }: P) {
  const petals = Array.from({ length: 8 }, (_, i) => i * 45);
  return (
    <Svg viewBox="0 0 200 200" title={title} {...p}>
      <defs><HatchDefs id="lotus-hatch" gap={3.5} angle={-35} /></defs>
      <circle cx="100" cy="100" r="94" fill="none" stroke={INK} strokeWidth="2" />
      <circle cx="100" cy="100" r="88" fill="none" stroke={INK} strokeWidth="1" strokeDasharray="2 4" />
      {petals.map((a) => (
        <g key={`o${a}`} transform={`rotate(${a} 100 100)`}>
          <path d="M100 100 Q76 60 100 16 Q124 60 100 100 Z" fill="#C65C42" stroke={INK} strokeWidth="2.2" />
          <path d="M100 92 Q86 62 100 30 Q114 62 100 92 Z" fill="url(#lotus-hatch)" stroke={INK} strokeWidth="1" />
        </g>
      ))}
      {petals.map((a) => (
        <g key={`i${a}`} transform={`rotate(${a + 22.5} 100 100)`}>
          <path d="M100 100 Q86 76 100 50 Q114 76 100 100 Z" fill="#D5A64C" stroke={INK} strokeWidth="1.8" />
        </g>
      ))}
      <circle cx="100" cy="100" r="17" fill="#42205D" stroke={INK} strokeWidth="2" />
      {Array.from({ length: 10 }, (_, i) => {
        const t = (i / 10) * Math.PI * 2;
        return <circle key={i} cx={100 + Math.cos(t) * 10} cy={100 + Math.sin(t) * 10} r="2" fill="#D5A64C" />;
      })}
    </Svg>
  );
}

/** The sun with a face, as painted for Chhath and on kohbar walls. */
export function SunFace({ title, ...p }: P) {
  const rays = Array.from({ length: 24 }, (_, i) => i * 15);
  return (
    <Svg viewBox="0 0 240 240" title={title} {...p}>
      <defs><HatchDefs id="sun-hatch" gap={3.5} angle={20} /></defs>
      {rays.map((a, i) => (
        <g key={a} transform={`rotate(${a} 120 120)`}>
          {i % 2 === 0
            ? <path d="M120 6 L132 44 L108 44 Z" fill="#C65C42" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
            : <path d="M120 20 Q128 34 120 46 Q112 34 120 20 Z" fill="#D5A64C" stroke={INK} strokeWidth="1.6" />}
        </g>
      ))}
      <circle cx="120" cy="120" r="76" fill="#D5A64C" stroke={INK} strokeWidth="2.8" />
      <circle cx="120" cy="120" r="68" fill="none" stroke={INK} strokeWidth="1.2" />
      <circle cx="120" cy="120" r="62" fill="url(#sun-hatch)" opacity=".35" />
      {/* face */}
      <path d="M86 102 Q96 92 108 102" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M132 102 Q144 92 154 102" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <ellipse cx="97" cy="112" rx="10" ry="7" fill="#F4E9D9" stroke={INK} strokeWidth="2" />
      <ellipse cx="143" cy="112" rx="10" ry="7" fill="#F4E9D9" stroke={INK} strokeWidth="2" />
      <circle cx="99" cy="112" r="3.6" fill={INK} /><circle cx="145" cy="112" r="3.6" fill={INK} />
      <path d="M120 112 Q114 132 120 138 Q126 140 128 136" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <path d="M104 152 Q120 164 136 152 Q120 158 104 152 Z" fill="#C65C42" stroke={INK} strokeWidth="2" />
      <circle cx="84" cy="134" r="7" fill="#C65C42" opacity=".55" /><circle cx="156" cy="134" r="7" fill="#C65C42" opacity=".55" />
      <circle cx="120" cy="80" r="5" fill="#C65C42" stroke={INK} strokeWidth="1.4" />
    </Svg>
  );
}

export function Peacock({ title, ...p }: P) {
  return (
    <Svg viewBox="0 0 240 220" title={title} {...p}>
      <defs><HatchDefs id="pea-hatch" gap={3.5} /></defs>
      {/* tail fan of eyes */}
      {[-60, -40, -20, 0, 20].map((a, i) => (
        <g key={a} transform={`rotate(${a} 150 150)`}>
          <path d="M150 150 Q170 90 150 30" fill="none" stroke={INK} strokeWidth="1.6" />
          <ellipse cx="150" cy="40" rx="15" ry="20" fill={i % 2 ? '#526B48' : '#79509B'} stroke={INK} strokeWidth="2" />
          <ellipse cx="150" cy="42" rx="7" ry="10" fill="#D5A64C" stroke={INK} strokeWidth="1.4" />
          <circle cx="150" cy="44" r="3" fill={INK} />
        </g>
      ))}
      {/* body */}
      <path d="M70 196 Q40 150 70 110 Q92 84 120 110 Q150 140 150 150 Q140 196 70 196 Z" fill="#42205D" stroke={INK} strokeWidth="2.6" />
      <path d="M78 186 Q56 150 78 118 Q94 100 114 118 Q138 142 138 152 Q130 184 78 186 Z" fill="url(#pea-hatch)" stroke="#F4E9D9" strokeWidth="1" opacity=".6" />
      {/* neck and head */}
      <path d="M84 118 Q70 80 80 54 Q86 40 98 44 Q104 50 98 60 Q90 86 104 112" fill="#79509B" stroke={INK} strokeWidth="2.4" />
      <circle cx="91" cy="52" r="4" fill="#F4E9D9" stroke={INK} strokeWidth="1.4" /><circle cx="91" cy="52" r="1.8" fill={INK} />
      <path d="M80 54 L66 58 L80 60" fill="#D5A64C" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      {[0, 1, 2].map((i) => <g key={i}><line x1={92 + i * 4} y1="44" x2={88 + i * 6} y2="30" stroke={INK} strokeWidth="1.3" /><circle cx={88 + i * 6} cy="28" r="2.6" fill="#C65C42" stroke={INK} strokeWidth="1" /></g>)}
      <path d="M96 196 L92 214 M112 196 L116 214" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
    </Svg>
  );
}

export function Bamboo({ title, ...p }: P) {
  return (
    <Svg viewBox="0 0 80 260" title={title} {...p}>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x="30" y={10 + i * 48} width="20" height="44" rx="3" fill="#526B48" stroke={INK} strokeWidth="2" />
          <line x1="40" y1={14 + i * 48} x2="40" y2={50 + i * 48} stroke="#F4E9D9" strokeWidth="1" strokeDasharray="3 3" />
          <path d={`M50 ${18 + i * 48} Q70 ${8 + i * 48} 76 ${22 + i * 48} Q62 ${26 + i * 48} 50 ${24 + i * 48} Z`} fill="#D5A64C" stroke={INK} strokeWidth="1.4" />
          <path d={`M30 ${36 + i * 48} Q10 ${26 + i * 48} 4 ${40 + i * 48} Q18 ${44 + i * 48} 30 ${42 + i * 48} Z`} fill="#D5A64C" stroke={INK} strokeWidth="1.4" />
        </g>
      ))}
    </Svg>
  );
}

export function Turtle({ title, ...p }: P) {
  return (
    <Svg viewBox="0 0 200 150" title={title} {...p}>
      <defs><HatchDefs id="tur-hatch" gap={3.5} /></defs>
      {[[42, 40, -30], [158, 40, 30], [42, 112, 30], [158, 112, -30]].map(([x, y, r], i) => (
        <ellipse key={i} cx={x} cy={y} rx="22" ry="11" transform={`rotate(${r} ${x} ${y})`} fill="#526B48" stroke={INK} strokeWidth="2" />
      ))}
      <path d="M186 76 Q200 76 196 66" stroke={INK} strokeWidth="2" fill="none" />
      <ellipse cx="20" cy="76" rx="18" ry="13" fill="#526B48" stroke={INK} strokeWidth="2" />
      <circle cx="14" cy="72" r="3" fill={INK} />
      <ellipse cx="100" cy="76" rx="72" ry="54" fill="#D5A64C" stroke={INK} strokeWidth="2.8" />
      <ellipse cx="100" cy="76" rx="62" ry="45" fill="none" stroke={INK} strokeWidth="1.2" />
      <path d="M100 34 L122 52 L122 100 L100 118 L78 100 L78 52 Z" fill="#C65C42" stroke={INK} strokeWidth="2" />
      <path d="M78 52 L46 50 M122 52 L154 50 M78 100 L46 102 M122 100 L154 102 M100 34 L100 30 M100 118 L100 122" stroke={INK} strokeWidth="1.8" />
      <path d="M48 56 L76 58 L76 94 L48 96 Q38 76 48 56 Z M152 56 L124 58 L124 94 L152 96 Q162 76 152 56 Z" fill="url(#tur-hatch)" />
    </Svg>
  );
}

export function Parrot({ title, ...p }: P) {
  return (
    <Svg viewBox="0 0 160 200" title={title} {...p}>
      <defs><HatchDefs id="par-hatch" gap={3.2} angle={-40} /></defs>
      <path d="M70 196 L78 140 L92 140 L96 196 Z" fill="#526B48" stroke={INK} strokeWidth="2" />
      <path d="M50 150 Q30 90 66 52 Q96 30 116 58 Q132 90 110 150 Z" fill="#526B48" stroke={INK} strokeWidth="2.6" />
      <path d="M60 140 Q46 96 72 64 Q94 50 108 70 Q118 98 102 140 Z" fill="url(#par-hatch)" />
      <path d="M78 92 Q104 98 112 134 Q92 128 78 92 Z" fill="#D5A64C" stroke={INK} strokeWidth="1.8" />
      <circle cx="94" cy="56" r="26" fill="#526B48" stroke={INK} strokeWidth="2.4" />
      <path d="M112 50 Q140 52 136 76 Q128 70 116 68 Z" fill="#C65C42" stroke={INK} strokeWidth="2" />
      <circle cx="100" cy="50" r="6" fill="#F4E9D9" stroke={INK} strokeWidth="1.6" /><circle cx="101" cy="50" r="3" fill={INK} />
      <path d="M70 70 Q94 84 116 70" stroke="#C65C42" strokeWidth="3" fill="none" />
    </Svg>
  );
}

/** Clay lamp (diya), used for Chhath, Diwali and kosi bharai. */
export function Lamp({ title, ...p }: P) {
  return (
    <Svg viewBox="0 0 120 120" title={title} {...p}>
      <g className="anim-flicker">
        <path d="M60 14 Q74 40 60 58 Q46 40 60 14 Z" fill="#D5A64C" stroke={INK} strokeWidth="1.8" />
        <path d="M60 30 Q66 44 60 52 Q54 44 60 30 Z" fill="#C65C42" />
      </g>
      <path d="M14 66 Q60 58 106 66 Q96 102 60 104 Q24 102 14 66 Z" fill="#C65C42" stroke={INK} strokeWidth="2.4" />
      <path d="M22 72 Q60 66 98 72" stroke={INK} strokeWidth="1.2" fill="none" />
      {[30, 44, 60, 76, 90].map((x) => <circle key={x} cx={x} cy="86" r="3" fill="#D5A64C" stroke={INK} strokeWidth="1" />)}
    </Svg>
  );
}

/** Soop: the bamboo winnowing tray offered to the sun at Chhath. */
export function Soop({ title, ...p }: P) {
  return (
    <Svg viewBox="0 0 200 160" title={title} {...p}>
      <defs>
        <pattern id="weave" width="10" height="10" patternUnits="userSpaceOnUse">
          <rect width="10" height="10" fill="#D5A64C" />
          <path d="M0 5 H10 M5 0 V10" stroke={INK} strokeWidth="0.8" opacity=".6" />
        </pattern>
      </defs>
      <path d="M10 40 Q100 10 190 40 L170 140 Q100 158 30 140 Z" fill="url(#weave)" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M10 40 Q100 10 190 40" fill="none" stroke="#C65C42" strokeWidth="6" />
      <circle cx="70" cy="80" r="16" fill="#C65C42" stroke={INK} strokeWidth="2" />
      <circle cx="112" cy="74" r="13" fill="#526B48" stroke={INK} strokeWidth="2" />
      <path d="M128 96 Q150 84 160 104 Q148 116 128 108 Z" fill="#F4E9D9" stroke={INK} strokeWidth="2" />
      <circle cx="92" cy="112" r="14" fill="#D5A64C" stroke={INK} strokeWidth="2" />
      <circle cx="92" cy="112" r="7" fill="none" stroke={INK} strokeWidth="1.2" strokeDasharray="2 2" />
      <path d="M48 108 Q56 96 64 110 Q56 122 48 108 Z" fill="#79509B" stroke={INK} strokeWidth="1.6" />
    </Svg>
  );
}

export function TreeOfLife({ title, ...p }: P) {
  const leaves = [[100, 40], [64, 60], [136, 60], [44, 96], [156, 96], [78, 92], [122, 92], [60, 130], [140, 130], [100, 72]];
  return (
    <Svg viewBox="0 0 200 240" title={title} {...p}>
      <defs><HatchDefs id="tree-hatch" gap={3.5} /></defs>
      <path d="M92 236 Q96 170 100 120 Q104 170 108 236 Z" fill="#C65C42" stroke={INK} strokeWidth="2.4" />
      <path d="M100 150 Q70 130 60 130 M100 140 Q130 126 140 130 M100 120 Q78 100 78 92 M100 116 Q122 100 122 92 M100 100 Q100 80 100 72" stroke={INK} strokeWidth="2.4" fill="none" />
      {leaves.map(([x, y], i) => (
        <g key={i}>
          <path d={`M${x} ${y - 18} Q${x + 18} ${y} ${x} ${y + 18} Q${x - 18} ${y} ${x} ${y - 18} Z`} fill={i % 3 === 0 ? '#526B48' : i % 3 === 1 ? '#D5A64C' : '#79509B'} stroke={INK} strokeWidth="2" />
          <path d={`M${x} ${y - 12} L${x} ${y + 12}`} stroke={INK} strokeWidth="1" />
        </g>
      ))}
      <path d="M30 236 H170" stroke={INK} strokeWidth="2.4" />
      <rect x="30" y="226" width="140" height="10" fill="url(#tree-hatch)" />
    </Svg>
  );
}

/** Conch (shankh), blown at rituals. */
export function Conch({ title, ...p }: P) {
  return (
    <Svg viewBox="0 0 160 120" title={title} {...p}>
      <path d="M10 70 Q20 20 80 18 Q140 18 150 50 Q130 52 128 62 Q150 70 140 90 Q100 110 40 98 Q14 92 10 70 Z" fill="#F4E9D9" stroke={INK} strokeWidth="2.6" />
      {[40, 60, 80, 100].map((x) => <path key={x} d={`M${x} 24 Q${x - 8} 60 ${x + 6} 100`} stroke={INK} strokeWidth="1.3" fill="none" />)}
      <path d="M10 70 Q30 64 40 76 Q24 84 10 70 Z" fill="#C65C42" stroke={INK} strokeWidth="1.8" />
    </Svg>
  );
}

export const MOTIFS = { Fish, Lotus, SunFace, Peacock, Bamboo, Turtle, Parrot, Lamp, Soop, TreeOfLife, Conch };
export type MotifName = keyof typeof MOTIFS;

export function Motif({ name, ...p }: P & { name: MotifName }) {
  const C = MOTIFS[name];
  return <C {...p} />;
}
