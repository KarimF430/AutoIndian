import React from 'react';
import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';

interface SectionHeaderProps {
  title: string;
  link?: string;
}

export function SectionHeader({ title, link }: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-6 pb-4 border-b border-brand-border">
      <h2 className="section-heading text-2xl md:text-3xl">{title}</h2>
      {link && (
        <Link href={link} className="btn-outline-red text-[10px] md:text-xs">
          Explore All <ArrowRight className="w-3 h-3 md:w-4 md:h-4 ml-1" />
        </Link>
      )}
    </div>
  );
}
