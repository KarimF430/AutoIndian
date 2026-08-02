import React from 'react';
import { ArticleHeroCard } from '@/components/ui/ArticleHeroCard';
import { ArticleListRow } from '@/components/ui/ArticleListRow';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Article } from '@/data/articles';

interface NewsSectionProps {
  title: string;
  link: string;
  articles: Article[];
}

export function NewsSection({ title, link, articles }: NewsSectionProps) {
  if (articles.length === 0) return null;
  
  const heroArticle = articles[0];
  const listArticles = articles.slice(1, 5);

  return (
    <section className="py-12 md:py-16">
      <div className="container-site">
        <SectionHeader title={title} link={link} />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
          {/* Main Hero Article */}
          <div className="lg:col-span-8">
            <ArticleHeroCard article={heroArticle} />
          </div>
          
          {/* Sidebar List Articles */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            {listArticles.length > 0 ? (
              <div className="flex flex-col h-full">
                {listArticles.map((article) => (
                  <ArticleListRow key={article._id} article={article} />
                ))}
              </div>
            ) : (
              <div className="h-full flex items-center justify-center p-8 bg-brand-bg rounded-xl border border-brand-border">
                <p className="font-body text-brand-gray text-sm text-center">More stories coming soon.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// Wrapper sections for specific data
import { getArticles } from '@/data/articles';

export function LatestNewsSection() {
  const articles = getArticles().sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()).slice(0, 5);
  return <NewsSection title="LATEST NEWS" link="/trending" articles={articles} />;
}

export function CarNewsSection() {
  const articles = getArticles()
    .filter(a => ['Electric', 'Supercars', 'SUV & Trucks', 'Reviews', 'Classic'].includes(a.category))
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, 5);
  return <NewsSection title="CAR NEWS" link="/category/cars" articles={articles} />;
}

export function BikeNewsSection() {
  const articles = getArticles()
    .filter(a => a.category === 'Bikes')
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, 5);
  return <NewsSection title="BIKE NEWS" link="/category/bikes" articles={articles} />;
}
