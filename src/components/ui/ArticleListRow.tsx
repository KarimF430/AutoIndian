import React from 'react';
import { Link } from 'wouter';
import { Article } from '@/data/articles';

interface ArticleListRowProps {
  article: Article;
}

export function ArticleListRow({ article }: ArticleListRowProps) {
  return (
    <Link href={`/articles/${article.slug}`} className="flex items-center gap-3 group py-2.5 border-b border-brand-border last:border-0 hover:bg-brand-bg/50 transition-colors duration-200 -mx-2 px-2 rounded-lg">
      <div className="flex-shrink-0 w-16 h-[48px] rounded-lg overflow-hidden">
        <img
          src={article.coverImage}
          alt={article.title}
          className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-col justify-center min-w-0 flex-1">
        <div className="mb-1">
          <span className="font-mono text-[9px] font-bold uppercase tracking-[0.1em] text-brand-red">
            {article.category}
          </span>
        </div>
        <h4 className="font-body font-bold text-sm text-brand-black line-clamp-2 leading-tight group-hover:text-brand-red transition-colors duration-200">
          {article.title}
        </h4>
        <span className="font-mono text-[9px] text-brand-gray tracking-wider uppercase mt-1">
          {article.readTime} MIN READ
        </span>
      </div>
    </Link>
  );
}
