import 'server-only';
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { api, ApiUnavailable } from './api';
import { getLocale } from './locale';
import { pick } from './i18n';
import { entryHref, styleOf } from './sections';
import { EntryView } from '@/components/entry/EntryView';
import { ArchiveUnavailable } from '@/components/section/SectionParts';

type Params = Promise<{ slug: string }>;

/** Shared detail page for every room: /<room>/<slug>. Entries opened under the wrong room redirect to their real room. */
export function makeEntryPage(section: string) {
  async function Page({ params }: { params: Params }) {
    const { slug } = await params;
    const locale = await getLocale();
    let entry;
    try { entry = await api.entry(slug); } catch (e) {
      if (e instanceof ApiUnavailable && e.status === 404) notFound();
      return <ArchiveUnavailable locale={locale} />;
    }
    if (entry.section !== section) permanentRedirect(entryHref(entry));
    return <EntryView e={entry} locale={locale} />;
  }
  async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
    const { slug } = await params;
    try {
      const e = await api.entry(slug);
      const tr = pick(e.translations, 'en');
      const img = e.media.find((m) => m.kind === 'image');
      return { title: tr.title, description: tr.summary ?? undefined, openGraph: { title: tr.title, description: tr.summary ?? undefined, images: img ? [img.url] : undefined } };
    } catch { return { title: styleOf(section).title }; }
  }
  return { Page, generateMetadata };
}
