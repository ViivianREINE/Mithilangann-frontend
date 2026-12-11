import type { PlaceFeature } from './types';
import { pick } from './i18n';
import { entryHref } from './sections';
import type { Locale } from './types';

export interface MapPoint { slug: string; href: string; title: string; kind: string; section: string; summary?: string | null; lat: number; lng: number; approximate: boolean }

export function toPoints(features: PlaceFeature[], locale: Locale): MapPoint[] {
  return features.map((f) => {
    const e = f.properties;
    const tr = pick(e.translations, locale);
    return { slug: e.slug, href: entryHref(e), title: tr.title, summary: tr.summary, kind: e.kind, section: e.section, lat: f.geometry.coordinates[1], lng: f.geometry.coordinates[0], approximate: !!(e.attributes as { approximateLocation?: boolean }).approximateLocation };
  });
}
