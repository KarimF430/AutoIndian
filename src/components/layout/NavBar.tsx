import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Search, Menu, X, ChevronDown, Plus, Minus } from 'lucide-react';
import { brands } from '@/data/brands';
import { motion, AnimatePresence } from 'framer-motion';

export function NavBar() {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [brandsDropdownOpen, setBrandsDropdownOpen] = useState(false);
  const [expandedBrand, setExpandedBrand] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setBrandsDropdownOpen(false);
    setExpandedBrand(null);
  }, [location]);

  return (
    <>
      <header className={`fixed top-0 w-full z-50 bg-white transition-shadow duration-200 ${scrolled ? 'shadow-sm' : 'border-b border-brand-border'}`}>
        {/* Top Row — Logo + Search only */}
        <div className="container-site h-[44px] md:h-[48px] flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              className="md:hidden text-brand-black"
              onClick={() => setMobileMenuOpen(true)}
              data-testid="button-mobile-menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <Link href="/">
              <img src="/logo-1.png" alt="Auto Indian" className="h-6 md:h-7" />
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/search" className="text-brand-black hover:text-brand-red transition-colors duration-200">
              <Search className="w-4 h-4 md:w-5 md:h-5" />
            </Link>
          </div>
        </div>

        {/* Category Filter Bar — always visible, always white */}
        <div className="bg-white border-b border-brand-border">
          <div className="container-site">
            <nav className="flex items-center overflow-x-auto scrollbar-hide py-1.5 md:py-2 gap-4 md:gap-5 font-display text-sm md:text-base tracking-wide whitespace-nowrap">
              <Link href="/trending" className={`hover:text-brand-red transition-colors duration-200 ${location === '/trending' ? 'text-brand-red' : 'text-brand-black'}`}>
                Trending
              </Link>
              <Link href="/category/cars" className={`hover:text-brand-red transition-colors duration-200 ${location === '/category/cars' ? 'text-brand-red' : 'text-brand-black'}`}>
                Cars
              </Link>
              <Link href="/category/bikes" className={`hover:text-brand-red transition-colors duration-200 ${location === '/category/bikes' ? 'text-brand-red' : 'text-brand-black'}`}>
                Bikes
              </Link>
              <Link href="/category/upcoming" className={`hover:text-brand-red transition-colors duration-200 ${location === '/category/upcoming' ? 'text-brand-red' : 'text-brand-black'}`}>
                Upcoming
              </Link>
              <button
                onClick={() => setBrandsDropdownOpen(!brandsDropdownOpen)}
                className={`flex items-center gap-1 hover:text-brand-red transition-colors duration-200 ${brandsDropdownOpen || location.startsWith('/brands') ? 'text-brand-red' : 'text-brand-black'}`}
              >
                All Brands <ChevronDown className="w-3.5 h-3.5" />
              </button>
            </nav>
          </div>
        </div>

        {/* Brands Dropdown Panel — Desktop */}
        <AnimatePresence>
          {brandsDropdownOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full left-0 w-full bg-white border-b border-brand-border shadow-lg overflow-hidden z-40 hidden md:block"
            >
              <div className="container-site py-5">
                <div className="flex justify-between items-end mb-4">
                  <h3 className="font-display text-lg text-brand-black">Explore By Brand</h3>
                  <Link href="/brands" className="text-brand-red font-mono text-xs font-bold uppercase tracking-wider flex items-center hover:underline">
                    Explore All
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3 ml-1">
                      <path d="M5 12h14"></path>
                      <path d="m12 5 7 7-7 7"></path>
                    </svg>
                  </Link>
                </div>
                <div className="grid grid-cols-5 gap-4">
                  {brands.slice(0, 10).map((brand) => (
                    <div key={brand.slug} className="group">
                      <div className="flex items-center justify-between mb-2">
                        <Link href={`/brands/${brand.slug}`} className="flex items-center gap-2 hover:text-brand-red transition-colors duration-200">
                          <img src={brand.logo} alt={brand.name} className="w-6 h-6 object-contain filter grayscale group-hover:grayscale-0 transition-all duration-200" />
                          <span className="font-body font-bold text-xs text-brand-black">{brand.name}</span>
                        </Link>
                        {brand.models.length > 0 && (
                          <button
                            onClick={() => setExpandedBrand(expandedBrand === brand.slug ? null : brand.slug)}
                            className="p-1 text-brand-gray hover:text-brand-red transition-colors duration-200"
                          >
                            {expandedBrand === brand.slug ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                          </button>
                        )}
                      </div>
                      <AnimatePresence>
                        {expandedBrand === brand.slug && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                          >
                            <ul className="pl-11 space-y-2 mt-2">
                              {brand.models.map(model => (
                                <li key={model.slug}>
                                  <Link href={`/brands/${brand.slug}/${model.slug}`} className="text-xs font-body text-brand-gray hover:text-brand-red transition-colors duration-200 block">
                                    {model.name}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/60 z-[60] md:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-[85%] max-w-sm bg-white z-[70] md:hidden overflow-y-auto flex flex-col"
            >
              <div className="p-4 border-b border-brand-border flex items-center justify-between">
                <img src="/logo-1.png" alt="Auto Indian" className="h-6" />
                <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-brand-black">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <nav className="p-4 flex-1 flex flex-col gap-1">
                <Link href="/" className="py-2.5 font-display text-xl border-b border-brand-border/50 text-brand-black">Home</Link>
                <Link href="/trending" className="py-2.5 font-display text-xl border-b border-brand-border/50 text-brand-black">Trending</Link>
                <Link href="/category/cars" className="py-2.5 font-display text-xl border-b border-brand-border/50 text-brand-black">Cars</Link>
                <Link href="/category/bikes" className="py-2.5 font-display text-xl border-b border-brand-border/50 text-brand-black">Bikes</Link>
                <Link href="/category/upcoming" className="py-2.5 font-display text-xl border-b border-brand-border/50 text-brand-black">Upcoming</Link>
                <div className="py-2.5 border-b border-brand-border/50">
                  <button
                    onClick={() => setBrandsDropdownOpen(!brandsDropdownOpen)}
                    className="w-full flex items-center justify-between font-display text-xl text-brand-black"
                  >
                    All Brands
                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${brandsDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {brandsDropdownOpen && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 grid grid-cols-2 gap-4">
                          {brands.slice(0, 9).map(brand => (
                            <Link key={brand.slug} href={`/brands/${brand.slug}`} className="flex flex-col items-center p-2 bg-brand-bg rounded-lg gap-2 hover:bg-brand-red/5 transition-colors duration-200">
                              <img src={brand.logo} alt={brand.name} className="h-6 object-contain" />
                              <span className="font-body text-[10px] font-bold text-center text-brand-black">{brand.name}</span>
                            </Link>
                          ))}
                          <Link href="/brands" className="col-span-2 py-2 text-center text-xs font-mono font-bold text-brand-red uppercase tracking-widest border border-brand-red rounded-lg hover:bg-brand-red/5 transition-colors duration-200">
                            Explore All Brands
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                <Link href="/about" className="py-2.5 font-display text-xl text-brand-black">About Us</Link>
              </nav>

              <div className="p-4 bg-brand-bg mt-auto">
                <p className="font-body text-xs text-brand-gray text-center">
                  © {new Date().getFullYear()} Auto Indian Magazine
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Spacer for fixed header — consistent height */}
      <div className="h-[72px] md:h-[76px]" />
    </>
  );
}
