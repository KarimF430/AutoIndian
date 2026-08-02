import React, { useRef } from 'react';
import { ArticleCard } from '@/components/ui/ArticleCard';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { getArticles } from '@/data/articles';

export function EditorPickSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  
  // Get 6 featured or top viewed articles
  const articles = getArticles()
    .filter(a => a.featured || a.viewCount > 15000)
    .slice(0, 6);

  if (articles.length === 0) return null;

  return (
    <section className="py-12 md:py-16 bg-brand-bg">
      <div className="container-site">
        <SectionHeader title="EDITOR'S PICK" link="/trending" />
        
        {/* Horizontal scroll container */}
        <div 
          ref={scrollRef}
          className="flex overflow-x-auto gap-4 md:gap-6 pb-8 snap-x snap-mandatory scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0"
          style={{ scrollPaddingLeft: '1rem' }}
        >
          {articles.map((article) => (
            <div key={article._id} className="min-w-[220px] md:min-w-[240px] max-w-[220px] md:max-w-[240px] flex-shrink-0 snap-start">
              <ArticleCard article={article} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
