import React from 'react';
import { NavBar } from '@/components/layout/NavBar';
import { Footer } from '@/components/layout/Footer';
import { BrandCard } from '@/components/ui/BrandCard';
import { brands } from '@/data/brands';
import { Seo } from '@/components/seo/Seo';

export function BrandsPage() {
  const cars = brands.filter(b => b.type === 'car' || b.type === 'both');
  const bikes = brands.filter(b => b.type === 'bike' || b.type === 'both');

  return (
    <div className="min-h-[100dvh] flex flex-col bg-brand-bg">
      <Seo title="All Brands" description="Explore all automotive brands — cars and bikes — on Auto Indian. News, reviews, and models for every brand." />
      <NavBar />
      
      <main className="flex-1 py-12 md:py-20">
        <div className="container-site">
          <div className="mb-16 text-center">
            <h1 className="font-display text-5xl md:text-7xl text-brand-black mb-4">All Brands</h1>
            <p className="font-body text-lg text-brand-gray max-w-2xl mx-auto">
              Explore coverage, news, and reviews from the world's leading automotive manufacturers.
            </p>
          </div>
          
          <div className="mb-16">
            <h2 className="font-display text-3xl md:text-4xl text-brand-black mb-8 border-b border-brand-border pb-4">Cars</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
              {cars.map((brand) => (
                <BrandCard key={`car-${brand.slug}`} brand={brand} />
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-display text-3xl md:text-4xl text-brand-black mb-8 border-b border-brand-border pb-4">Bikes</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
              {bikes.map((brand) => (
                <BrandCard key={`bike-${brand.slug}`} brand={brand} />
              ))}
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
