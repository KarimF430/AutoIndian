import React, { useRef } from 'react';
import { Link } from 'wouter';
import { getArticles } from '@/data/articles';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ChevronLeft, ChevronRight, Clock } from 'lucide-react';

export function EditorPickSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const articles = getArticles()
    .filter(a => a.featured || a.viewCount > 15000)
    .slice(0, 8);

  if (articles.length === 0) return null;

  const scroll = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir === 'left' ? -340 : 340, behavior: 'smooth' });
  };

  return (
    <section className="py-5 md:py-8 bg-brand-bg">
      <div className="container-site">
        <div className="flex items-center justify-between mb-4">
          <SectionHeader title="EDITOR'S PICK" link="/trending" />
          <div className="hidden md:flex items-center gap-2">
            <button onClick={() => scroll('left')} className="w-8 h-8 rounded-full border border-brand-border bg-white flex items-center justify-center text-brand-gray hover:text-brand-red hover:border-brand-red transition-colors duration-200">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button onClick={() => scroll('right')} className="w-8 h-8 rounded-full border border-brand-border bg-white flex items-center justify-center text-brand-gray hover:text-brand-red hover:border-brand-red transition-colors duration-200">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
            className="flex overflow-x-auto gap-4 pb-3 snap-x snap-mandatory scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0"
          style={{ scrollPaddingLeft: '0.5rem' }}
        >
          {articles.map((article) => (
            <Link
              key={article._id}
              href={`/articles/${article.slug}`}
              className="min-w-[220px] md:min-w-[260px] max-w-[220px] md:max-w-[260px] flex-shrink-0 snap-start group"
            >
              <div className="relative w-full aspect-[16/10] rounded-lg overflow-hidden mb-2">
                <img
                  src={article.coverImage}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                />
              </div>
              <span className="font-mono text-[9px] font-bold uppercase tracking-[0.1em] text-brand-red mb-1 block">{article.category}</span>
              <h4 className="font-body font-bold text-sm text-brand-black line-clamp-2 group-hover:text-brand-red transition-colors duration-200">
                {article.title}
              </h4>
              <div className="flex items-center gap-1.5 mt-2 text-brand-gray">
                <Clock className="w-3 h-3" />
                <span className="font-mono text-[9px] uppercase tracking-wider">{article.readTime} min read</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
