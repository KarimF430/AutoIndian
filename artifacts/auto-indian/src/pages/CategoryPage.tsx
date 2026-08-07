import React from 'react';
import { useParams } from 'wouter';
import { NavBar } from '@/components/layout/NavBar';
import { Footer } from '@/components/layout/Footer';
import { ArticleCard } from '@/components/ui/ArticleCard';
import { getArticles } from '@/data/articles';
import { Seo } from '@/components/seo/Seo';

export function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  
  // Normalize slug to match category names (e.g. "suv-trucks" -> "SUV & Trucks")
  let categoryName = slug ? slug.charAt(0).toUpperCase() + slug.slice(1).replace('-', ' ') : '';
  if (slug === 'suv-trucks') categoryName = 'SUV & Trucks';
  
  const allArticles = getArticles();
  
  // If slug is "cars", aggregate multiple categories
  let articles = [];
  if (slug === 'cars') {
    categoryName = 'Cars';
    articles = allArticles.filter(a => ['Electric', 'Supercars', 'SUV & Trucks', 'Reviews', 'Classic'].includes(a.category));
  } else {
    articles = allArticles.filter(a => a.category.toLowerCase() === categoryName.toLowerCase());
  }

  // Get a random cover image for the category hero
  const heroImage = articles.length > 0 
    ? articles[0].coverImage 
    : 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1920&q=80';

  return (
    <div className="min-h-[100dvh] flex flex-col bg-brand-bg">
      <Seo
        title={categoryName}
        description={`Latest ${categoryName} news, reviews, and expert analysis on Auto Indian.`}
      />
      <NavBar />
      
      <main className="flex-1">
        {/* Category Hero */}
        <section className="relative w-full h-[40vh] min-h-[300px] flex items-center justify-center">
          <div className="absolute inset-0 z-0">
            <img 
              src={heroImage} 
              alt={categoryName} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/60" />
          </div>
          
          <div className="relative z-10 text-center px-4 pt-16">
            <h1 className="font-display text-6xl md:text-8xl text-white tracking-wide uppercase">
              {categoryName}
            </h1>
            <p className="font-mono text-sm text-gray-300 tracking-widest uppercase mt-4">
              {articles.length} Stories
            </p>
          </div>
        </section>

        <section className="py-12 md:py-20">
          <div className="container-site">
            {articles.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
                {articles.map((article) => (
                  <ArticleCard key={article._id} article={article} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-2xl border border-brand-border">
                <h3 className="font-display text-3xl text-brand-black mb-4">No stories yet</h3>
                <p className="font-body text-brand-gray">Check back later for new content in this category.</p>
              </div>
            )}
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
