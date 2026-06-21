"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import NavBar from "@/components/layout/NavBar";
import Footer from "@/components/layout/Footer";
import MasonryGrid from "@/components/ui/MasonryGrid";
import { Article } from "@/data/articles";

export default function CategoryPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  // Format slug back to display category (e.g. suv-trucks -> SUV & Trucks)
  const getCategoryTitle = (categorySlug: string) => {
    if (!categorySlug) return "";
    if (categorySlug === "suv-trucks") return "SUV & Trucks";
    
    return categorySlug
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  const categoryName = getCategoryTitle(slug);

  useEffect(() => {
    if (!slug) return;

    async function loadCategoryArticles() {
      try {
        const res = await fetch(`/api/articles?category=${encodeURIComponent(categoryName)}`);
        if (res.ok) {
          const data = await res.json();
          setArticles(data);
        }
      } catch (err) {
        console.error("Failed to load category articles", err);
      } finally {
        setLoading(false);
      }
    }

    loadCategoryArticles();
  }, [slug, categoryName]);

  return (
    <>
      <NavBar />
      <main id="main-content">
        
        {/* Category Hero Banner */}
        <section className="relative pt-28 pb-12 md:pt-36 md:pb-16 bg-white border-b border-[#EBEBEB]">
          <div className="container-site max-w-4xl text-center">
            <span className="font-mono text-[10px] text-[#C8102E] tracking-[0.25em] font-bold uppercase block mb-1">
              Category Archive
            </span>
            <h1 className="font-display text-5xl sm:text-6xl text-[#1A1A1A] mb-3 uppercase tracking-tight">
              {categoryName}
            </h1>
            <p className="font-body text-[13px] sm:text-[14px] text-[#777] font-semibold uppercase tracking-wider">
              {articles.length} {articles.length === 1 ? "article" : "articles"} published
            </p>
          </div>
        </section>

        {/* Masonry Grid Section */}
        <section className="py-12 md:py-16 bg-[#F8F8F8] min-h-[50vh]">
          <div className="container-site">
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#C8102E]" />
              </div>
            ) : articles.length > 0 ? (
              <MasonryGrid articles={articles} />
            ) : (
              <div className="text-center py-20 bg-white border border-[#EBEBEB] rounded-2xl">
                <p className="font-body text-[#555] mb-4">No articles found in this category.</p>
                <Link href="/" className="btn-primary">
                  Return to Homepage
                </Link>
              </div>
            )}
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
