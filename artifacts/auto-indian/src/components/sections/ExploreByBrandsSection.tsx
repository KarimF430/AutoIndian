import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { BrandCard } from '@/components/ui/BrandCard';
import { popularBrands } from '@/data/brands';

export function ExploreByBrandsSection() {
  return (
    <section className="py-12 md:py-16">
      <div className="container-site">
        <SectionHeader title="EXPLORE BY BRANDS" link="/brands" />
        
        <div className="grid grid-cols-3 md:grid-cols-3 lg:grid-cols-3 gap-3 md:gap-6 max-w-4xl mx-auto">
          {popularBrands.map((brand) => (
            <BrandCard key={brand.slug} brand={brand} />
          ))}
        </div>
      </div>
    </section>
  );
}
