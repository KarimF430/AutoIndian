"use client";

import { useState } from "react";
import { Author, Article } from "@/data/articles";
import Link from "next/link";
import Image from "next/image";
import { Plus, Check, Mail, ExternalLink } from "lucide-react";

interface AuthorBioSectionProps {
  author: Author;
  relatedArticles: Omit<Article, "comments">[];
}

export default function AuthorBioSection({ author, relatedArticles }: AuthorBioSectionProps) {
  const [isFollowing, setIsFollowing] = useState(false);

  return (
    <div className="max-w-[720px] mx-auto border border-[#EBEBEB] rounded-2xl p-6 md:p-8 bg-[#FDFDFD] shadow-[0_8px_30px_rgba(0,0,0,0.02)] my-12">
      <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
        {/* Author Avatar */}
        <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-[#C8102E] shrink-0 bg-[#F8F8F8]">
          <Image
            src={author.avatar}
            alt={author.name}
            fill
            sizes="80px"
            className="object-cover"
          />
        </div>

        {/* Info Column */}
        <div className="flex-grow">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-2">
            <div>
              <span className="font-mono text-[9px] text-[#C8102E] tracking-widest font-bold uppercase block mb-0.5">
                Staff Journalist
              </span>
              <h3 className="font-display text-xl sm:text-2xl text-[#1A1A1A] leading-tight uppercase">
                {author.name}
              </h3>
            </div>

            {/* Follow Button */}
            <button
              onClick={() => setIsFollowing(!isFollowing)}
              className={`flex items-center gap-1 text-[11px] font-bold px-4 py-2 rounded-lg transition-all duration-200 uppercase tracking-wider cursor-pointer font-mono ${
                isFollowing
                  ? "bg-black/5 text-[#555] hover:bg-black/10 border border-black/10"
                  : "bg-black text-white hover:bg-[#C8102E] shadow-sm"
              }`}
            >
              {isFollowing ? (
                <>
                  <Check size={12} strokeWidth={3} />
                  <span>Following</span>
                </>
              ) : (
                <>
                  <Plus size={12} strokeWidth={3} />
                  <span>Follow Author</span>
                </>
              )}
            </button>
          </div>

          <p className="font-body text-[14px] text-[#555] leading-relaxed mb-4">
            {author.bio}
          </p>

          {/* Socials / Links */}
          <div className="flex flex-wrap gap-4 text-[12px] font-mono">
            {author.twitter && (
              <a
                href={`https://twitter.com/${author.twitter}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-black/60 hover:text-[#C8102E] flex items-center gap-1.5 transition-colors"
              >
                <span>@{author.twitter}</span>
                <ExternalLink size={11} />
              </a>
            )}
            {author.instagram && (
              <a
                href={`https://instagram.com/${author.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-black/60 hover:text-[#C8102E] flex items-center gap-1.5 transition-colors"
              >
                <span>@{author.instagram}</span>
                <ExternalLink size={11} />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Author's other writing snippet */}
      {relatedArticles.length > 0 && (
        <div className="mt-8 pt-6 border-t border-[#EBEBEB]">
          <span className="font-mono text-[10px] text-black/40 tracking-wider font-bold uppercase block mb-3">
            More from {author.name}
          </span>
          <div className="flex flex-col gap-2">
            {relatedArticles.slice(0, 2).map((art) => (
              <Link
                key={art._id}
                href={`/articles/${art.slug}`}
                className="group flex justify-between items-center text-[13px] font-body text-black/75 hover:text-[#C8102E] transition-colors py-1.5 border-b border-black/[0.03] last:border-0"
              >
                <span className="font-medium line-clamp-1">{art.title}</span>
                <span className="text-[11px] font-mono text-black/35 shrink-0 group-hover:text-[#C8102E] transition-colors ml-4">
                  {new Date(art.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
