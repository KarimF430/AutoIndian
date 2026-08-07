import React from 'react';
import { Link } from 'wouter';
import { Facebook, Twitter, Instagram, Youtube, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-brand-black text-white pt-16 pb-8 border-t-[4px] border-brand-red">
      <div className="container-site">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <img src="/logo-1.png" alt="Auto Indian" className="h-8 brightness-0 invert" />
            </Link>
            <p className="font-body text-brand-gray text-sm mb-6 max-w-xs">
              India's premium automotive magazine. The absolute edge of car and bike culture, reviews, and news.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-white hover:text-brand-red transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-white hover:text-brand-red transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-white hover:text-brand-red transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-white hover:text-brand-red transition-colors"><Youtube className="w-5 h-5" /></a>
            </div>
          </div>
          
          <div>
            <h4 className="font-display text-xl mb-4 tracking-wide">Categories</h4>
            <ul className="space-y-3 font-body text-sm text-brand-gray">
              <li><Link href="/category/cars" className="hover:text-white transition-colors">Car News</Link></li>
              <li><Link href="/category/bikes" className="hover:text-white transition-colors">Bike News</Link></li>
              <li><Link href="/category/reviews" className="hover:text-white transition-colors">Reviews</Link></li>
              <li><Link href="/category/motorsport" className="hover:text-white transition-colors">Motorsport</Link></li>
              <li><Link href="/category/electric" className="hover:text-white transition-colors">Electric</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-display text-xl mb-4 tracking-wide">Magazine</h4>
            <ul className="space-y-3 font-body text-sm text-brand-gray">
              <li><Link href="/trending" className="hover:text-white transition-colors">Trending</Link></li>
              <li><Link href="/brands" className="hover:text-white transition-colors">All Brands</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><a href="#" className="hover:text-white transition-colors">Subscribe</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-display text-xl mb-4 tracking-wide">Newsletter</h4>
            <p className="font-body text-brand-gray text-sm mb-4">
              Get the latest automotive news delivered directly to your inbox.
            </p>
            <form className="flex flex-col gap-2" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-brand-dark border border-brand-gray/30 text-white px-4 py-2 rounded focus:outline-none focus:border-brand-red font-body text-sm"
              />
              <button type="submit" className="btn-red w-full justify-center">
                Subscribe <Mail className="w-4 h-4 ml-2" />
              </button>
            </form>
          </div>
        </div>
        
        <div className="pt-8 border-t border-brand-gray/20 flex flex-col md:flex-row items-center justify-between gap-4 font-body text-xs text-brand-gray">
          <p>© {new Date().getFullYear()} Auto Indian Magazine. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/cookies" className="hover:text-white transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
