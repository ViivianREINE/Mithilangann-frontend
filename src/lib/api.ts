import 'server-only';
import { connection } from 'next/server';
import type { EntryCard, Paged, PlaceFeature, PublicEntry, SectionInfo } from './types';

/**
 * Typed client for the PUBLIC Mithilangan API. Server-side only: the browser never talks to the API directly
 * for page content, and this module can never reach /admin routes.
 */
const BASE = (process.env.MITHILANGAN_API_URL ?? 'http://localhost:4000').replace(/\/$/, '');

export class ApiUnavailable extends Error {
  constructor(public status: number, message: string) { super(message); }
}

async function get<T>(path: string, params?: Record<string, string | number | boolean | undefined | null>): Promise<T> {
  await connection(); // render at request time, never at build time
  const qs = params ? new URLSearchParams(Object.entries(params).filter(([, v]) => v !== undefined && v !== null && v !== '').map(([k, v]) => [k, String(v)])).toString() : '';
  const url = `${BASE}/api/v1/public${path}${qs ? `?${qs}` : ''}`;
  let res: Response;
  try {
    res = await fetch(url, { next: { revalidate: 30 }, headers: { Accept: 'application/json' } });
  } catch {
    throw new ApiUnavailable(503, 'The archive service is not reachable right now.');
  }
  if (res.status === 404) throw new ApiUnavailable(404, 'Not found');
  if (!res.ok) throw new ApiUnavailable(res.status, `The archive service answered ${res.status}.`);
  return res.json() as Promise<T>;
}

export interface ListParams { section?: string; kind?: string; q?: string; region?: string; tag?: string; featured?: boolean; sort?: string; page?: number; pageSize?: number }

export const api = {
  sections: () => get<{ data: SectionInfo[] }>('/sections').then((r) => r.data),
  entries: (p: ListParams = {}) => get<Paged<EntryCard>>('/entries', { ...p }),
  entry: (slug: string) => get<{ data: PublicEntry }>(`/entries/${encodeURIComponent(slug)}`).then((r) => r.data),
  search: (q: string, p: Omit<ListParams, 'q'> = {}) => get<Paged<EntryCard>>('/search', { q, ...p }),
  timeline: () => get<{ data: EntryCard[] }>('/timeline').then((r) => r.data),
  places: () => get<{ type: 'FeatureCollection'; features: PlaceFeature[] }>('/places'),
  calendar: () => get<{ data: { months: string[]; festivals: EntryCard[] } }>('/calendar').then((r) => r.data),
};

/** Run several requests; failures resolve to null so one broken strip doesn't take down a whole page. */
export async function settle<T>(p: Promise<T>): Promise<T | null> {
  try { return await p; } catch (e) { if (e instanceof ApiUnavailable && e.status !== 404) console.error('[api]', e.message); return null; }
}
