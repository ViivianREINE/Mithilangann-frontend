# Component reference

| Component | File | Props / behaviour |
|---|---|---|
| `Motif`, `Fish`, `Lotus`, `SunFace`, `Peacock`, `Bamboo`, `Turtle`, `Parrot`, `Lamp`, `Soop`, `TreeOfLife`, `Conch` | art/Motifs.tsx | SVG props + `title` (sets role=img). Decorative if no title. `Fish` takes `tone="dark"` for night backgrounds. |
| `DoubleBorder` | art/Borders.tsx | Mithila double frame with hatched band; `tone` ink/paper/haldi; `corners`. |
| `Frieze` | art/Borders.tsx | Section divider; `variant` fish/lotus/triangles. |
| `AripanBand` | art/Borders.tsx | Rice-paste style band for dark surfaces. |
| `Folio` / `Plate` / `Row` | entry/Cards.tsx | Entry cards: image-led, text-led, dense row. All take `e: EntryCard, locale`. |
| `EntryView` | entry/EntryView.tsx | Full entry page: header, phrase panel, festival days, markdown body, significance, listening room, gallery, attributes, regional variation, sources, related. |
| `ListeningRoom` | entry/ListeningRoom.tsx (client) | Only renders for real audio files or YouTube embeds. YouTube loads after a click via youtube-nocookie. |
| `NatureBadge`, `VerificationBadge`, `KindLabel` | entry/Badges.tsx | Knowledge type and review status, with explanatory titles. |
| `Room` | section/Room.tsx | Room template: hero, optional feature, filter bar (GET form), editorial grid, pagination. |
| `SectionHero`, `FilterBar`, `ArchiveGrid`, `Pagination`, `EmptyState`, `ArchiveUnavailable`, `SectionHeading` | section/SectionParts.tsx | Building blocks for rooms. |
| `Timeline`, `LifeJourney`, `FestivalCalendar`, `ChhathBanner`, `ScriptSpecimen`, `SalonWall`, `EmblemStillLife` | section/Features.tsx | Room-specific features fed by API data. |
| `MithilaMap` | section/MithilaMap.tsx (client) | MapLibre map with motif markers and a list alternative; falls back to the list if the style fails. |
| `LangSwitch`, `MobileMenu` | layout/ (client) | Cookie-based language switch; full-screen accessible menu with focus trap and Escape. |
