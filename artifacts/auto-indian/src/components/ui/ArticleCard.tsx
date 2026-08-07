import React from 'react';
import { Link } from 'wouter';
import { Article } from '@/data/articles';
import { CategoryTag } from './CategoryTag';

interface ArticleCardProps {
  article: Article;
  className?: string;
}

export function ArticleCard({ article, className = '' }: ArticleCardProps) {
  return (
    <Link href={`/articles/${article.slug}`} className={`block group h-full ${className}`}>
      <div className="h-full flex flex-col border border-brand-border rounded-xl overflow-hidden bg-white transition-all duration-200 hover:border-brand-red hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)]">
        <div className="relative w-full aspect-[16/10] overflow-hidden">
          <img
            src={article.coverImage}
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
          />
        </div>
        <div className="p-4 md:p-5 flex flex-col flex-1">
          <div className="mb-3">
            <CategoryTag category={article.category} />
          </div>
          <h3 className="font-display text-lg md:text-xl leading-tight text-brand-black group-hover:text-brand-red transition-colors duration-200 mb-auto line-clamp-2">
            {article.title}
          </h3>
          <p className="font-mono text-[10px] text-brand-gray tracking-wider uppercase font-bold mt-4">
            {article.readTime} MIN READ
          </p>
        </div>
      </div>
    </Link>
  );
}
