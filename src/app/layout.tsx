import type { Metadata, Viewport } from 'next';
import type { CSSProperties, ReactNode } from 'react';
// Fontes hospedadas no proprio site (so o subconjunto latino, que cobre o portugues): sem
// requisicao ao Google Fonts, e o texto aparece com a fonte certa mais cedo.
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/inter/latin-700.css';
import '@fontsource/inter/latin-800.css';
import '@/index.css';
import { developerInfo } from '@/content/profile';
import { SITE_URL, bootScript, curtainWords, ogDescription, ogImage, personJsonLd, ptDescription } from '@/content/site';
import { siteMeta } from '@/lib/lang';
import { SiteShell } from '@/components/SiteShell';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: siteMeta.pt.title,
  description: ptDescription,
  authors: [{ name: developerInfo.fullName }],
  manifest: '/site.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.ico?v=4', sizes: '32x32' },
      { url: '/favicon.svg?v=4', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png?v=4',
  },
  openGraph: {
    title: developerInfo.name,
    description: ogDescription,
    type: 'website',
    siteName: developerInfo.name,
    url: `${SITE_URL}/`,
    locale: 'pt_BR',
    images: [{ url: ogImage, secureUrl: ogImage, type: 'image/png', width: 1200, height: 630, alt: developerInfo.name }],
  },
  twitter: { card: 'summary_large_image', title: developerInfo.name, description: ogDescription, images: [ogImage] },
};

export const viewport: Viewport = {
  themeColor: '#000000',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // suppressHydrationWarning: o script de boot e o idioma salvo mudam classes e lang do <html> antes do React.
    <html lang="pt-BR" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      </head>
      <body className="bg-background">
        <div className="intro-curtain" aria-hidden="true">
          {curtainWords.map((w, i) => (
            <span key={w} className="intro-curtain-word" style={{ '--w': i } as CSSProperties}>
              {w}
            </span>
          ))}
        </div>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
