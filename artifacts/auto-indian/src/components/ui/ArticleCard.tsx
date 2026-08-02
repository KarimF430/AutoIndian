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
      <div className="card h-full flex flex-col">
        <div className="relative w-full aspect-[4/3] overflow-hidden">
          <img 
            src={article.coverImage} 
            alt={article.title} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="p-4 flex flex-col flex-1">
          <div className="mb-3">
            <CategoryTag category={article.category} />
          </div>
          <h3 className="font-display text-xl leading-tight text-brand-black group-hover:text-brand-red transition-colors mb-auto line-clamp-3">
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
