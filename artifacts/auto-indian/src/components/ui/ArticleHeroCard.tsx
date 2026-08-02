import React from 'react';
import { Link } from 'wouter';
import { Article } from '@/data/articles';
import { CategoryTag } from './CategoryTag';

interface ArticleHeroCardProps {
  article: Article;
}

export function ArticleHeroCard({ article }: ArticleHeroCardProps) {
  return (
    <Link href={`/articles/${article.slug}`} className="block group">
      <div className="card border-none bg-transparent">
        <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden mb-4">
          <img 
            src={article.coverImage} 
            alt={article.title} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="space-y-2">
          <CategoryTag category={article.category} />
          <h3 className="font-display text-2xl md:text-4xl leading-none text-brand-black group-hover:text-brand-red transition-colors line-clamp-2">
            {article.title}
          </h3>
          <p className="font-mono text-[10px] md:text-xs text-brand-gray tracking-wider uppercase font-bold mt-2">
            {article.readTime} MIN READ
          </p>
        </div>
      </div>
    </Link>
  );
}
