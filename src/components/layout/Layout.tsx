import { ReactNode } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { Analytics } from '@/components/common/Analytics';
import { SiteBackground } from './SiteBackground';
import { WhatsappFloat } from '@/components/common/WhatsappCta';
import { PointerFx } from '@/components/common/PointerFx';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="relative min-h-screen flex flex-col text-foreground">
      <SiteBackground />
      <Analytics />
      <PointerFx />
      <Header />
      <main id="main-content" className="relative z-10 flex-1" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <WhatsappFloat />
    </div>
  );
}
