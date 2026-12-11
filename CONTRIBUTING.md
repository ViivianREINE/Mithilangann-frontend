# Contributing to Mithilangann Frontend

- Branch per change (`feature/<topic>`), commits as the project owner identity. No force-pushes.
- Content comes from the API. Do not hard-code cultural text in components; add it through the CMS.
- Follow DESIGN-SYSTEM.md: no gradients beyond *dusk*, no glassmorphism, no generic card grids, square edges, double borders.
- New illustrations: add an SVG component in `src/components/art/Motifs.tsx` and register it in `public/assets/manifest.json`. Never present illustrations as photographs or documentation.
- Accessibility: alt text on every image, keyboard-reachable controls, `lang` on every non-English string, `prefers-reduced-motion` respected.
- Before pushing: `npm run lint && npm run typecheck && npm test && npm run build`, plus `npm run test:e2e` against a local stack.
