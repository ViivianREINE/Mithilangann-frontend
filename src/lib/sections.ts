import type { MotifName } from '@/components/art/Motifs';
import type { SectionKey } from './types';

/**
 * Presentation metadata for each room of the museum. Content comes from the API;
 * this file only decides how each room looks (motif, palette, numbering, lede).
 */
export interface SectionStyle {
  short: string;
  key: SectionKey; no: string; route: string; title: string; deva: string; motif: MotifName;
  theme: 'paper' | 'night' | 'deep' | 'dusk'; lede: string;
}

export const SECTION_STYLES: SectionStyle[] = [
  { short: 'Arrival', key: 'arrival', no: '01', route: '/', title: 'The Arrival', deva: 'आगमन', motif: 'Lamp', theme: 'paper', lede: 'Step over the threshold into the angan.' },
  { short: 'Origins', key: 'origins', no: '02', route: '/origins', title: 'Origins', deva: 'उद्गम', motif: 'Conch', theme: 'night', lede: 'From the Vedic kingdom of Videha to the scholars, kings and poets who shaped Mithila.' },
  { short: 'Land', key: 'land', no: '03', route: '/land', title: 'The Land', deva: 'धरती', motif: 'Turtle', theme: 'paper', lede: 'A floodplain of Himalayan rivers, ponds and paddy, divided by a border but not by culture.' },
  { short: 'Language', key: 'language', no: '04', route: '/language', title: 'Language', deva: 'भाषा', motif: 'Parrot', theme: 'deep', lede: 'Maithili and Angika, the Tirhuta script, and the words people use every day.' },
  { short: 'Rituals', key: 'rituals', no: '05', route: '/rituals', title: 'Life & Rituals', deva: 'जीवन आ संस्कार', motif: 'Lotus', theme: 'paper', lede: 'The rites that mark a life in Mithila, from the sixth day after birth to the remembrance of ancestors.' },
  { short: 'Festivals', key: 'festivals', no: '06', route: '/festivals', title: 'Festivals', deva: 'पाबनि-तिहार', motif: 'SunFace', theme: 'dusk', lede: 'Chhath at the river, Sama-Chakeva in the fields, moon-worship at Chaurchan: the year in Mithila.' },
  { short: 'Art', key: 'art', no: '07', route: '/art', title: 'Art & Architecture', deva: 'कला आ स्थापत्य', motif: 'Peacock', theme: 'paper', lede: 'Painting born on the walls of wedding chambers, crafts of grass and clay, and the buildings of kings and gods.' },
  { short: 'Music', key: 'music', no: '08', route: '/music', title: 'Music & Oral Traditions', deva: 'संगीत आ मौखिक परम्परा', motif: 'Fish', theme: 'night', lede: 'From Vidyapati’s songs to Sharda Sinha’s Chhath geet: the voices that carry Mithila.' },
  { short: 'Everyday', key: 'everyday', no: '09', route: '/everyday', title: 'Everyday Mithila', deva: 'नित्यक मिथिला', motif: 'Soop', theme: 'deep', lede: 'Paan, machh, makhan. Food, dress, tools and the rhythm of the seasons.' },
  { short: 'Today', key: 'today', no: '10', route: '/today', title: 'Mithila Today', deva: 'आजुक मिथिला', motif: 'TreeOfLife', theme: 'paper', lede: 'Artists, singers, scholars and institutions carrying Mithila into the present.' },
];

export const styleOf = (key: string) => SECTION_STYLES.find((s) => s.key === key) ?? SECTION_STYLES[0];
export const entryHref = (e: { section: string; slug: string }) => (e.section === 'arrival' ? '/' : e.slug === 'chhath-puja' ? '/festivals/chhath-puja' : `${styleOf(e.section).route}/${e.slug}`);
