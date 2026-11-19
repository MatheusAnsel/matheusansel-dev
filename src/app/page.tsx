import type { Metadata } from 'next';
import Home from '@/views/Home';
import { SITE_URL } from '@/content/site';

// Canonical so na Home: a pagina 404 nao pode apontar para "/".
// O retrato do topo (fetchPriority="high" no Hero) ja ganha <link rel="preload"> do React no <head>.
export const metadata: Metadata = { alternates: { canonical: `${SITE_URL}/` } };

export default function Page() {
  return <Home />;
}
