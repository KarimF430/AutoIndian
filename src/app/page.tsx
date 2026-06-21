"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Search, ArrowRight, Star, Zap, Disc, Landmark, Sparkles } from "lucide-react";
import NavBar from "@/components/layout/NavBar";
import Footer from "@/components/layout/Footer";
import MasonryGrid from "@/components/ui/MasonryGrid";
import CategoryBadge from "@/components/ui/CategoryBadge";
import ArticleCard from "@/components/ui/ArticleCard";
import { Article } from "@/data/articles";

const categoriesList = [
  "All",
  "Electric",
  "Supercars",
  "SUV & Trucks",
  "Classic",
  "Motorsport",
  "Reviews",
  "News",
];

export default function HomePage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [filteredArticles, setFilteredArticles] = useState<Article[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  const shouldReduceMotion = useReducedMotion();

  // Load articles from API
  useEffect(() => {
    async function loadArticles() {
      try {
        const res = await fetch("/api/articles");
        if (res.ok) {
          const data = await res.json();
          setArticles(data);
          setFilteredArticles(data);
        }
      } catch (err) {
        console.error("Failed to load articles", err);
      } finally {
        setLoading(false);
      }
    }
    loadArticles();
  }, []);

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    if (category === "All") {
      setFilteredArticles(articles);
    } else {
      setFilteredArticles(
        articles.filter((a) => a.category.toLowerCase() === category.toLowerCase())
      );
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  // Extract structured lists for the dynamic magazine sections
  const trendingArticles = [...articles]
    .sort((a, b) => b.viewCount - a.viewCount)
    .slice(0, 4);

  const featuredStories = articles.filter((a) => a.featured).slice(0, 3);
  const electricArticles = articles.filter((a) => a.category === "Electric").slice(0, 3);
  const supercarArticles = articles.filter((a) => a.category === "Supercars").slice(0, 3);
  const classicArticles = articles.filter((a) => a.category === "Classic").slice(0, 3);
  const motorsportArticles = articles.filter((a) => a.category === "Motorsport").slice(0, 3);
  
  const newsArticles = articles.filter((a) => a.category === "News").slice(0, 4);
  const reviewArticles = articles.filter((a) => a.category === "Reviews").slice(0, 4);

  // Hero animations
  const heroVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.6,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <>
      <NavBar />
      <main id="main-content">
        
        {/* Compact Hero Banner - no external image */}
        <section className="relative py-12 sm:py-16 md:py-20 flex items-center justify-center overflow-hidden bg-[#0D0D0D] text-white">
          {/* Layered CSS backgrounds for a premium magazine look */}
          <div className="absolute inset-0 bg-[linear-gradient(135deg,#1a0005_0%,#0D0D0D_40%,#0a0a14_100%)] z-0" />
          <div className="absolute inset-0 bg-dot-grid opacity-[0.06] z-0" />
          <div className="absolute top-0 left-0 w-64 h-64 bg-[#C8102E] opacity-[0.06] rounded-full blur-3xl z-0" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#C8102E] opacity-[0.04] rounded-full blur-3xl z-0" />

          <div className="container-site relative z-10 max-w-3xl text-center px-4">
            <motion.div
              variants={heroVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-col items-center"
            >
              <span className="font-mono text-[10px] md:text-[11px] text-[#C8102E] tracking-[0.3em] font-bold uppercase mb-3">
                Auto Indian Motoring
              </span>
              <h1 className="font-display text-4xl sm:text-5xl md:text-7xl tracking-tight leading-[0.95] mb-4">
                DRIVEN BY <span className="text-[#C8102E]">PASSION</span>
              </h1>
              <p className="font-body text-[13px] sm:text-[15px] text-white/60 max-w-xl mx-auto leading-relaxed mb-6 px-2">
                Track tests, EV breakthroughs, hypercars, and classic restoration archives — curated for enthusiasts.
              </p>

              {/* Compact search bar */}
              <form
                onSubmit={handleSearchSubmit}
                className="w-full max-w-lg bg-white/5 backdrop-blur-md border border-white/10 p-1.5 rounded-xl flex items-center shadow-[0_8px_32px_rgba(0,0,0,0.5)] transition-all duration-300 focus-within:border-[#C8102E]/60"
              >
                <div className="pl-3 text-white/40">
                  <Search size={16} />
                </div>
                <input
                  type="text"
                  placeholder="Search articles, brands..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent border-none py-2 px-2.5 text-white placeholder-white/30 focus:outline-none text-[13px] sm:text-[14px] font-body"
                />
                <button
                  type="submit"
                  className="bg-[#C8102E] hover:bg-[#9E0C22] text-white font-body text-[11px] sm:text-[12px] font-bold uppercase tracking-wider px-4 py-2 rounded-lg transition-colors cursor-pointer shrink-0"
                >
                  <span className="hidden sm:inline">Search</span>
                  <span className="sm:hidden"><Search size={14} /></span>
                </button>
              </form>
            </motion.div>
          </div>
        </section>

        {/* Sticky Category Filter Bar */}
        <section className="border-b border-[#EBEBEB] bg-white sticky top-16 md:top-20 z-30 shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
          <div className="container-site py-4 flex items-center justify-between overflow-x-auto scrollbar-hide">
            <div className="flex items-center gap-2 md:gap-3 whitespace-nowrap">
              {categoriesList.map((cat) => {
                const isActive = selectedCategory.toLowerCase() === cat.toLowerCase();
                return (
                  <button
                    key={cat}
                    onClick={() => handleCategorySelect(cat)}
                    className={`font-body text-[12px] font-bold uppercase tracking-widest px-4 py-2.5 rounded-lg border transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-black border-black text-white"
                        : "bg-[#F8F8F8] border-[#EBEBEB] text-[#555] hover:border-black/20 hover:bg-black/5"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {loading ? (
          <div className="flex items-center justify-center py-32 bg-[#F8F8F8]">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#C8102E]" />
          </div>
        ) : selectedCategory !== "All" ? (
          /* Uniform Filtered Category Grid View */
          <section className="py-12 md:py-16 bg-[#F8F8F8]">
            <div className="container-site">
              <div className="mb-8 md:mb-12">
                <span className="font-mono text-[10px] text-[#C8102E] tracking-widest font-bold uppercase block mb-1">
                  Fresh Content
                </span>
                <h2 className="font-display text-[#1A1A1A] leading-none uppercase" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
                  {selectedCategory} Articles
                </h2>
              </div>
              {filteredArticles.length > 0 ? (
                <MasonryGrid articles={filteredArticles} />
              ) : (
                <div className="text-center py-20 bg-white border border-[#EBEBEB] rounded-2xl">
                  <p className="font-body text-[#555] mb-4">No articles found in this category.</p>
                  <button onClick={() => handleCategorySelect("All")} className="btn-primary">
                    View All Articles
                  </button>
                </div>
              )}
            </div>
          </section>
        ) : (
          /* Structured Editorial Magazine Layout */
          <>
            {/* 1. Feature Spotlight Section (Staggered Split Grid) */}
            {featuredStories.length > 0 && (
              <section className="py-16 bg-white">
                <div className="container-site">
                  <div className="flex items-center gap-2 mb-8">
                    <Sparkles className="text-[#C8102E]" size={20} />
                    <h2 className="font-display text-3xl uppercase tracking-tight text-[#1A1A1A]">
                      Editorial Spotlight
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Large Featured Card (Left Side) */}
                    <div className="lg:col-span-2 border border-[#EBEBEB] rounded-3xl overflow-hidden group hover:border-[#C8102E] hover:shadow-[0_12px_40px_rgba(0,0,0,0.05)] transition-all duration-300 flex flex-col justify-between">
                      <div className="relative aspect-[16/9] w-full overflow-hidden bg-gray-100">
                        <Link href={`/articles/${featuredStories[0].slug}`} className="block w-full h-full">
                          <Image
                            src={featuredStories[0].coverImage}
                            alt={featuredStories[0].title}
                            fill
                            sizes="(max-width: 1024px) 100vw, 66vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-103"
                          />
                        </Link>
                        <div className="absolute top-4 left-4 z-10">
                          <CategoryBadge category={featuredStories[0].category} />
                        </div>
                      </div>
                      <div className="p-6 md:p-8 flex-grow flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-3 text-black/40 text-[11px] font-mono mb-3">
                            <span>{new Date(featuredStories[0].publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                            <span className="w-1.5 h-1.5 rounded-full bg-black/10" />
                            <span>{featuredStories[0].viewCount.toLocaleString()} views</span>
                          </div>
                          <Link href={`/articles/${featuredStories[0].slug}`}>
                            <h3 className="font-body font-bold text-2xl md:text-3xl text-[#1A1A1A] hover:text-[#C8102E] transition-colors leading-tight mb-4">
                              {featuredStories[0].title}
                            </h3>
                          </Link>
                          <p className="font-body text-[14px] md:text-[15px] text-[#555] leading-relaxed mb-6">
                            {featuredStories[0].excerpt}
                          </p>
                        </div>
                        <div className="flex items-center justify-between pt-4 border-t border-[#EBEBEB]">
                          <span className="font-mono text-[12px] font-bold text-[#1A1A1A] uppercase">
                            By {featuredStories[0].author.name}
                          </span>
                          <span className="text-[12px] font-mono text-black/50">{featuredStories[0].readTime} min read</span>
                        </div>
                      </div>
                    </div>

                    {/* Stack of Smaller Cards (Right Side) */}
                    <div className="flex flex-col gap-6 justify-between">
                      {featuredStories.slice(1, 3).map((art) => (
                        <div key={art._id} className="border border-[#EBEBEB] rounded-2xl p-5 bg-[#FDFDFD] hover:border-[#C8102E] hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-300 flex flex-col justify-between flex-grow">
                          <div>
                            <div className="flex items-center justify-between mb-3">
                              <CategoryBadge category={art.category} className="scale-90 origin-left" />
                              <span className="text-[11px] font-mono text-black/40">
                                {new Date(art.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                              </span>
                            </div>
                            <Link href={`/articles/${art.slug}`}>
                              <h4 className="font-body font-bold text-lg text-[#1A1A1A] hover:text-[#C8102E] transition-colors mb-2 leading-snug line-clamp-2">
                                {art.title}
                              </h4>
                            </Link>
                            <p className="font-body text-[13px] text-[#666] line-clamp-2 mb-4">
                              {art.excerpt}
                            </p>
                          </div>
                          <div className="flex items-center justify-between pt-3 border-t border-[#EBEBEB] mt-auto">
                            <span className="text-[11px] font-mono font-bold text-black/80">By {art.author.name}</span>
                            <span className="text-[11px] font-mono text-black/45">{art.readTime}m read</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* 2. Popular Reads Carousel Strip */}
            {trendingArticles.length > 0 && (
              <section className="py-16 bg-[#F8F8F8] border-t border-b border-[#EBEBEB]">
                <div className="container-site">
                  <div className="mb-8 md:mb-10 flex items-center justify-between">
                    <div>
                      <span className="font-mono text-[10px] text-[#C8102E] tracking-widest font-bold uppercase block mb-1">
                        Popular Reads
                      </span>
                      <h2 className="font-display text-[#1A1A1A] leading-none uppercase" style={{ fontSize: "clamp(2rem, 3vw, 2.5rem)" }}>
                        Most Read This Week
                      </h2>
                    </div>
                  </div>

                  <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
                    {trendingArticles.map((article, idx) => (
                      <div
                        key={article._id}
                        className="flex-shrink-0 w-[290px] sm:w-[340px] bg-white border border-[#EBEBEB] rounded-2xl overflow-hidden hover:border-[#C8102E] hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300"
                      >
                        <div className="relative aspect-[16/9] w-full">
                          <Link href={`/articles/${article.slug}`} className="block w-full h-full relative">
                            <Image
                              src={article.coverImage}
                              alt={article.title}
                              fill
                              sizes="340px"
                              className="object-cover"
                            />
                          </Link>
                          <div className="absolute top-3 left-3 z-10 scale-90 origin-top-left">
                            <CategoryBadge category={article.category} />
                          </div>
                          <div className="absolute bottom-3 right-3 bg-black/75 text-white font-mono text-[16px] font-bold w-7 h-7 flex items-center justify-center rounded-full">
                            #{idx + 1}
                          </div>
                        </div>

                        <div className="p-4 md:p-5">
                          <div className="flex items-center gap-3 text-black/40 text-[11px] font-mono mb-2">
                            <span>{article.viewCount.toLocaleString()} views</span>
                            <span className="w-1 h-1 rounded-full bg-black/10" />
                            <span>{article.readTime}m read</span>
                          </div>
                          <Link href={`/articles/${article.slug}`} className="block">
                            <h3 className="font-body font-bold text-[15px] md:text-[16px] text-[#1A1A1A] hover:text-[#C8102E] line-clamp-2 transition-colors duration-200">
                              {article.title}
                            </h3>
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* 3. The EV Frontier Section (Dark Styled Slate Block) */}
            {electricArticles.length > 0 && (
              <section className="py-16 bg-[#111111] text-white overflow-hidden relative">
                <div className="absolute inset-0 bg-dot-grid opacity-[0.03] z-0" />
                <div className="container-site relative z-10">
                  <div className="flex items-center justify-between mb-10">
                    <div className="flex items-center gap-2">
                      <Zap className="text-[#C8102E]" size={20} />
                      <h2 className="font-display text-3xl uppercase tracking-tight text-white">
                        The EV Frontier
                      </h2>
                    </div>
                    <button onClick={() => handleCategorySelect("Electric")} className="text-[12px] font-mono font-bold uppercase tracking-wider text-[#C8102E] hover:underline flex items-center gap-1">
                      Explore All <ArrowRight size={14} />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {electricArticles.map((art) => (
                      <div key={art._id} className="border border-white/10 rounded-2xl bg-white/[0.02] overflow-hidden hover:border-[#C8102E] transition-all duration-300">
                        <div className="relative aspect-[16/10] w-full">
                          <Link href={`/articles/${art.slug}`} className="block w-full h-full relative">
                            <Image
                              src={art.coverImage}
                              alt={art.title}
                              fill
                              sizes="(max-width: 768px) 100vw, 33vw"
                              className="object-cover"
                            />
                          </Link>
                        </div>
                        <div className="p-5">
                          <span className="font-mono text-[10px] text-[#C8102E] font-bold uppercase tracking-wider block mb-2">
                            Electric Technology
                          </span>
                          <Link href={`/articles/${art.slug}`}>
                            <h3 className="font-body font-bold text-lg text-white hover:text-[#C8102E] transition-colors leading-snug line-clamp-2 mb-3">
                              {art.title}
                            </h3>
                          </Link>
                          <p className="font-body text-[13px] text-white/50 line-clamp-2 mb-4 leading-relaxed">
                            {art.excerpt}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* 4. Supercar Showcase Section */}
            {supercarArticles.length > 0 && (
              <section className="py-16 bg-white">
                <div className="container-site">
                  <div className="flex items-center justify-between mb-10">
                    <div className="flex items-center gap-2">
                      <Star className="text-[#C8102E]" size={20} />
                      <h2 className="font-display text-3xl uppercase tracking-tight text-[#1A1A1A]">
                        Supercar Showcase
                      </h2>
                    </div>
                    <button onClick={() => handleCategorySelect("Supercars")} className="text-[12px] font-mono font-bold uppercase tracking-wider text-black hover:text-[#C8102E] hover:underline flex items-center gap-1">
                      Explore All <ArrowRight size={14} />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {supercarArticles.map((art) => (
                      <ArticleCard key={art._id} article={art} />
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* 5. Vintage Motoring Heritage Section (Warm Sand styled background block) */}
            {classicArticles.length > 0 && (
              <section className="py-16 bg-[#FAF7F2] border-t border-b border-[#E6DFD5]">
                <div className="container-site">
                  <div className="flex items-center justify-between mb-10">
                    <div className="flex items-center gap-2">
                      <Landmark className="text-[#C8102E]" size={18} />
                      <h2 className="font-display text-3xl uppercase tracking-tight text-[#2B2721]">
                        Vintage & Classic Motoring
                      </h2>
                    </div>
                    <button onClick={() => handleCategorySelect("Classic")} className="text-[12px] font-mono font-bold uppercase tracking-wider text-[#2B2721] hover:text-[#C8102E] hover:underline flex items-center gap-1">
                      Heritage Archives <ArrowRight size={14} />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {classicArticles.map((art) => (
                      <div key={art._id} className="border border-[#E6DFD5] rounded-2xl bg-white overflow-hidden hover:border-[#C8102E] hover:shadow-lg transition-all duration-300">
                        <div className="relative aspect-[16/10] w-full">
                          <Link href={`/articles/${art.slug}`} className="block w-full h-full relative">
                            <Image
                              src={art.coverImage}
                              alt={art.title}
                              fill
                              sizes="(max-width: 768px) 100vw, 33vw"
                              className="object-cover filter sepia-[15%]"
                            />
                          </Link>
                        </div>
                        <div className="p-5">
                          <span className="font-mono text-[10px] text-[#A67C52] font-bold uppercase tracking-wider block mb-2">
                            Motoring Legend
                          </span>
                          <Link href={`/articles/${art.slug}`}>
                            <h3 className="font-body font-bold text-lg text-[#2B2721] hover:text-[#C8102E] transition-colors leading-snug line-clamp-2 mb-3">
                              {art.title}
                            </h3>
                          </Link>
                          <p className="font-body text-[13px] text-[#6E6457] line-clamp-2 mb-4 leading-relaxed">
                            {art.excerpt}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* 6. Motorsport Section */}
            {motorsportArticles.length > 0 && (
              <section className="py-16 bg-white">
                <div className="container-site">
                  <div className="flex items-center justify-between mb-10">
                    <div className="flex items-center gap-2">
                      <Disc className="text-[#C8102E]" size={20} />
                      <h2 className="font-display text-3xl uppercase tracking-tight text-[#1A1A1A]">
                        Track & Motorsport
                      </h2>
                    </div>
                    <button onClick={() => handleCategorySelect("Motorsport")} className="text-[12px] font-mono font-bold uppercase tracking-wider text-black hover:text-[#C8102E] hover:underline flex items-center gap-1">
                      Track Events <ArrowRight size={14} />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {motorsportArticles.map((art) => (
                      <ArticleCard key={art._id} article={art} />
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* 7. Double Column News & Reviews List Block */}
            <section className="py-16 bg-[#F8F8F8] border-t border-[#EBEBEB]">
              <div className="container-site">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                  {/* Reviews List */}
                  <div>
                    <h3 className="font-display text-2xl uppercase tracking-tight text-[#1A1A1A] border-b-2 border-black pb-3 mb-6">
                      Latest Road Tests & Reviews
                    </h3>
                    <div className="flex flex-col gap-4">
                      {reviewArticles.map((art) => (
                        <Link key={art._id} href={`/articles/${art.slug}`} className="flex gap-4 p-3 bg-white border border-[#EBEBEB] rounded-xl hover:border-[#C8102E] transition-all group">
                          <div className="relative w-20 h-20 rounded-lg overflow-hidden shrink-0">
                            <Image src={art.coverImage} alt={art.title} fill className="object-cover" />
                          </div>
                          <div>
                            <span className="font-mono text-[9px] text-[#C8102E] font-bold uppercase block mb-1">
                              Road Test
                            </span>
                            <h4 className="font-body font-bold text-[14px] text-black leading-snug group-hover:text-[#C8102E] transition-colors line-clamp-2">
                              {art.title}
                            </h4>
                            <span className="text-[11px] font-mono text-black/40 block mt-1">{art.readTime} min read</span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* News List */}
                  <div>
                    <h3 className="font-display text-2xl uppercase tracking-tight text-[#1A1A1A] border-b-2 border-black pb-3 mb-6">
                      Automotive News Gazette
                    </h3>
                    <div className="flex flex-col gap-4">
                      {newsArticles.map((art) => (
                        <Link key={art._id} href={`/articles/${art.slug}`} className="flex gap-4 p-3 bg-white border border-[#EBEBEB] rounded-xl hover:border-[#C8102E] transition-all group">
                          <div className="relative w-20 h-20 rounded-lg overflow-hidden shrink-0">
                            <Image src={art.coverImage} alt={art.title} fill className="object-cover" />
                          </div>
                          <div>
                            <span className="font-mono text-[9px] text-[#C8102E] font-bold uppercase block mb-1">
                              Industry Bulletin
                            </span>
                            <h4 className="font-body font-bold text-[14px] text-black leading-snug group-hover:text-[#C8102E] transition-colors line-clamp-2">
                              {art.title}
                            </h4>
                            <span className="text-[11px] font-mono text-black/40 block mt-1">
                              {new Date(art.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {/* Newsletter subscription banner */}
        <section className="py-16 md:py-24 bg-[#1A1A1A] text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-dot-grid opacity-[0.03] z-0" />
          <div className="container-site relative z-10 max-w-4xl text-center px-4">
            <span className="font-mono text-[10px] text-[#C8102E] tracking-[0.25em] font-bold uppercase block mb-3">
              Join Our Community
            </span>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl uppercase leading-none mb-6">
              Subscribe to the Auto Indian <span className="text-[#C8102E]">Gazette</span>
            </h2>
            <p className="font-body text-[14px] md:text-[16px] text-white/60 max-w-lg mx-auto leading-relaxed mb-8">
              We send out weekly updates, track test video links, automotive events invitations, and early alerts for collector cars values. No spam, ever.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Subscribed successfully!");
              }}
              className="w-full max-w-md mx-auto flex flex-col sm:flex-row gap-3"
            >
              <input
                type="email"
                placeholder="Enter your email address"
                required
                className="w-full bg-white/10 border border-white/20 rounded-lg py-3 px-4 text-white text-[14px] focus:outline-none focus:border-[#C8102E] focus:bg-white/15 transition-all"
              />
              <button
                type="submit"
                className="bg-[#C8102E] hover:bg-[#9E0C22] text-white font-body text-[13px] font-bold uppercase tracking-widest px-6 py-3 rounded-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Subscribe</span>
                <ArrowRight size={14} />
              </button>
            </form>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
