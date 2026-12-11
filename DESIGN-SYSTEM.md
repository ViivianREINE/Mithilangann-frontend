# Mithilangan Design System

The design comes from Mithila itself: the **angan** (courtyard), the **double-line border** of Mithila painting, the hatched *kachni* line, the filled *bharni* colour field, the handmade paper of the painters, and the dusk light of a Chhath ghat. It must never read as a generic template with purple paint on it.

## Colour

| Token | Hex | Use |
|---|---|---|
| `--color-night` (Deep purple) | `#42205D` | Primary brand, night/Chhath sections, headings on paper |
| `--color-plum` (Royal plum) | `#79509B` | Secondary, hover, links on dark |
| `--color-paper` (Handmade ivory) | `#F4E9D9` | Default page background |
| `--color-terracotta` | `#C65C42` | Accent: sindur red, active states, key rules |
| `--color-haldi` (Haldi gold) | `#D5A64C` | Highlights, sun, focus ring on dark |
| `--color-leaf` | `#526B48` | Nature/land, success, verification badges |
| `--color-ink` | `#1E1426` | Body text on paper (ink of the line drawing) |
| `--color-paper-deep` | `#EADBC4` | Cards and wells on paper |
| `--color-kajal` | `#120A18` | Deepest backgrounds |

Contrast: ink on paper ≈ 15:1; paper on night ≈ 11:1; haldi on night ≈ 6:1. Terracotta is used for large text or UI only (≈ 3.6:1 on paper), never for body copy.

No gradients except two named ones: **dusk** (night → plum → terracotta, Chhath only) and **paper vignette** (subtle radial darkening at page edges). No glassmorphism, no glow shadows.

## Typography

| Role | Latin | Devanagari | Notes |
|---|---|---|---|
| Display | Fraunces (variable, soft optical size) | Tiro Devanagari Hindi | Large editorial titles, italics for epigraphs |
| Body & UI | Mukta | Mukta | One family covers both scripts with matched metrics |
| Script specimen | — | — | Noto Sans Tirhuta for Mithilakshar samples |

Fonts are self-hosted via `@fontsource` packages (no third-party font CDN, no tracking). Scale (rem): 0.8125 · 0.875 · 1 · 1.125 · 1.375 · 1.75 · 2.25 · 3 · 4 · 5.5 (fluid with `clamp`). Body 1.0625 rem / 1.7 line height, which Devanagari needs for its matras. Max measure 68ch. `lang` attributes are set on every Maithili/Angika/Hindi string so screen readers and line-breaking behave.

## Space, grid, shape

- 4 px base. Section rhythm alternates **tight** (py-16) and **open** (py-28) bands.
- 12-column grid, 1280 px max, with deliberate asymmetry: content often spans 7 columns with a 4-column margin note ("the margin note" pattern, like a pandit's gloss).
- Corners: square for paper surfaces and images (paintings have hard edges); 999 px pill for chips. No rounded "SaaS cards".

## Signature components

| Component | Description |
|---|---|
| `DoubleBorder` | Two parallel 1.5 px rules with hatched (kachni) infill between them, optional corner rosettes; frames hero images and featured panels |
| `Frieze` | Horizontal repeating band of motifs (fish, lotus, bamboo leaf, parrot), used as section dividers |
| `MotifIcon` | Original hand-drawn SVG motifs: fish pair, lotus, peacock, sun-face, turtle, bamboo, tree of life, conch, lamp, soop |
| `NatureBadge` / `VerificationBadge` | Tells readers what kind of knowledge an entry is and how well it is reviewed |
| `MarginNote` | Side column for regional variation, sources and caveats |
| `Ghat` | Chhath's full-bleed dusk-to-dawn scroll experience |
| `ListeningRoom` | Music player: native `<audio>` for permitted files; privacy-enhanced YouTube embed (youtube-nocookie) only after user click |
| `MithilaMap` | MapLibre map with motif markers and an accessible list alternative |
| `Timeline` | Horizontal on desktop / vertical on mobile, era bands drawn as painted strips |
| `LangSwitch` | English · हिन्दी · मैथिली · अंगिका, with honest fallback notices |

## Illustration direction

- All interface illustrations are **original SVGs drawn in code for Mithilangan**, in the Mithila idiom: closed outlines, double contours, fill-every-space hatching, frontal eyes, stylised fish scales and lotus petals.
- They are labelled as illustrations in `public/assets/manifest.json` and never captioned as historical or ritual documentation.
- Documentary images (festivals, places, artists' work) come only from licensed sources (Wikimedia Commons with credits, or uploads with recorded permission).
- Motifs are used in their cultural sense: fish and lotus in marriage/abundance contexts, the sun for Chhath, serpents for Bishahari. They are not scattered decoratively.

## Motion

- Short and purposeful: 180–420 ms ease-out. Reveal-on-scroll for editorial blocks; the Chhath sun rises with scroll.
- Everything respects `prefers-reduced-motion` (no parallax, no auto-advancing).

## Responsive behaviour

Mobile-first. Breakpoints: 640 / 768 / 1024 / 1280. Navigation collapses into a full-screen "angan" menu below 1024 px. The map gets a list toggle on small screens. Timelines go vertical below 768 px. Tap targets are ≥ 44 px.

## Accessibility

WCAG 2.2 AA. Visible focus ring (haldi on dark, night on paper). Skip link. Landmarks. Alt text is required for every image (enforced by the API). Embeds are never autoplayed. Every interactive map feature has a list equivalent.
