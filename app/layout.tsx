import { PersonJsonLd } from '@components/seo/PersonJsonLd';
import { GA_ID } from '@config/Google';
import { AUTHOR_NAME, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from '@config/Site';
import { getBaseUrl } from '@helpers/url';
import WithNavigationFooter from '@layouts/WithNavigationFooter';
import { GoogleAnalytics } from '@next/third-parties/google';
import Provider from '@providers';
import '@styles/main.css';
import { Analytics } from '@vercel/analytics/react';
import clsx from 'clsx';
import type { Metadata } from 'next';
import { JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  metadataBase: new URL(getBaseUrl()),
  // Cada página define su título; la plantilla le añade el nombre completo
  title: { default: SITE_TITLE, template: `%s · ${AUTHOR_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: AUTHOR_NAME, url: SITE_URL }],
  creator: AUTHOR_NAME,
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    locale: 'es_PE',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: `${getBaseUrl()}/images/og-image.png`,
        width: 1200,
        height: 630,
        alt: SITE_TITLE,
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    creator: '@luislhdev',
    images: [`${getBaseUrl()}/images/og-image.png`],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // data-scroll-behavior: Next 16 desactiva el scroll suave de base.css solo al cambiar de página
    <html lang="es" suppressHydrationWarning data-scroll-behavior="smooth">
      <body>
        <Provider>
          <div id="__root" className={clsx(jetbrainsMono.variable, plusJakartaSans.variable)}>
            <WithNavigationFooter>{children}</WithNavigationFooter>
          </div>
        </Provider>
        <PersonJsonLd />
        <GoogleAnalytics gaId={GA_ID} />
        <Analytics />
      </body>
    </html>
  );
}
