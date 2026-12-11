# Mithilangann Frontend

The public website of **Mithilangan (मिथिलांगन)**, a living digital museum of Mithila. Ten rooms around one courtyard: The Arrival, Origins, The Land, Language, Life & Rituals, Festivals (with a dedicated Chhath experience), Art & Architecture, Music & Oral Traditions, Everyday Mithila and Mithila Today.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · MapLibre GL · react-markdown · self-hosted fonts (Fraunces, Tiro Devanagari Hindi, Mukta, Noto Sans Tirhuta) · Vitest · Playwright.

## Quick start

```bash
cp .env.example .env.local      # point MITHILANGAN_API_URL at the backend
npm install
npm run dev                     # http://localhost:3000
```

The backend ([Mithilangann-backend](https://github.com/ViivianREINE/Mithilangann-backend)) must be running and seeded. Without it, pages render a clear "archive unavailable" state instead of fake content.

## Scripts

| Script | |
|---|---|
| `npm run dev` / `build` / `start` | Develop / production build / serve on port 3000 |
| `npm run lint`, `npm run typecheck` | ESLint, TypeScript |
| `npm test` | Unit tests (Vitest + Testing Library) |
| `npm run test:e2e` | Playwright end-to-end tests against a running site and API (set `E2E_BASE_URL`; `CHROME_PATH` to use a system Chrome) |

## How it works

- **All cultural content is live from the API** (`src/lib/api.ts`, server-only, public endpoints only). Nothing in the archive is hard-coded in components. Pages render per request with 30-second fetch revalidation, so builds never depend on the API.
- **No mocks.** If the API is unreachable, each page shows an explicit unavailable state.
- **Languages:** English, हिन्दी, मैथिली, अंगिका via a cookie (`mth_lang`). Content falls back honestly (requested → English) and the page says so. Maithili interface strings are a draft pending native review. Angika interface text is **not invented**; it uses Hindi with a notice until reviewed strings are supplied.
- **Media:** documentary photos are Wikimedia Commons files with creator, licence and source link under every image. Music uses the official uploads through a click-to-load, privacy-enhanced YouTube player (`youtube-nocookie.com`). Uploaded audio with recorded permission plays in a native, keyboard-accessible player. No control appears without real media behind it.
- **Illustrations:** original SVG motifs in the Mithila idiom (`src/components/art/Motifs.tsx`), registered in `public/assets/manifest.json` and labelled as illustrations wherever they appear.
- **Map:** MapLibre with the OpenFreeMap "positron" style (no key). If tiles cannot load, the full place list is shown instead; the list is always one click away.

## Structure

```
src/app/                 routes: / (Arrival) · /<room> · /<room>/<slug> · /festivals/chhath-puja · /search · /about · /credits · /contribute
src/components/art       Motifs (SVG), DoubleBorder, Frieze, AripanBand
src/components/entry     Cards (Folio, Plate, Row), EntryView, ListeningRoom, Badges
src/components/section   Room, SectionParts (hero, filters, grid, pagination, states), Features (Timeline, LifeJourney, FestivalCalendar, ChhathBanner, ScriptSpecimen, SalonWall, EmblemStillLife), MithilaMap
src/components/layout    SiteHeader, MobileMenu, LangSwitch, SiteFooter, RevealScript
src/lib                  api (public client), types, i18n, sections, locale, pages, mapPoints
```

See [DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md), [ENVIRONMENT.md](./ENVIRONMENT.md), [docs/COMPONENTS.md](./docs/COMPONENTS.md) and [CONTRIBUTING.md](./CONTRIBUTING.md).
