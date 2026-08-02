"use client";

import { useState, useEffect } from "react";
import NavBar from "@/components/layout/NavBar";
import Footer from "@/components/layout/Footer";
import ArticleCard from "@/components/ui/ArticleCard";
import { Article } from "@/data/articles";

export default function TrendingPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [timeFilter, setTimeFilter] = useState<"today" | "week" | "month">("week");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadTrendingArticles() {
      setLoading(true);
      try {
        const res = await fetch("/api/articles");
        if (res.ok) {
          const data = await res.json();
          // Sort by viewCount descending
          const sorted = (data as Article[]).sort((a, b) => b.viewCount - a.viewCount);

          // Simulate slight sorting variations for different time filters to feel realistic
          let adjusted = [...sorted];
          if (timeFilter === "today") {
            // Swap some items to simulate today's trending
            if (adjusted.length > 2) {
              const temp = adjusted[0];
              adjusted[0] = adjusted[2];
              adjusted[2] = temp;
            }
          } else if (timeFilter === "month") {
            if (adjusted.length > 3) {
              const temp = adjusted[1];
              adjusted[1] = adjusted[3];
              adjusted[3] = temp;
            }
          }

          setArticles(adjusted);
        }
      } catch (err) {
        console.error("Failed to load trending articles", err);
      } finally {
        setLoading(false);
      }
    }

    loadTrendingArticles();
  }, [timeFilter]);

  return (
    <>
      <NavBar />
      <main id="main-content" className="bg-[#F8F8F8] min-h-[85vh] pt-28 pb-16 md:pt-36">
        <div className="container-site">
          
          {/* Header & Filter Selectors */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-black/5">
            <div>
              <span className="font-mono text-[10px] text-[#C8102E] tracking-[0.25em] font-bold uppercase block mb-1">
                Popularity Metrics
              </span>
              <h1 className="font-display text-4xl sm:text-5xl text-[#1A1A1A] uppercase tracking-wide">
                TRENDING CHARTS
              </h1>
            </div>

            {/* Time Filter Tabs */}
            <div className="flex items-center gap-1 bg-white border border-[#EBEBEB] p-1.5 rounded-xl self-start md:self-auto">
              {(["today", "week", "month"] as const).map((filter) => (
                <button
                  key={filter}
                  onClick={() => setTimeFilter(filter)}
                  className={`font-body text-[11px] font-bold uppercase tracking-wider px-4 py-2 rounded-lg transition-all duration-200 cursor-pointer ${
                    timeFilter === filter
                      ? "bg-[#C8102E] text-white shadow-sm"
                      : "text-black/60 hover:text-black hover:bg-black/5"
                  }`}
                >
                  {filter === "today" ? "Today" : filter === "week" ? "This Week" : "This Month"}
                </button>
              ))}
            </div>
          </div>

          {/* Leaderboard / Ranking Grid */}
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#C8102E]" />
            </div>
          ) : articles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map((article, idx) => (
                <div key={article._id} className="relative flex flex-col">
                  {/* Overlapping Ranking Badge */}
                  <div className="absolute top-4 right-4 z-20 bg-black text-white font-mono text-[18px] font-extrabold w-9 h-9 flex items-center justify-center rounded-full border border-white/20 shadow-md">
                    #{idx + 1}
                  </div>
                  <ArticleCard article={article} index={idx} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white border border-[#EBEBEB] rounded-2xl">
              <p className="font-body text-[#555]">No articles found.</p>
            </div>
          )}

        </div>
      </main>
      <Footer />
    </>
  );
}
