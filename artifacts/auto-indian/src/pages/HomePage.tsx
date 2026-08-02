import React from 'react';
import { NavBar } from '@/components/layout/NavBar';
import { Footer } from '@/components/layout/Footer';
import { LatestNewsSection, CarNewsSection, BikeNewsSection } from '@/components/sections/NewsSections';
import { EditorPickSection } from '@/components/sections/EditorPickSection';
import { ExploreByBrandsSection } from '@/components/sections/ExploreByBrandsSection';
import { getArticles } from '@/data/articles';
import { Link } from 'wouter';

export function HomePage() {
  const featuredArticle = getArticles().find(a => a.featured) || getArticles()[0];

  return (
    <div className="min-h-[100dvh] flex flex-col">
      <NavBar />
      
      <main className="flex-1">
        {/* Dark Hero Section for Home */}
        <section className="relative w-full h-[70vh] md:h-[80vh] min-h-[500px] flex items-end pb-16 md:pb-24 pt-[110px]">
          {/* Background Image & Gradient */}
          <div className="absolute inset-0 z-0">
            <img 
              src={featuredArticle?.coverImage} 
              alt="Hero Cover" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/20" />
          </div>
          
          <div className="container-site relative z-10 w-full">
            <div className="max-w-4xl">
              <div className="mb-4">
                <span className="inline-flex items-center font-mono text-xs md:text-sm font-bold uppercase tracking-[0.15em] px-3 py-1 rounded bg-brand-red text-white">
                  {featuredArticle?.category}
                </span>
              </div>
              <Link href={`/articles/${featuredArticle?.slug}`}>
                <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-white leading-[0.9] mb-6 hover:text-brand-red transition-colors cursor-pointer line-clamp-3">
                  {featuredArticle?.title}
                </h1>
              </Link>
              <p className="font-body text-lg md:text-xl text-gray-300 max-w-2xl mb-8 line-clamp-2">
                {featuredArticle?.excerpt}
              </p>
              <div className="flex items-center gap-6">
                <Link href={`/articles/${featuredArticle?.slug}`} className="btn-red text-sm py-3 px-8">
                  Read Article
                </Link>
                <p className="font-mono text-xs text-gray-400 tracking-wider uppercase font-bold">
                  {featuredArticle?.readTime} MIN READ
                </p>
              </div>
            </div>
          </div>
        </section>

        <LatestNewsSection />
        <CarNewsSection />
        <EditorPickSection />
        <BikeNewsSection />
        <ExploreByBrandsSection />
        
      </main>
      
      <Footer />
    </div>
  );
}
