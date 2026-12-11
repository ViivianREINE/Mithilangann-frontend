import type { Metadata, Viewport } from 'next';
import './globals.css';
import { getLocale } from '@/lib/locale';
import { HTML_LANG } from '@/lib/i18n';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { RevealScript } from '@/components/layout/RevealScript';

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: 'Mithilangan · मिथिलांगन: a living museum of Mithila', template: '%s · Mithilangan' },
  description: 'A digital courtyard for Mithila’s history, Maithili and Angika languages, life rituals, Chhath and other festivals, Madhubani art, music and everyday life.',
  openGraph: { siteName: 'Mithilangan', type: 'website', locale: 'en_IN' },
  icons: { icon: '/icon.svg' },
};

export const viewport: Viewport = { themeColor: '#42205D' };

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale();
  return (
    <html lang={HTML_LANG[locale]}>
      <body className="min-h-dvh antialiased">
        <SiteHeader locale={locale} />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <SiteFooter />
        <RevealScript />
      </body>
    </html>
  );
}
