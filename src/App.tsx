import { lazy, Suspense } from 'react';
import { Layout } from '@/components/layout/Layout';
import { SkipToContent } from '@/components/ui/SkipToContent';
import { LoadingFallback } from '@/components/ui/LoadingFallback';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { PageContext } from '@/hooks/usePage';
import { pageFor } from '@/lib/route';

const pages = {
  home: lazy(() => import('./pages/Home')),
  projects: lazy(() => import('./pages/Projects')),
  services: lazy(() => import('./pages/Services')),
  notFound: lazy(() => import('./pages/NotFound')),
};

const App = () => {
  const page = pageFor(window.location.pathname);
  const Page = pages[page];
  return (
    <PageContext.Provider value={page}>
      <ErrorBoundary>
        <SkipToContent />
        <Layout>
          <Suspense fallback={<LoadingFallback />}>
            <Page />
          </Suspense>
        </Layout>
      </ErrorBoundary>
    </PageContext.Provider>
  );
};

export default App;
