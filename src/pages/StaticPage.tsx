import React from 'react';
import { NavBar } from '@/components/layout/NavBar';
import { Footer } from '@/components/layout/Footer';
import { useLocation } from 'wouter';

export function StaticPage() {
  const [location] = useLocation();
  
  let title = "Privacy Policy";
  if (location === '/terms') title = "Terms of Service";
  if (location === '/cookies') title = "Cookie Policy";

  return (
    <div className="min-h-[100dvh] flex flex-col bg-white">
      <NavBar />
      
      <main className="flex-1 pt-[108px] md:pt-[126px] py-20">
        <div className="container-site max-w-3xl mx-auto">
          <h1 className="font-display text-5xl md:text-7xl text-brand-black mb-10">{title}</h1>
          
          <div className="font-body text-lg text-brand-gray space-y-6 leading-relaxed">
            <p>
              Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </p>
            <p>
              This is a placeholder page for the {title} of Auto Indian Magazine. In a real-world scenario, this page would contain the detailed legal and privacy information required for compliance with regional and international laws.
            </p>
            <h2 className="font-display text-3xl text-brand-black pt-6 pb-2">Information Collection</h2>
            <p>
              We collect information that you provide directly to us, such as when you create an account, subscribe to our newsletter, or communicate with us.
            </p>
            <h2 className="font-display text-3xl text-brand-black pt-6 pb-2">Use of Information</h2>
            <p>
              We use the information we collect to provide, maintain, and improve our services, to process transactions, and to send you related information including confirmations and invoices.
            </p>
            <p>
              By using our website, you consent to our collection and use of your personal data as described in this policy. If we change our policies and procedures, we will post those changes on our website to keep you aware of what information we collect, how we use it and under what circumstances we may disclose it.
            </p>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
