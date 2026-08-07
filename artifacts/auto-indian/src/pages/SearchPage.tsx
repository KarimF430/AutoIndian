import React, { useState, useEffect, useRef, useCallback } from 'react';
import { NavBar } from '@/components/layout/NavBar';
import { Footer } from '@/components/layout/Footer';
import { ArticleCard } from '@/components/ui/ArticleCard';
import { getArticles } from '@/data/articles';
import { Search, X, TrendingUp, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'wouter';
import { Seo } from '@/components/seo/Seo';

export function SearchPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('all');
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const allArticles = getArticles();
  const categories = ['all', ...Array.from(new Set(allArticles.map(a => a.category))).sort()];

  // Auto-focus on mount
  useEffect(() => {
    const timer = setTimeout(() => inputRef.current?.focus(), 100);
    return () => clearTimeout(timer);
  }, []);

  // Keyboard shortcut: Cmd+K / Ctrl+K to focus search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.select();
      }
      if (e.key === 'Escape') {
        inputRef.current?.blur();
        setIsFocused(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const clearSearch = useCallback(() => {
    setQuery('');
    setCategory('all');
    inputRef.current?.focus();
  }, []);

  const results = allArticles.filter(a => {
    const q = query.toLowerCase().trim();
    if (!q) return false;
    const matchesQuery =
      a.title.toLowerCase().includes(q) ||
      a.excerpt.toLowerCase().includes(q) ||
      a.tags.some(t => t.toLowerCase().includes(q)) ||
      a.category.toLowerCase().includes(q);
    const matchesCategory = category === 'all' || a.category === category;
    return matchesQuery && matchesCategory;
  });

  const trendingArticles = allArticles
    .sort((a, b) => b.viewCount - a.viewCount)
    .slice(0, 6);

  const recentArticles = allArticles
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, 6);

  const hasQuery = query.trim().length > 0;

  return (
    <div className="min-h-[100dvh] flex flex-col bg-white">
      <Seo
        title="Search"
        description="Search articles, reviews, and news from Auto Indian — India's premier automotive magazine."
      />
      <NavBar />

      <main className="flex-1">
        {/* Search Header */}
        <section className="bg-brand-bg border-b border-brand-border">
          <div className="container-site py-12 md:py-16">
            <div className="max-w-3xl mx-auto">
              <h1 className="font-display text-5xl md:text-7xl text-brand-black mb-2 text-center tracking-wide">
                Search
              </h1>
              <p className="font-body text-brand-gray text-center mb-8">
                Find articles, reviews, and news from Auto Indian
              </p>

              {/* Search Input */}
              <div className="relative mb-6">
                <div className={`flex items-center h-14 md:h-16 rounded-xl border-2 bg-white transition-all duration-200 ${isFocused ? 'border-brand-red shadow-[0_0_0_3px_rgba(200,16,46,0.1)]' : 'border-brand-border hover:border-brand-gray'}`}>
                  <Search className="w-5 h-5 text-brand-gray ml-5 flex-shrink-0" />
                  <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    placeholder="Search articles, reviews, news..."
                    className="flex-1 h-full px-4 font-body text-base md:text-lg text-brand-black bg-transparent outline-none placeholder:text-brand-gray/60"
                  />
                  <button
                    onClick={clearSearch}
                    className="flex-shrink-0 mr-3 w-8 h-8 rounded-full bg-brand-bg flex items-center justify-center text-brand-gray hover:text-brand-red hover:bg-brand-red/10 transition-colors duration-200"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <div className="hidden md:flex items-center gap-1 mr-4 flex-shrink-0">
                    <kbd className="px-2 py-0.5 rounded border border-brand-border bg-brand-bg font-mono text-[10px] text-brand-gray">⌘</kbd>
                    <kbd className="px-2 py-0.5 rounded border border-brand-border bg-brand-bg font-mono text-[10px] text-brand-gray">K</kbd>
                  </div>
                </div>
              </div>

              {/* Category Chips */}
              <div className="flex flex-wrap gap-2 justify-center">
                {categories.map((c) => (
                  <button
                    key={c}
                    onClick={() => setCategory(c)}
                    className={`px-4 py-1.5 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider border transition-all duration-200 ${
                      category === c
                        ? 'bg-brand-black text-white border-brand-black'
                        : 'bg-white text-brand-gray border-brand-border hover:border-brand-gray hover:text-brand-black'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Results or Default Content */}
        <section className="py-10 md:py-14">
          <div className="container-site">
            {hasQuery ? (
              <>
                {/* Results count */}
                <div className="mb-8 flex items-center justify-between">
                  <p className="font-body text-sm text-brand-gray">
                    {results.length === 0 ? (
                      'No results found'
                    ) : (
                      <>
                        Found <span className="font-bold text-brand-black">{results.length}</span> result{results.length !== 1 ? 's' : ''}
                        {category !== 'all' && (
                          <> in <span className="font-bold text-brand-black">{category}</span></>
                        )}
                        {' '}for &ldquo;{query}&rdquo;
                      </>
                    )}
                  </p>
                </div>

                {/* Results Grid */}
                {results.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
                    {results.map((article) => (
                      <ArticleCard key={article._id} article={article} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-20">
                    <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-brand-bg flex items-center justify-center">
                      <Search className="w-8 h-8 text-brand-gray/40" />
                    </div>
                    <h3 className="font-display text-3xl text-brand-black mb-3">No results found</h3>
                    <p className="font-body text-brand-gray mb-6 max-w-md mx-auto">
                      We couldn&apos;t find any articles matching &ldquo;{query}&rdquo;. Try different keywords or browse by category.
                    </p>
                    <button onClick={clearSearch} className="btn-outline-red text-xs">
                      Clear Search
                    </button>
                  </div>
                )}
              </>
            ) : (
              /* Default: Trending + Recent when no search */
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                {/* Trending */}
                <div>
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-brand-border">
                    <TrendingUp className="w-5 h-5 text-brand-red" />
                    <h2 className="font-display text-2xl md:text-3xl text-brand-black">Trending Now</h2>
                  </div>
                  <div className="space-y-4">
                    {trendingArticles.map((article, index) => (
                      <Link key={article._id} href={`/articles/${article.slug}`} className="group flex gap-4 p-3 rounded-xl hover:bg-brand-bg transition-colors duration-200">
                        <span className="flex-shrink-0 w-10 h-10 rounded-lg bg-brand-black text-white font-display text-xl flex items-center justify-center">
                          {index + 1}
                        </span>
                        <div className="flex-1 min-w-0">
                          <span className="font-mono text-[9px] font-bold uppercase tracking-[0.1em] text-brand-red">{article.category}</span>
                          <h3 className="font-body font-bold text-sm text-brand-black line-clamp-2 group-hover:text-brand-red transition-colors duration-200 mt-0.5">
                            {article.title}
                          </h3>
                          <span className="font-mono text-[9px] text-brand-gray mt-1 inline-block">{article.readTime} MIN READ</span>
                        </div>
                        <ArrowRight className="w-4 h-4 text-brand-gray opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex-shrink-0 mt-3" />
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Recent */}
                <div>
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-brand-border">
                    <Clock className="w-5 h-5 text-brand-red" />
                    <h2 className="font-display text-2xl md:text-3xl text-brand-black">Recently Published</h2>
                  </div>
                  <div className="space-y-4">
                    {recentArticles.map((article) => (
                      <Link key={article._id} href={`/articles/${article.slug}`} className="group flex gap-4 p-3 rounded-xl hover:bg-brand-bg transition-colors duration-200">
                        <div className="flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden">
                          <img src={article.coverImage} alt={article.title} className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className="font-mono text-[9px] font-bold uppercase tracking-[0.1em] text-brand-red">{article.category}</span>
                          <h3 className="font-body font-bold text-sm text-brand-black line-clamp-2 group-hover:text-brand-red transition-colors duration-200 mt-0.5">
                            {article.title}
                          </h3>
                          <span className="font-mono text-[9px] text-brand-gray mt-1 inline-block">{article.readTime} MIN READ</span>
                        </div>
                        <ArrowRight className="w-4 h-4 text-brand-gray opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex-shrink-0 mt-3" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
