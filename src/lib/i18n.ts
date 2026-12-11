import type { Locale, Nature, Translation, Verification } from './types';

export const LOCALES: Locale[] = ['en', 'hi', 'mai', 'anp'];
export const LOCALE_NAMES: Record<Locale, string> = { en: 'English', hi: 'हिन्दी', mai: 'मैथिली', anp: 'अंगिका' };
export const HTML_LANG: Record<Locale, string> = { en: 'en', hi: 'hi', mai: 'mai', anp: 'anp' };
export const LANG_COOKIE = 'mth_lang';

export function isLocale(v: unknown): v is Locale { return typeof v === 'string' && (LOCALES as string[]).includes(v); }

/**
 * Content fallback: requested → English → Hindi → anything. Returns which locale was actually used,
 * so the page can say honestly that a translation is missing.
 */
export function pick(translations: Partial<Record<Locale, Translation>>, locale: Locale) {
  const order: Locale[] = [locale, 'en', 'hi', 'mai', 'anp'];
  const used = order.find((l) => translations[l]?.title) ?? 'en';
  const base = translations[used] ?? { title: '' };
  // Merge field-by-field: a Maithili title with an English body is better than hiding the Maithili title.
  const en = translations.en;
  const merged: Translation & { used: Locale; fieldsFromEnglish: boolean } = {
    ...base,
    summary: base.summary ?? en?.summary ?? null,
    body: base.body ?? en?.body ?? null,
    significance: base.significance ?? en?.significance ?? null,
    regionalVariation: base.regionalVariation ?? en?.regionalVariation ?? null,
    subtitle: base.subtitle ?? en?.subtitle ?? null,
    used,
    fieldsFromEnglish: used !== 'en' && !!en && (!base.body || !base.summary),
  };
  return merged;
}

/**
 * Interface strings. English is authoritative. Hindi strings are standard. Maithili interface strings are a
 * first draft pending native-speaker review (tracked in the CMS hand-off). Angika uses Hindi interface strings
 * with an explicit notice until reviewed Angika strings are supplied: we do not invent Angika text.
 */
const en = {
  skip: 'Skip to content', search: 'Search', searchPlaceholder: 'Search rituals, festivals, places, songs…', menu: 'Menu', close: 'Close',
  explore: 'Explore', enter: 'Enter the courtyard', readMore: 'Read more', viewAll: 'View all', related: 'Connected entries', more: 'More in this room',
  sources: 'Sources', noSources: 'No sources recorded yet.', regionalVariation: 'Regional variation', significance: 'Why it matters',
  listen: 'Listen', watch: 'Watch', gallery: 'Gallery', credits: 'Credits', licence: 'Licence', via: 'via',
  loadPlayer: 'Load player', playerNotice: 'Loads YouTube’s player. YouTube may set cookies.', openOn: 'Open on',
  all: 'All', filter: 'Filter', results: 'results', noResults: 'Nothing found here yet.', page: 'Page', prev: 'Previous', next: 'Next',
  translationMissing: 'This entry has not been translated into your language yet. Showing',
  angikaNotice: 'Angika interface text is awaiting review by native speakers; menus are shown in Hindi.',
  errorTitle: 'The courtyard is quiet for a moment', errorBody: 'We could not reach the archive. Please try again shortly.', retry: 'Try again',
  notFoundTitle: 'This room does not exist', notFoundBody: 'The page may have moved, or the entry has not been published yet.', home: 'Back to the courtyard',
  illustration: 'Original illustration', onMap: 'On the map', listView: 'List', mapView: 'Map', timeline: 'Timeline',
  lifeJourney: 'From birth to remembrance', calendar: 'The festival year', contribute: 'Contribute', aboutArchive: 'About this archive',
  natureLabel: 'Kind of knowledge', verificationLabel: 'Review status', updated: 'Published',
  approx: 'Approximate location', place: 'Place', chhathTitle: 'Chhath at the ghat',
};
export type Dict = typeof en;

