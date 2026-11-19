import { lazy, Suspense } from 'react';
import { Layout } from '@/components/layout/Layout';
import { SkipToContent } from '@/components/ui/SkipToContent';
import { LoadingFallback } from '@/components/ui/LoadingFallback';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { isHomePath } from '@/lib/route';

const Home = lazy(() => import('./pages/Home'));
const NotFound = lazy(() => import('./pages/NotFound'));

const App = () => {
  const Page = isHomePath(window.location.pathname) ? Home : NotFound;
  return (
    <ErrorBoundary>
      <SkipToContent />
      <Layout>
        <Suspense fallback={<LoadingFallback />}>
          <Page />
        </Suspense>
      </Layout>
    </ErrorBoundary>
  );
};

export default App;
