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
      <div className="bg-transparent">
        <div className="relative w-full aspect-[16/9] rounded-lg overflow-hidden mb-3">
          <img
            src={article.coverImage}
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
          />
        </div>
        <div className="space-y-2">
          <CategoryTag category={article.category} />
          <h3 className="font-display text-xl md:text-3xl leading-none text-brand-black group-hover:text-brand-red transition-colors duration-200 line-clamp-2">
            {article.title}
          </h3>
          <p className="font-mono text-[9px] md:text-[10px] text-brand-gray tracking-wider uppercase font-bold mt-1.5">
            {article.readTime} MIN READ
          </p>
        </div>
      </div>
    </Link>
  );
}
