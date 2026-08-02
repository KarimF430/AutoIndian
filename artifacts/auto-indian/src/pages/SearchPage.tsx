import React, { useState } from 'react';
import { NavBar } from '@/components/layout/NavBar';
import { Footer } from '@/components/layout/Footer';
import { ArticleCard } from '@/components/ui/ArticleCard';
import { getArticles } from '@/data/articles';
import { Search } from 'lucide-react';

export function SearchPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('all');
  
  const allArticles = getArticles();
  
  const categories = ['all', ...Array.from(new Set(allArticles.map(a => a.category)))];

  const results = allArticles.filter(a => {
    const matchesQuery = a.title.toLowerCase().includes(query.toLowerCase()) || 
                         a.excerpt.toLowerCase().includes(query.toLowerCase()) ||
                         a.tags.some(t => t.toLowerCase().includes(query.toLowerCase()));
    const matchesCategory = category === 'all' || a.category === category;
    return matchesQuery && matchesCategory;
  });

  return (
    <div className="min-h-[100dvh] flex flex-col">
      <NavBar />
      
      <main className="flex-1 py-12 md:py-20">
        <div className="container-site">
          <div className="max-w-3xl mx-auto mb-12">
            <h1 className="font-display text-5xl md:text-6xl text-brand-black mb-8 text-center">Search</h1>
            
            <div className="relative mb-6">
              <input 
                type="text" 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles, reviews, news..." 
                className="w-full h-16 pl-14 pr-6 rounded-xl border-2 border-brand-border focus:border-brand-red outline-none font-body text-lg transition-colors"
              />
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-brand-gray" />
            </div>
            
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`px-4 py-1.5 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider border transition-colors ${
                    category === c 
                      ? 'bg-brand-black text-white border-brand-black' 
                      : 'bg-white text-brand-gray border-brand-border hover:border-brand-gray'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          
          {query && (
            <div className="mb-8 font-body text-brand-gray text-center">
              Found {results.length} results for "{query}" {category !== 'all' && `in ${category}`}
            </div>
          )}
          
          {results.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
              {results.map((article) => (
                <ArticleCard key={article._id} article={article} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-brand-bg rounded-2xl border border-brand-border">
              <h3 className="font-display text-3xl text-brand-black mb-4">No results found</h3>
              <p className="font-body text-brand-gray">Try adjusting your search or selecting a different category.</p>
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
