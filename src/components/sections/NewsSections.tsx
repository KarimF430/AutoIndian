import React, { useRef } from 'react';
import { Link } from 'wouter';
import { Article } from '@/data/articles';
import { getArticles } from '@/data/articles';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ChevronLeft, ChevronRight, Clock } from 'lucide-react';

interface NewsSectionProps {
  title: string;
  link: string;
  articles: Article[];
}

export function NewsSection({ title, link, articles }: NewsSectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  if (articles.length === 0) return null;

  const heroArticle = articles[0];
  const listArticles = articles.slice(1, 5);
  const carouselArticles = articles.slice(5, 11);

  const scroll = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir === 'left' ? -340 : 340, behavior: 'smooth' });
  };

  return (
    <section className="py-5 md:py-8">
      <div className="container-site">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-4">
          <SectionHeader title={title} link={link} />
          {carouselArticles.length > 0 && (
            <div className="hidden md:flex items-center gap-2">
              <button onClick={() => scroll('left')} className="w-8 h-8 rounded-full border border-brand-border flex items-center justify-center text-brand-gray hover:text-brand-red hover:border-brand-red transition-colors duration-200">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button onClick={() => scroll('right')} className="w-8 h-8 rounded-full border border-brand-border flex items-center justify-center text-brand-gray hover:text-brand-red hover:border-brand-red transition-colors duration-200">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Hero + List Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 mb-5">
          {/* Hero Card */}
          <div className="lg:col-span-7">
            <Link href={`/articles/${heroArticle.slug}`} className="block group">
              <div className="relative w-full aspect-[16/10] rounded-lg overflow-hidden mb-3">
                <img
                  src={heroArticle.coverImage}
                  alt={heroArticle.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div>
                <span className="inline-flex items-center font-mono text-[10px] font-bold uppercase tracking-[0.12em] px-2.5 py-[3px] rounded bg-brand-red text-white mb-3">
                  {heroArticle.category}
                </span>
                <h3 className="font-display text-xl md:text-2xl lg:text-3xl text-brand-black group-hover:text-brand-red transition-colors duration-200 leading-[0.95] mb-1.5">
                  {heroArticle.title}
                </h3>
                <p className="font-body text-xs text-brand-gray line-clamp-2 mb-2">
                  {heroArticle.excerpt}
                </p>
                <div className="flex items-center gap-2 text-brand-gray">
                  <Clock className="w-3 h-3" />
                  <span className="font-mono text-[10px] uppercase tracking-wider">{heroArticle.readTime} min read</span>
                </div>
              </div>
            </Link>
          </div>

          {/* List Rows */}
          <div className="lg:col-span-5 flex flex-col">
            {listArticles.map((article, i) => (
              <Link
                key={article._id}
                href={`/articles/${article.slug}`}
                className={`group flex gap-3 py-3 ${i < listArticles.length - 1 ? 'border-b border-brand-border' : ''}`}
              >
                <div className="flex-shrink-0 w-[80px] h-[58px] rounded-lg overflow-hidden">
                  <img
                    src={article.coverImage}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-col justify-center min-w-0 flex-1">
                  <span className="font-mono text-[9px] font-bold uppercase tracking-[0.1em] text-brand-red mb-1">{article.category}</span>
                  <h4 className="font-body font-bold text-sm text-brand-black line-clamp-2 leading-snug group-hover:text-brand-red transition-colors duration-200">
                    {article.title}
                  </h4>
                  <span className="font-mono text-[9px] text-brand-gray mt-1.5 uppercase tracking-wider">{article.readTime} min read</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Horizontal Carousel — more stories */}
        {carouselArticles.length > 0 && (
          <div
            ref={scrollRef}
            className="flex overflow-x-auto gap-4 pb-3 snap-x snap-mandatory scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0"
            style={{ scrollPaddingLeft: '0.5rem' }}
          >
            {carouselArticles.map((article) => (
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
                <span className="font-mono text-[9px] text-brand-gray mt-1.5 uppercase tracking-wider block">{article.readTime} min read</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function LatestNewsSection() {
  const articles = getArticles()
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, 11);
  return <NewsSection title="LATEST NEWS" link="/trending" articles={articles} />;
}

export function CarNewsSection() {
  const articles = getArticles()
    .filter(a => ['Electric', 'Supercars', 'SUV & Trucks', 'Reviews', 'Classic'].includes(a.category))
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, 11);
  return <NewsSection title="CAR NEWS" link="/category/cars" articles={articles} />;
}

export function BikeNewsSection() {
  const articles = getArticles()
    .filter(a => a.category === 'Bikes')
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, 11);
  return <NewsSection title="BIKE NEWS" link="/category/bikes" articles={articles} />;
}
