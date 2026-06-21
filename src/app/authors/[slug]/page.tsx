"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import NavBar from "@/components/layout/NavBar";
import Footer from "@/components/layout/Footer";
import MasonryGrid from "@/components/ui/MasonryGrid";
import { Article } from "@/data/articles";
import { Eye, BookOpen } from "lucide-react";

type AuthorProfile = {
  name: string;
  avatar: string;
  slug: string;
  bio: string;
  twitter?: string;
  instagram?: string;
  articleCount: number;
  totalViews: number;
};

export default function AuthorPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const [author, setAuthor] = useState<AuthorProfile | null>(null);
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;

    async function loadAuthorAndArticles() {
      try {
        // Fetch author stats
        const authorRes = await fetch(`/api/authors/${slug}`);
        if (!authorRes.ok) throw new Error("Author not found");
        const authorData = await authorRes.json();
        setAuthor(authorData);

        // Fetch author articles
        const articlesRes = await fetch(`/api/articles?author=${slug}`);
        if (articlesRes.ok) {
          const articlesData = await articlesRes.json();
          setArticles(articlesData);
        }
      } catch (err) {
        console.error("Failed to load author profile", err);
      } finally {
        setLoading(false);
      }
    }

    loadAuthorAndArticles();
  }, [slug]);

  if (loading) {
    return (
      <>
        <NavBar />
        <div className="flex items-center justify-center min-h-[60vh] bg-[#F8F8F8]">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#C8102E]" />
        </div>
        <Footer />
      </>
    );
  }

  if (!author) {
    return (
      <>
        <NavBar />
        <div className="flex flex-col items-center justify-center min-h-[60vh] bg-[#F8F8F8] px-4">
          <h2 className="font-display text-4xl text-[#1A1A1A] mb-4">AUTHOR NOT FOUND</h2>
          <p className="font-body text-[#555] mb-6">The author profile you are looking for does not exist.</p>
          <Link href="/" className="btn-primary">
            Return to Homepage
          </Link>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <NavBar />
      <main id="main-content">
        
        {/* Author Profile Header Section */}
        <section className="pt-28 pb-12 md:pt-36 md:pb-16 bg-white border-b border-[#EBEBEB]">
          <div className="container-site max-w-4xl">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8 text-center md:text-left">
              {/* Large Avatar */}
              <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-[#C8102E] shadow-md flex-shrink-0 bg-gray-50">
                <Image
                  src={author.avatar}
                  alt={author.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Bio & Details */}
              <div className="flex-grow">
                <span className="font-mono text-[10px] text-[#C8102E] tracking-widest font-bold uppercase block mb-1">
                  Journalist Profile
                </span>
                <h1 className="font-display text-4xl sm:text-5xl text-[#1A1A1A] mb-3 uppercase tracking-wide">
                  {author.name}
                </h1>
                <p className="font-body text-[14px] sm:text-[15px] text-[#555] leading-relaxed mb-5 max-w-2xl">
                  {author.bio}
                </p>

                {/* Info Pills & Social Links */}
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                  {/* Total Articles Counter */}
                  <div className="flex items-center gap-1.5 bg-[#F8F8F8] border border-[#EBEBEB] px-3.5 py-1.5 rounded-full font-mono text-[11px] text-[#1A1A1A]">
                    <BookOpen size={13} className="text-[#C8102E]" />
                    <span>{author.articleCount} Articles</span>
                  </div>

                  {/* Total views Counter */}
                  <div className="flex items-center gap-1.5 bg-[#F8F8F8] border border-[#EBEBEB] px-3.5 py-1.5 rounded-full font-mono text-[11px] text-[#1A1A1A]">
                    <Eye size={13} className="text-[#C8102E]" />
                    <span>{author.totalViews.toLocaleString()} Total Views</span>
                  </div>

                  {/* Twitter / X */}
                  {author.twitter && (
                    <a
                      href={`https://twitter.com/${author.twitter}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-full border border-black/5 hover:border-[#C8102E] hover:text-[#C8102E] text-black/60 transition-colors"
                      title={`@${author.twitter} on Twitter/X`}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4.01c-1 .49-1.98.68-3 .99-1.12-1.27-2.74-1.25-4.04-.27-1.3 1-1.6 2.8-1.04 4.31-4.32-.23-8.15-2.29-10.7-5.83-.8 1.4-.42 3.12.83 4.16-.86-.02-1.68-.25-2.4-.66v.05c0 2.5 1.76 4.67 4.19 5.2-.44.12-.9.18-1.37.18-.34 0-.68-.03-1.02-.1.6 2.08 2.56 3.6 4.78 3.64-1.8 1.4-4.08 2.22-6.49 2.22-.44 0-.88-.03-1.31-.08 2.3 1.47 5.03 2.33 7.91 2.33 9.4 0 14.54-7.78 14.54-14.54v-.66c1.02-.74 1.9-1.66 2.58-2.72z" /></svg>
                    </a>
                  )}

                  {/* Instagram */}
                  {author.instagram && (
                    <a
                      href={`https://instagram.com/${author.instagram}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-full border border-black/5 hover:border-[#C8102E] hover:text-[#C8102E] text-black/60 transition-colors"
                      title={`@${author.instagram} on Instagram`}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Masonry grid of author articles */}
        <section className="py-12 md:py-16 bg-[#F8F8F8]">
          <div className="container-site">
            <h2 className="font-display text-2xl md:text-3xl text-[#1A1A1A] uppercase mb-8 tracking-wide">
              Published Work By {author.name.split(" ")[0]}
            </h2>

            {articles.length > 0 ? (
              <MasonryGrid articles={articles} />
            ) : (
              <div className="text-center py-20 bg-white border border-[#EBEBEB] rounded-2xl">
                <p className="font-body text-[#555]">No articles published by this author yet.</p>
              </div>
            )}
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