const hi: Dict = {
  skip: 'सामग्री पर जाएँ', search: 'खोजें', searchPlaceholder: 'संस्कार, पर्व, स्थान, गीत खोजें…', menu: 'मेनू', close: 'बंद करें',
  explore: 'देखें', enter: 'आँगन में प्रवेश करें', readMore: 'और पढ़ें', viewAll: 'सब देखें', related: 'जुड़ी हुई प्रविष्टियाँ', more: 'इस कक्ष में और',
  sources: 'स्रोत', noSources: 'अभी कोई स्रोत दर्ज नहीं।', regionalVariation: 'क्षेत्रीय भिन्नता', significance: 'महत्व',
  listen: 'सुनें', watch: 'देखें', gallery: 'चित्रावली', credits: 'श्रेय', licence: 'लाइसेंस', via: 'माध्यम',
  loadPlayer: 'प्लेयर चलाएँ', playerNotice: 'यूट्यूब का प्लेयर लोड होगा। यूट्यूब कुकी सेट कर सकता है।', openOn: 'खोलें',
  all: 'सभी', filter: 'छाँटें', results: 'परिणाम', noResults: 'यहाँ अभी कुछ नहीं मिला।', page: 'पृष्ठ', prev: 'पिछला', next: 'अगला',
  translationMissing: 'इस प्रविष्टि का आपकी भाषा में अनुवाद अभी नहीं हुआ है। दिखाया जा रहा है',
  angikaNotice: 'अंगिका इंटरफ़ेस पाठ की समीक्षा मूल भाषियों द्वारा होनी बाकी है; मेनू हिंदी में दिखाए गए हैं।',
  errorTitle: 'आँगन अभी शांत है', errorBody: 'हम संग्रह तक नहीं पहुँच सके। कृपया थोड़ी देर में फिर प्रयास करें।', retry: 'फिर प्रयास करें',
  notFoundTitle: 'यह कक्ष नहीं मिला', notFoundBody: 'पृष्ठ हट गया हो सकता है, या प्रविष्टि अभी प्रकाशित नहीं हुई।', home: 'आँगन में लौटें',
  illustration: 'मौलिक चित्रांकन', onMap: 'नक्शे पर', listView: 'सूची', mapView: 'नक्शा', timeline: 'समयरेखा',
  lifeJourney: 'जन्म से स्मरण तक', calendar: 'पर्वों का वर्ष', contribute: 'योगदान दें', aboutArchive: 'इस संग्रह के बारे में',
  natureLabel: 'ज्ञान का प्रकार', verificationLabel: 'समीक्षा की स्थिति', updated: 'प्रकाशित',
  approx: 'अनुमानित स्थान', place: 'स्थान', chhathTitle: 'घाट पर छठ',
};

// Draft Maithili interface strings — pending native review.
const mai: Dict = {
  ...hi,
  search: 'ताकू', searchPlaceholder: 'संस्कार, पाबनि, स्थान, गीत ताकू…', close: 'बन्न करू',
  explore: 'देखू', enter: 'अँगना मे आउ', readMore: 'आओर पढ़ू', viewAll: 'सभ देखू', related: 'जुड़ल प्रविष्टि',
  sources: 'स्रोत', listen: 'सुनू', watch: 'देखू', home: 'अँगना मे घुरू', retry: 'फेर प्रयास करू',
  lifeJourney: 'जन्म सँ स्मरण धरि', calendar: 'पाबनिक बरख', contribute: 'योगदान दिअ',
  translationMissing: 'एहि प्रविष्टिक अनुवाद अहाँक भाषा मे एखन धरि नहि भेल अछि। देखाओल जा रहल अछि',
};

export const DICTS: Record<Locale, Dict> = { en, hi, mai, anp: hi };
export const t = (locale: Locale): Dict => DICTS[locale];

export const NATURE_LABEL: Record<Nature, { en: string; hi: string; note: string }> = {
  historical: { en: 'Historical record', hi: 'ऐतिहासिक', note: 'Based on documented historical evidence or scholarship.' },
  archaeological: { en: 'Archaeological', hi: 'पुरातात्त्विक', note: 'Based on excavated or material evidence.' },
  ethnographic: { en: 'Living practice', hi: 'जीवित परंपरा', note: 'Describes customs as practised by communities; varies by place and family.' },
  religious_belief: { en: 'Religious belief', hi: 'धार्मिक आस्था', note: 'Describes faith and scripture-based tradition, not historical fact.' },
  oral_tradition: { en: 'Oral tradition', hi: 'मौखिक परंपरा', note: 'Passed down by word of mouth; versions differ.' },
  folklore: { en: 'Folklore', hi: 'लोककथा', note: 'Stories, sayings and symbolism held in common memory.' },
  linguistic: { en: 'Language', hi: 'भाषा', note: 'About language, script and usage.' },
  contemporary: { en: 'Contemporary', hi: 'समकालीन', note: 'About present-day people, institutions and events.' },
};

export const VERIFICATION_LABEL: Record<Verification, { en: string; hi: string; note: string; tone: 'muted' | 'warn' | 'ok' | 'strong' }> = {
  unverified: { en: 'Unverified', hi: 'असत्यापित', note: 'Not yet checked against sources.', tone: 'warn' },
  source_cited: { en: 'Sources cited · awaiting community review', hi: 'स्रोत सहित · सामुदायिक समीक्षा शेष', note: 'Checked against the cited sources; not yet reviewed by knowledgeable community members.', tone: 'muted' },
  community_reviewed: { en: 'Community reviewed', hi: 'समुदाय द्वारा समीक्षित', note: 'Reviewed by knowledgeable members of the community.', tone: 'ok' },
  expert_verified: { en: 'Expert verified', hi: 'विशेषज्ञ द्वारा सत्यापित', note: 'Verified by a subject expert.', tone: 'strong' },
};

export const KIND_LABEL: Record<string, string> = {
  welcome: 'Welcome', era: 'Era', event: 'Event', figure: 'Figure', source_text: 'Source text', region: 'Region', place: 'Place', river: 'River',
  language: 'Language', script: 'Script', phrase: 'Phrase', proverb: 'Saying', literature: 'Literature', ritual: 'Ritual', festival: 'Festival',
  art_form: 'Art form', motif: 'Motif', artist: 'Artist', architecture: 'Architecture', craft: 'Craft', song_genre: 'Song tradition',
  musician: 'Musician & poet', recording: 'Recording', oral_history: 'Oral history', food: 'Food', attire: 'Attire', household: 'Household',
  agriculture: 'Agriculture', object: 'Object', creator: 'Creators', institution: 'Institution', initiative: 'Initiative',
};
