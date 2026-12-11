/** Types mirroring PROJECT-OPERATIONS/API-CONTRACT.md (public endpoints). */
export type Locale = 'mai' | 'anp' | 'hi' | 'en';
export type SectionKey = 'arrival' | 'origins' | 'land' | 'language' | 'rituals' | 'festivals' | 'art' | 'music' | 'everyday' | 'today';
export type Nature = 'historical' | 'archaeological' | 'ethnographic' | 'religious_belief' | 'oral_tradition' | 'folklore' | 'linguistic' | 'contemporary';
export type Verification = 'unverified' | 'source_cited' | 'community_reviewed' | 'expert_verified';

export interface Translation {
  title: string; subtitle?: string | null; summary?: string | null; body?: string | null;
  significance?: string | null; regionalVariation?: string | null; reviewed?: boolean;
}

export interface Media {
  id: string; kind: 'image' | 'audio' | 'video_embed' | 'document'; url: string; mimeType?: string | null;
  width?: number | null; height?: number | null; durationSec?: number | null;
  title: string; caption?: string | null; altText?: string | null; creator?: string | null; credit?: string | null;
  license?: string | null; licenseUrl?: string | null; permission: string; sourcePageUrl?: string | null;
  embedProvider?: string | null; embedId?: string | null; isIllustration: boolean; category?: string | null; role?: string;
}

export interface Source {
  id: string; title: string; author?: string | null; institution?: string | null; url?: string | null; archivalRef?: string | null;
  sourceType: string; year?: string | null; verification: string; locator?: string | null; claim?: string | null;
}

export interface EntryCard {
  id: string; slug: string; section: SectionKey; kind: string; nature: Nature; verification: Verification; originalLocale: Locale;
  regions: string[]; period?: string | null; dateLabel?: string | null; startYear?: number | null; endYear?: number | null;
  latitude?: number | null; longitude?: number | null; tags: string[]; attributes: Record<string, unknown>;
  isIllustrative: boolean; featured: boolean; translations: Partial<Record<Locale, Translation>>;
  cover: Media | null; mediaCount?: { listen: number }; publishedAt: string;
}

export interface PublicEntry extends EntryCard {
  media: Media[]; sources: Source[]; related: EntryCard[]; more: EntryCard[]; preview?: boolean;
}

export interface PageMeta { page: number; pageSize: number; total: number; totalPages: number; query?: string }
export interface Paged<T> { data: T[]; meta: PageMeta }

export interface SectionInfo {
  key: SectionKey; order: number; route: string; title: Partial<Record<Locale, string>>; kinds: string[];
  total: number; kindCounts: Record<string, number>;
}

export interface PlaceFeature { type: 'Feature'; geometry: { type: 'Point'; coordinates: [number, number] }; properties: EntryCard }
