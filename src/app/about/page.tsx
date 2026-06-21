import Link from "next/link";
import Image from "next/image";
import NavBar from "@/components/layout/NavBar";
import Footer from "@/components/layout/Footer";
import SectionFAQ from "@/components/sections/SectionFAQ";
import { authors } from "@/data/articles";
import { BookOpen } from "lucide-react";

export const metadata = {
  title: "About Us",
  description: "Learn about the mission, testing standards, and editorial team behind Auto Indian Motoring Magazine.",
};

export default function AboutPage() {
  return (
    <>
      <NavBar />
      <main id="main-content">
        
        {/* Mission Statement Hero Section */}
        <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 bg-black text-white overflow-hidden">
          <div className="absolute inset-0 bg-dot-grid opacity-10 z-0" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent z-10" />
          <Image
            src="https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&w=1200&q=80"
            alt="Sports car wheel motion blur"
            fill
            priority
            className="object-cover z-0 opacity-40"
          />

          <div className="container-site relative z-20 max-w-4xl text-center px-4">
            <span className="font-mono text-[10px] text-[#C8102E] tracking-[0.25em] font-bold uppercase block mb-3">
              Our Vision
            </span>
            <h1 className="font-display text-4xl sm:text-5xl md:text-7xl leading-none mb-6 uppercase tracking-tight">
              Pioneering Automotive <span className="text-[#C8102E]">Journalism</span>
            </h1>
            <p className="font-body text-[16px] sm:text-[18px] text-white/80 max-w-2xl mx-auto leading-relaxed">
              We bridge the gap between technical track dynamics and emotional motoring storytelling. From high-voltage battery limits to historic classic car designs, Auto Indian stands as a premium voice for enthusiasts.
            </p>
          </div>
        </section>

        {/* Mission Details Section */}
        <section className="py-12 md:py-20 bg-white">
          <div className="container-site max-w-4xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
              <div>
                <h2 className="font-body font-bold text-xs uppercase tracking-widest text-[#C8102E] mb-3">
                  Uncompromising Standards
                </h2>
                <h3 className="font-display text-2xl md:text-3xl text-[#1A1A1A] leading-snug mb-4 uppercase">
                  Data-Driven Telemetry
                </h3>
                <p className="font-body text-[14px] sm:text-[15px] text-[#555] leading-relaxed">
                  We don&apos;t just describe how a vehicle feels. We measure it. Every supercar, electric vehicle, and track project we test is instrumented with high-precision GPS data loggers on professional circuits to verify real acceleration, cornering g-forces, and braking figures.
                </p>
              </div>

              <div>
                <h2 className="font-body font-bold text-xs uppercase tracking-widest text-[#C8102E] mb-3">
                  Preserving History
                </h2>
                <h3 className="font-display text-2xl md:text-3xl text-[#1A1A1A] leading-snug mb-4 uppercase">
                  Motoring Archives
                </h3>
                <p className="font-body text-[14px] sm:text-[15px] text-[#555] leading-relaxed">
                  The future is shifting rapidly to alternative drivetrains, but we remain fiercely committed to historic preservation. Our classic restoration section archives design heritage, vintage engineering feats, and profiles collector automobiles that shaped the history of driving.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section (author cards linking to author pages) */}
        <section className="py-16 md:py-20 bg-[#F8F8F8] border-t border-b border-[#EBEBEB]">
          <div className="container-site max-w-4xl">
            <div className="text-center mb-12">
              <span className="font-mono text-[10px] text-[#C8102E] tracking-widest font-bold uppercase block mb-1">
                The Editorial Staff
              </span>
              <h2 className="font-display text-3xl md:text-4xl text-[#1A1A1A] uppercase tracking-wide">
                MEET THE TEAM
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {authors.map((author) => (
                <div
                  key={author.slug}
                  className="bg-white border border-[#EBEBEB] rounded-2xl p-6 text-center hover:border-[#C8102E] hover:shadow-[0_8px_30px_rgba(0,0,0,0.05)] transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="flex flex-col items-center">
                    <div className="relative w-20 h-20 rounded-full overflow-hidden border border-[#EBEBEB] mb-4 bg-gray-50">
                      <Image
                        src={author.avatar}
                        alt={author.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <h3 className="font-body font-bold text-[16px] text-[#1A1A1A] mb-1">
                      {author.name}
                    </h3>
                    <p className="font-body text-[12px] text-[#555] line-clamp-3 mb-6 px-1">
                      {author.bio}
                    </p>
                  </div>
                  
                  <Link
                    href={`/authors/${author.slug}`}
                    className="mt-auto w-full border border-black/5 hover:border-[#C8102E] hover:bg-[#FFF0F2] text-[#1A1A1A] hover:text-[#C8102E] font-body text-[11px] font-bold uppercase tracking-wider py-2.5 rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                  >
                    <BookOpen size={12} />
                    <span>View Profile</span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Accordion FAQ Component */}
        <SectionFAQ />

      </main>
      <Footer />
    </>
  );
}
