import React from 'react';
import { Link } from 'wouter';
import { ArrowRight, Newspaper, Car, Bike, Star, Grid3X3 } from 'lucide-react';

const sectionIcons: Record<string, React.ReactNode> = {
  'LATEST NEWS': <Newspaper className="w-5 h-5" />,
  'CAR NEWS': <Car className="w-5 h-5" />,
  'BIKE NEWS': <Bike className="w-5 h-5" />,
  "EDITOR'S PICK": <Star className="w-5 h-5" />,
  'EXPLORE BY BRANDS': <Grid3X3 className="w-5 h-5" />,
};

interface SectionHeaderProps {
  title: string;
  link?: string;
}

export function SectionHeader({ title, link }: SectionHeaderProps) {
  const icon = sectionIcons[title];

  return (
    <div className="flex items-center gap-2.5">
      {icon && <span className="text-brand-red">{icon}</span>}
      <h2 className="font-display text-xl md:text-2xl tracking-wide text-brand-black">{title}</h2>
      {link && (
        <Link href={link} className="ml-2 flex items-center gap-1 text-brand-red font-mono text-[10px] font-bold uppercase tracking-wider hover:underline transition-colors duration-200">
          Explore All
          <ArrowRight className="w-3 h-3" />
        </Link>
      )}
    </div>
  );
}
