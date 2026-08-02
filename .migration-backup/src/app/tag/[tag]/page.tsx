"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import NavBar from "@/components/layout/NavBar";
import Footer from "@/components/layout/Footer";
import MasonryGrid from "@/components/ui/MasonryGrid";
import { Article } from "@/data/articles";

export default function TagPage() {
  const params = useParams();
  const tag = params?.tag as string;

  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  // Decode URI tag for proper display (e.g. %23EV -> #EV)
  const decodedTag = tag ? decodeURIComponent(tag) : "";
  const displayTag = decodedTag.startsWith("#") ? decodedTag : `#${decodedTag}`;

  useEffect(() => {
    if (!decodedTag) return;

    async function loadTagArticles() {
      try {
        // Strip # prefix from URL tag query if it exists
        const cleanTagQuery = decodedTag.startsWith("#") ? decodedTag.substring(1) : decodedTag;
        const res = await fetch(`/api/articles?tag=${encodeURIComponent(cleanTagQuery)}`);
        if (res.ok) {
          const data = await res.json();
          setArticles(data);
        }
      } catch (err) {
        console.error("Failed to load tag articles", err);
      } finally {
        setLoading(false);
      }
    }

    loadTagArticles();
  }, [decodedTag]);

  return (
    <>
      <NavBar />
      <main id="main-content">
        
        {/* Tag Header */}
        <section className="relative pt-28 pb-12 md:pt-36 md:pb-16 bg-white border-b border-[#EBEBEB]">
          <div className="container-site max-w-4xl text-center">
            <span className="font-mono text-[10px] text-[#C8102E] tracking-[0.25em] font-bold uppercase block mb-1">
              Tagged Topics
            </span>
            <h1 className="font-display text-5xl sm:text-6xl text-[#1A1A1A] mb-3 uppercase tracking-tight">
              {displayTag}
            </h1>
            <p className="font-body text-[13px] sm:text-[14px] text-[#777] font-semibold uppercase tracking-wider">
              {articles.length} {articles.length === 1 ? "article" : "articles"} found
            </p>
          </div>
        </section>

        {/* Tag Grid Section */}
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
                <p className="font-body text-[#555] mb-4">No articles found with this tag.</p>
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
