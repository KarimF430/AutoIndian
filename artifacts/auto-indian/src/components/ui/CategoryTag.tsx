import React from 'react';

interface CategoryTagProps {
  category: string;
  className?: string;
}

export function CategoryTag({ category, className = '' }: CategoryTagProps) {
  return (
    <span className={`inline-flex items-center font-mono text-[10px] font-bold uppercase tracking-[0.12em] px-2 py-[3px] rounded bg-brand-red text-white ${className}`}>
      {category}
    </span>
  );
}
