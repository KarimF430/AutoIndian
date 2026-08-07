import React, { useRef } from 'react';
import { Link } from 'wouter';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { BrandCard } from '@/components/ui/BrandCard';
import { popularBrands } from '@/data/brands';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export function ExploreByBrandsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir === 'left' ? -200 : 200, behavior: 'smooth' });
  };

  return (
    <section className="py-5 md:py-8">
      <div className="container-site">
        <div className="flex items-center justify-between mb-4">
          <SectionHeader title="EXPLORE BY BRANDS" link="/brands" />
          <div className="hidden md:flex items-center gap-2">
            <button onClick={() => scroll('left')} className="w-8 h-8 rounded-full border border-brand-border flex items-center justify-center text-brand-gray hover:text-brand-red hover:border-brand-red transition-colors duration-200">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button onClick={() => scroll('right')} className="w-8 h-8 rounded-full border border-brand-border flex items-center justify-center text-brand-gray hover:text-brand-red hover:border-brand-red transition-colors duration-200">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
            className="flex overflow-x-auto gap-3 pb-3 snap-x snap-mandatory scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0"
          style={{ scrollPaddingLeft: '0.5rem' }}
        >
          {popularBrands.map((brand) => (
            <div
              key={brand.slug}
              className="min-w-[110px] md:min-w-[130px] max-w-[110px] md:max-w-[130px] flex-shrink-0 snap-start"
            >
              <BrandCard brand={brand} />
            </div>
          ))}
        </div>

        <div className="text-center mt-4">
          <Link href="/brands" className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-brand-red text-brand-red font-mono text-[10px] font-bold uppercase tracking-wider hover:bg-brand-red hover:text-white transition-all duration-200">
            Explore All Brands
          </Link>
        </div>
      </div>
    </section>
  );
}
