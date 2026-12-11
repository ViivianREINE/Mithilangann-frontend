import { describe, expect, it } from 'vitest';
import { pick, isLocale, DICTS } from '@/lib/i18n';
import { entryHref, SECTION_STYLES, styleOf } from '@/lib/sections';

describe('translation fallback', () => {
  const tr = { en: { title: 'Chhath', summary: 'Sun festival', body: 'Body' }, mai: { title: 'छठि' } };
  it('uses the requested locale title and fills missing fields from English', () => {
    const r = pick(tr, 'mai');
    expect(r.used).toBe('mai');
    expect(r.title).toBe('छठि');
    expect(r.body).toBe('Body');
    expect(r.fieldsFromEnglish).toBe(true);
  });
  it('falls back to English when a locale is missing', () => {
    expect(pick(tr, 'anp').used).toBe('en');
    expect(pick(tr, 'hi').title).toBe('Chhath');
  });
  it('validates locales', () => {
    expect(isLocale('mai')).toBe(true);
    expect(isLocale('fr')).toBe(false);
  });
  it('never invents Angika interface strings (uses Hindi)', () => {
    expect(DICTS.anp).toBe(DICTS.hi);
  });
});

describe('sections', () => {
  it('defines exactly ten rooms with unique routes', () => {
    expect(SECTION_STYLES).toHaveLength(10);
    expect(new Set(SECTION_STYLES.map((s) => s.route)).size).toBe(10);
  });
  it('builds entry links per room, with the Chhath special route', () => {
    expect(entryHref({ section: 'origins', slug: 'videha-kingdom' })).toBe('/origins/videha-kingdom');
    expect(entryHref({ section: 'festivals', slug: 'chhath-puja' })).toBe('/festivals/chhath-puja');
    expect(entryHref({ section: 'arrival', slug: 'welcome' })).toBe('/');
    expect(styleOf('nope').key).toBe('arrival');
  });
});
