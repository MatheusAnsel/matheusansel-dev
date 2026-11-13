import { ReactNode } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { Analytics } from '@/components/common/Analytics';
import { SiteBackground } from './SiteBackground';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { SmoothScroll } from '@/components/ui/SmoothScroll';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="relative min-h-screen flex flex-col text-foreground">
      <SiteBackground />
      <Analytics />
      <CustomCursor />
      <SmoothScroll />
      <Header />
      <main id="main-content" className="relative z-10 flex-1" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
