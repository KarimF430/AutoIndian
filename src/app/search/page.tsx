"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import NavBar from "@/components/layout/NavBar";
import Footer from "@/components/layout/Footer";
import ArticleCard from "@/components/ui/ArticleCard";
import { Article } from "@/data/articles";
import { Search } from "lucide-react";

const suggestedCategories = [
  { name: "Electric", href: "/category/electric" },
  { name: "Supercars", href: "/category/supercars" },
  { name: "SUV & Trucks", href: "/category/suv-trucks" },
  { name: "Classic", href: "/category/classic" },
];

export default function SearchPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialQuery = searchParams ? searchParams.get("q") || "" : "";

  const [query, setQuery] = useState(initialQuery);
  const [searchTerm, setSearchTerm] = useState(initialQuery);
  const [results, setResults] = useState<Article[]>([]);
  const [loading, setLoading] = useState(false);

  // Sync state if URL query changes (e.g. user clicked on a link elsewhere)
  useEffect(() => {
    setQuery(initialQuery);
    setSearchTerm(initialQuery);
  }, [initialQuery]);

  // Debounce search input (300ms)
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      setSearchTerm(query);
    }, 300);

    return () => clearTimeout(delayDebounce);
  }, [query]);

  // Fetch results when search term changes
  useEffect(() => {
    // If search term is empty, clear results
    if (!searchTerm.trim()) {
      setResults([]);
      setLoading(false);
      return;
    }

    async function fetchResults() {
      setLoading(true);
      try {
        const res = await fetch(`/api/articles/search?q=${encodeURIComponent(searchTerm)}`);
        if (res.ok) {
          const data = await res.json();
          setResults(data);
        }
      } catch (err) {
        console.error("Failed to fetch search results", err);
      } finally {
        setLoading(false);
      }

      // Sync url parameter for bookmarking/sharing
      const params = new URLSearchParams();
      params.set("q", searchTerm);
      router.replace(`/search?${params.toString()}`);
    }

    fetchResults();
  }, [searchTerm, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchTerm(query);
  };

  return (
    <>
      <NavBar />
      <main id="main-content" className="bg-[#F8F8F8] min-h-[80vh] pt-28 pb-16 md:pt-36">
        <div className="container-site">
          
          {/* Header & Large Search Form */}
          <div className="max-w-2xl mx-auto text-center mb-10">
            <span className="font-mono text-[10px] text-[#C8102E] tracking-[0.25em] font-bold uppercase block mb-1">
              Search Database
            </span>
            <h1 className="font-display text-4xl sm:text-5xl text-[#1A1A1A] mb-6 uppercase tracking-wide">
              FIND YOUR DRIVE
            </h1>

            <form
              onSubmit={handleSubmit}
              className="bg-white border border-[#EBEBEB] p-2 rounded-xl flex items-center shadow-sm focus-within:border-[#C8102E] transition-all"
            >
              <div className="pl-3 text-black/40">
                <Search size={18} />
              </div>
              <input
                type="text"
                placeholder="Search by title, category, tags, or specs..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full bg-transparent border-none py-2 px-3 text-black placeholder-black/30 focus:outline-none text-[14px] md:text-[15px] font-body"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="px-2 text-black/40 hover:text-black text-[13px] font-body cursor-pointer"
                >
                  Clear
                </button>
              )}
            </form>
          </div>

          {/* Results Grid */}
          <div className="max-w-6xl mx-auto">
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#C8102E]" />
              </div>
            ) : results.length > 0 ? (
              <div>
                <p className="font-body text-[13px] text-[#777] font-semibold mb-6">
                  Found {results.length} {results.length === 1 ? "result" : "results"} for &ldquo;{searchTerm}&rdquo;
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {results.map((article, idx) => (
                    <ArticleCard
                      key={article._id}
                      article={article}
                      index={idx}
                      searchQuery={searchTerm}
                    />
                  ))}
                </div>
              </div>
            ) : searchTerm ? (
              /* No-results State */
              <div className="text-center py-16 bg-white border border-[#EBEBEB] rounded-2xl p-6 max-w-xl mx-auto shadow-sm">
                <p className="font-body text-black/60 text-[15px] mb-6">
                  No articles matched &ldquo;{searchTerm}&rdquo;. Try using different keywords or explore suggested categories.
                </p>
                <h3 className="font-body font-bold text-xs uppercase tracking-widest text-black/40 mb-3">
                  Suggested Categories
                </h3>
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  {suggestedCategories.map((cat) => (
                    <Link
                      key={cat.name}
                      href={cat.href}
                      className="font-body text-[11px] font-bold uppercase tracking-wider bg-[#F8F8F8] border border-[#EBEBEB] text-[#555] hover:border-[#C8102E] hover:text-[#C8102E] px-4 py-2 rounded-lg transition-all"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              /* Initial/Empty State */
              <div className="text-center py-16 bg-white border border-[#EBEBEB] rounded-2xl p-6 max-w-xl mx-auto shadow-sm">
                <p className="font-body text-black/50 text-[14px]">
                  Type in the search bar above to look through our article archives.
                </p>
              </div>
            )}
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
}
