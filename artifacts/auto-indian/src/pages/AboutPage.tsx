import React from 'react';
import { NavBar } from '@/components/layout/NavBar';
import { Footer } from '@/components/layout/Footer';
import { Seo } from '@/components/seo/Seo';

export function AboutPage() {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-white">
      <Seo
        title="About Us"
        description="Meet the editors and learn about Auto Indian's editorial standards. India's premier automotive magazine for car and bike enthusiasts."
      />
      <NavBar />
      
      <main className="flex-1">
        {/* Mission Hero */}
        <section className="relative w-full h-[60vh] min-h-[400px] flex items-center justify-center">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1920&q=80" 
              alt="Auto Indian Mission" 
              className="w-full h-full object-cover grayscale-[30%]"
            />
            <div className="absolute inset-0 bg-black/70" />
          </div>
          
          <div className="container-site relative z-10 text-center max-w-4xl">
            <h1 className="font-display text-5xl md:text-8xl text-white mb-6 uppercase tracking-wide">
              The Edge of Motoring
            </h1>
            <p className="font-body text-xl md:text-2xl text-gray-300 leading-relaxed font-medium">
              Auto Indian is the definitive voice for automotive culture in India. We don't just report the news — we capture the adrenaline, engineering, and soul of the machines that move us.
            </p>
          </div>
        </section>

        {/* Editorial Standards */}
        <section className="py-20 md:py-32">
          <div className="container-site">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center">
              <div>
                <h2 className="font-display text-4xl md:text-5xl text-brand-black mb-6">Our Editorial Standards</h2>
                <div className="w-16 h-1 bg-brand-red mb-8"></div>
                <div className="space-y-6 font-body text-lg text-brand-gray leading-relaxed">
                  <p>
                    Since our inception, our mission has been simple: honest reviews, deep technical dives, and uncompromising photography. We believe that an automotive magazine should feel as premium as the vehicles it covers.
                  </p>
                  <p>
                    Every vehicle we review undergoes rigorous real-world testing. We take supercars to the track, SUVs to the dunes, and EVs to their absolute range limits. No sponsored fluff. No compromised opinions. Just the raw truth.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <img src="https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=600&q=80" alt="Testing" className="w-full h-full object-cover rounded-xl aspect-[4/5]" />
                <img src="https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=600&q=80" alt="Track" className="w-full h-full object-cover rounded-xl aspect-[4/5] mt-8" />
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 md:py-32 bg-brand-bg">
          <div className="container-site">
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl md:text-5xl text-brand-black mb-4">Meet The Editors</h2>
              <p className="font-body text-brand-gray max-w-2xl mx-auto">The journalists, drivers, and photographers behind Auto Indian.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {/* Author 1 */}
              <div className="bg-white p-8 rounded-xl border border-brand-border text-center group hover:border-brand-red transition-all">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80" alt="Aarav Mehta" className="w-24 h-24 rounded-full mx-auto mb-6 object-cover grayscale group-hover:grayscale-0 transition-all" />
                <h3 className="font-display text-2xl text-brand-black mb-2">Aarav Mehta</h3>
                <p className="font-mono text-[10px] text-brand-red font-bold uppercase tracking-widest mb-4">Senior Editor, Performance</p>
                <p className="font-body text-sm text-brand-gray">Over a decade testing hypercars and reporting on the motorsport world. Former track driver.</p>
              </div>
              
              {/* Author 2 */}
              <div className="bg-white p-8 rounded-xl border border-brand-border text-center group hover:border-brand-red transition-all">
                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80" alt="Rohan Sen" className="w-24 h-24 rounded-full mx-auto mb-6 object-cover grayscale group-hover:grayscale-0 transition-all" />
                <h3 className="font-display text-2xl text-brand-black mb-2">Rohan Sen</h3>
                <p className="font-mono text-[10px] text-brand-red font-bold uppercase tracking-widest mb-4">EV & Tech Analyst</p>
                <p className="font-body text-sm text-brand-gray">Covers electric mobility, battery technology, and the future of autonomous vehicles.</p>
              </div>
              
              {/* Author 3 */}
              <div className="bg-white p-8 rounded-xl border border-brand-border text-center group hover:border-brand-red transition-all">
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80" alt="Priya Sharma" className="w-24 h-24 rounded-full mx-auto mb-6 object-cover grayscale group-hover:grayscale-0 transition-all" />
                <h3 className="font-display text-2xl text-brand-black mb-2">Priya Sharma</h3>
                <p className="font-mono text-[10px] text-brand-red font-bold uppercase tracking-widest mb-4">Classic & Design Expert</p>
                <p className="font-body text-sm text-brand-gray">Specializes in vintage motoring culture, garage stories, and automotive design heritage.</p>
              </div>
            </div>
          </div>
        </section>

      </main>
      
      <Footer />
    </div>
  );
}
