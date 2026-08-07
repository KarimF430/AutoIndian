import React from 'react';
import { Link } from 'wouter';
import { NavBar } from '@/components/layout/NavBar';
import { Footer } from '@/components/layout/Footer';
import { LatestNewsSection, CarNewsSection, BikeNewsSection } from '@/components/sections/NewsSections';
import { EditorPickSection } from '@/components/sections/EditorPickSection';
import { ExploreByBrandsSection } from '@/components/sections/ExploreByBrandsSection';
import { getArticles } from '@/data/articles';
import { CategoryTag } from '@/components/ui/CategoryTag';
import { Seo } from '@/components/seo/Seo';

export function HomePage() {
  const featuredArticle = getArticles().find(a => a.featured) || getArticles()[0];

  return (
    <div className="min-h-[100dvh] flex flex-col bg-white">
      <Seo
        title="Cars, Bikes & Automotive News"
        description="India's premier automotive magazine. Expert car and bike reviews, latest news, EV coverage, and motorsport analysis — all with Indian pricing in INR."
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "name": "Auto Indian",
          "description": "India's premier automotive magazine covering cars, bikes, EVs, and motorsport.",
          "mainEntity": {
            "@type": "ItemList",
            "numberOfItems": getArticles().length,
            "itemListElement": getArticles().slice(0, 10).map((a, i) => ({
              "@type": "ListItem",
              "position": i + 1,
              "url": `/articles/${a.slug}`,
              "name": a.title
            }))
          }
        }}
      />
      <NavBar />

      <main className="flex-1">
        {/* Featured Story — carwow-style hero */}
        <section className="pt-2 pb-8 md:pb-12">
          <div className="container-site">
            <Link href={`/articles/${featuredArticle?.slug}`} className="block group">
              <div className="relative w-full aspect-[16/9] md:aspect-[2.4/1] rounded-2xl overflow-hidden">
                <img
                  src={featuredArticle?.coverImage}
                  alt={featuredArticle?.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 lg:p-12">
                  <CategoryTag category={featuredArticle?.category || ''} />
                  <h1 className="font-display text-3xl md:text-5xl lg:text-6xl xl:text-7xl text-white leading-[0.88] mt-4 mb-3 max-w-4xl group-hover:text-brand-red transition-colors duration-200">
                    {featuredArticle?.title}
                  </h1>
                  <p className="font-body text-sm md:text-base text-white/60 max-w-2xl line-clamp-2">
                    {featuredArticle?.excerpt}
                  </p>
                  <div className="flex items-center gap-3 mt-4">
                    <span className="font-mono text-[10px] md:text-xs text-white/50 uppercase tracking-wider">{featuredArticle?.readTime} min read</span>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </section>

        {/* Sections */}
        <div id="latest-news"><LatestNewsSection /></div>
        <div id="car-news"><CarNewsSection /></div>
        <div id="editors-pick"><EditorPickSection /></div>
        <div id="bike-news"><BikeNewsSection /></div>
        <div id="explore-brands"><ExploreByBrandsSection /></div>
      </main>

      <Footer />
    </div>
  );
}
