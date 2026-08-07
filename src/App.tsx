import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, Router as WouterRouter, useLocation } from 'wouter';
import { HomePage } from '@/pages/HomePage';
import { TrendingPage } from '@/pages/TrendingPage';
import { SearchPage } from '@/pages/SearchPage';
import { CategoryPage } from '@/pages/CategoryPage';
import { BrandsPage } from '@/pages/BrandsPage';
import { BrandDetailPage } from '@/pages/BrandDetailPage';
import { ModelStoriesPage } from '@/pages/ModelStoriesPage';
import { ArticlePage } from '@/pages/ArticlePage';
import { AboutPage } from '@/pages/AboutPage';
import { StaticPage } from '@/pages/StaticPage';
import { useEffect } from 'react';

const queryClient = new QueryClient();

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  return null;
}

function Router() {
  return (
    <>
      <ScrollToTop />
      <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/trending" component={TrendingPage} />
      <Route path="/search" component={SearchPage} />
      <Route path="/category/:slug" component={CategoryPage} />
      <Route path="/brands" component={BrandsPage} />
      <Route path="/brands/:slug" component={BrandDetailPage} />
      <Route path="/brands/:brandSlug/:modelSlug" component={ModelStoriesPage} />
      <Route path="/articles/:slug" component={ArticlePage} />
      <Route path="/about" component={AboutPage} />
      <Route path="/privacy" component={StaticPage} />
      <Route path="/terms" component={StaticPage} />
      <Route path="/cookies" component={StaticPage} />
      <Route component={NotFound} />
      </Switch>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
