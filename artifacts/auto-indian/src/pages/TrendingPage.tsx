import React, { useState } from 'react';
import { NavBar } from '@/components/layout/NavBar';
import { Footer } from '@/components/layout/Footer';
import { ArticleCard } from '@/components/ui/ArticleCard';
import { getArticles } from '@/data/articles';
import { Seo } from '@/components/seo/Seo';

export function TrendingPage() {
  const [filter, setFilter] = useState<'today' | 'week' | 'month'>('week');
  
  // Mock filter logic based on viewCount
  const getFilteredArticles = () => {
    const all = getArticles().sort((a, b) => b.viewCount - a.viewCount);
    if (filter === 'today') return all.slice(0, 6);
    if (filter === 'week') return all.slice(0, 12);
    return all.slice(0, 24);
  };

  const articles = getFilteredArticles();

  return (
    <div className="min-h-[100dvh] flex flex-col bg-brand-bg">
      <Seo title="Trending" description="Trending automotive stories, most-read articles, and popular reviews on Auto Indian." />
      <NavBar />
      
      <main className="flex-1 py-12 md:py-20">
        <div className="container-site">
          <div className="mb-12 text-center">
            <h1 className="font-display text-5xl md:text-6xl text-brand-black mb-6">Trending Stories</h1>
            
            {/* Filter Tabs */}
            <div className="inline-flex bg-white rounded-lg p-1 border border-brand-border">
              {(['today', 'week', 'month'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setFilter(t)}
                  className={`px-6 py-2 rounded-md font-mono text-xs font-bold uppercase tracking-wider transition-colors ${
                    filter === t 
                      ? 'bg-brand-red text-white' 
                      : 'text-brand-gray hover:text-brand-black'
                  }`}
                >
                  {t === 'today' ? 'Today' : t === 'week' ? 'This Week' : 'This Month'}
                </button>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {articles.map((article, index) => (
              <div key={article._id} className="relative">
                {/* Ranking number for trending */}
                <div className="absolute -top-3 -left-3 w-10 h-10 bg-brand-black text-white font-display text-2xl flex items-center justify-center rounded-full z-10 border-4 border-brand-bg">
                  {index + 1}
                </div>
                <ArticleCard article={article} />
              </div>
            ))}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
