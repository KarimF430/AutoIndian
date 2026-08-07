import React from 'react';
import { useParams, Link } from 'wouter';
import { NavBar } from '@/components/layout/NavBar';
import { Footer } from '@/components/layout/Footer';
import { ArticleCard } from '@/components/ui/ArticleCard';
import { getBrandBySlug } from '@/data/brands';
import { getArticles } from '@/data/articles';
import { ChevronRight } from 'lucide-react';
import NotFound from './not-found';
import { Seo } from '@/components/seo/Seo';

export function ModelStoriesPage() {
  const { brandSlug, modelSlug } = useParams<{ brandSlug: string; modelSlug: string }>();
  const brand = getBrandBySlug(brandSlug || '');
  const model = brand?.models.find(m => m.slug === modelSlug);

  if (!brand || !model) return <NotFound />;

  // Find articles matching brand or model
  const allArticles = getArticles();
  let relatedArticles = allArticles.filter(a => {
    const terms = [brand.name.toLowerCase(), model.name.toLowerCase(), ...a.tags.map(t => t.toLowerCase())];
    const matchStr = `${a.title.toLowerCase()} ${a.excerpt.toLowerCase()}`;
    return terms.some(t => matchStr.includes(t));
  });

  // If no exact matches, just show recent articles from the matching category (car or bike)
  const isFallback = relatedArticles.length === 0;
  if (isFallback) {
    const categoryFilter = model.type === 'bike' ? 'Bikes' : 'Cars'; // We don't have a 'Cars' category exactly, but we can exclude Bikes
    relatedArticles = allArticles
      .filter(a => model.type === 'bike' ? a.category === 'Bikes' : a.category !== 'Bikes')
      .slice(0, 4);
  }

  return (
    <div className="min-h-[100dvh] flex flex-col bg-brand-bg">
      <Seo
        title={`${brand.name} ${model.name} — News, Reviews & Specs`}
        description={`Latest news, reviews, and detailed specifications for the ${brand.name} ${model.name}. Price: ${model.priceRange || 'TBA'}.`}
      />
      <NavBar />
      
      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="bg-white border-b border-brand-border py-4">
          <div className="container-site">
            <div className="flex items-center gap-2 font-mono text-[10px] md:text-xs font-bold uppercase tracking-wider text-brand-gray">
              <Link href="/brands" className="hover:text-brand-red transition-colors">Brands</Link>
              <ChevronRight className="w-3 h-3" />
              <Link href={`/brands/${brand.slug}`} className="hover:text-brand-red transition-colors">{brand.name}</Link>
              <ChevronRight className="w-3 h-3" />
              <span className="text-brand-black">{model.name}</span>
            </div>
          </div>
        </div>

        {/* Model Hero */}
        <section className="relative w-full h-[50vh] min-h-[400px] flex items-end pb-12">
          <div className="absolute inset-0 z-0">
            <img 
              src={model.image} 
              alt={model.name} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
          </div>
          <div className="container-site relative z-10 w-full">
            <div className="flex items-center gap-4 mb-4">
              <img src={brand.logo} alt={brand.name} className="h-8 md:h-12 object-contain bg-white p-2 rounded brightness-0" />
            </div>
            <h1 className="font-display text-5xl md:text-7xl text-white mb-2">{brand.name} {model.name}</h1>
            {model.priceRange && (
              <p className="font-mono text-sm md:text-base text-gray-300 font-bold tracking-widest">
                Expected Price: {model.priceRange}
              </p>
            )}
          </div>
        </section>

        {/* Stories */}
        <section className="py-12 md:py-20">
          <div className="container-site">
            <div className="mb-10">
              <h2 className="font-display text-3xl md:text-4xl text-brand-black">
                {isFallback ? 'Related Coverage' : `Latest on ${model.name}`}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {relatedArticles.map(article => (
                <ArticleCard key={article._id} article={article} />
              ))}
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
