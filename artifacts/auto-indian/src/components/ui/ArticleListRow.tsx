import React from 'react';
import { Link } from 'wouter';
import { Article } from '@/data/articles';
import { CategoryTag } from './CategoryTag';

interface ArticleListRowProps {
  article: Article;
}

export function ArticleListRow({ article }: ArticleListRowProps) {
  return (
    <Link href={`/articles/${article.slug}`} className="flex items-center gap-4 group py-3 border-b border-brand-border last:border-0 hover:bg-brand-bg/50 transition-colors -mx-2 px-2 rounded-lg">
      <div className="flex-shrink-0 w-20 h-[60px] rounded-lg overflow-hidden">
        <img 
          src={article.coverImage} 
          alt={article.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-col justify-center min-w-0 flex-1">
        <div className="mb-1">
          <span className="font-mono text-[9px] font-bold uppercase tracking-[0.1em] text-brand-red">
            {article.category}
          </span>
        </div>
        <h4 className="font-body font-bold text-sm text-brand-black line-clamp-2 leading-tight group-hover:text-brand-red transition-colors">
          {article.title}
        </h4>
        <span className="font-mono text-[9px] text-brand-gray tracking-wider uppercase mt-1">
          {article.readTime} MIN READ
        </span>
      </div>
    </Link>
  );
}
