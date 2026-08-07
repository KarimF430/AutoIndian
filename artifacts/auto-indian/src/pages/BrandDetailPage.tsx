import React from 'react';
import { useParams, Link } from 'wouter';
import { NavBar } from '@/components/layout/NavBar';
import { Footer } from '@/components/layout/Footer';
import { getBrandBySlug } from '@/data/brands';
import { ChevronRight } from 'lucide-react';
import NotFound from './not-found';
import { Seo } from '@/components/seo/Seo';

export function BrandDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const brand = getBrandBySlug(slug || '');

  if (!brand) return <NotFound />;

  return (
    <div className="min-h-[100dvh] flex flex-col bg-brand-bg">
      <Seo
        title={`${brand.name} — Models, News & Reviews`}
        description={`Explore all ${brand.name} models, latest news, expert reviews, and comprehensive coverage on Auto Indian.`}
      />
      <NavBar />
      
      <main className="flex-1">
        {/* Brand Header */}
        <section className="bg-white border-b border-brand-border py-12 md:py-20">
          <div className="container-site">
            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
              <div className="w-32 h-32 md:w-48 md:h-48 rounded-2xl border border-brand-border flex items-center justify-center p-6 bg-white shadow-sm">
                <img src={brand.logo} alt={brand.name} className="max-w-full max-h-full object-contain" />
              </div>
              <div className="text-center md:text-left">
                <h1 className="font-display text-5xl md:text-7xl text-brand-black mb-4">{brand.name}</h1>
                <p className="font-body text-brand-gray max-w-xl">
                  Explore all models, latest news, expert reviews, and comprehensive coverage for {brand.name}.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Models Grid */}
        <section className="py-12 md:py-20">
          <div className="container-site">
            <h2 className="font-display text-3xl md:text-4xl text-brand-black mb-8">Popular Models</h2>
            
            {brand.models.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                {brand.models.map((model) => (
                  <Link href={`/brands/${brand.slug}/${model.slug}`} key={model.slug} className="group block h-full">
                    <div className="card h-full flex flex-col">
                      <div className="relative w-full aspect-[16/10] overflow-hidden bg-gray-100">
                        <img 
                          src={model.image} 
                          alt={model.name} 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="font-display text-2xl text-brand-black group-hover:text-brand-red transition-colors mb-2">
                            {model.name}
                          </h3>
                          {model.priceRange && (
                            <p className="font-mono text-xs font-bold text-brand-gray mb-4">
                              {model.priceRange}
                            </p>
                          )}
                        </div>
                        <div className="flex items-center text-brand-red font-mono text-[10px] font-bold uppercase tracking-wider group-hover:underline">
                          View Stories <ChevronRight className="w-3 h-3 ml-1" />
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="font-body text-brand-gray">No specific models listed for this brand yet.</p>
            )}
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
