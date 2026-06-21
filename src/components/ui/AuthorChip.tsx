"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Author } from "@/data/articles";
import { Plus, Check } from "lucide-react";

interface AuthorChipProps {
  author: Author;
}

export default function AuthorChip({ author }: AuthorChipProps) {
  const [isFollowing, setIsFollowing] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-40 hidden md:flex items-center gap-3 bg-white/95 backdrop-blur-md border border-black/10 shadow-[0_8px_30px_rgba(0,0,0,0.12)] p-2.5 pl-4 rounded-full transition-all duration-300 hover:border-[#C8102E]">
      <Link href={`/authors/${author.slug}`} className="flex items-center gap-2.5">
        <div className="relative w-8 h-8 rounded-full overflow-hidden border border-[#EBEBEB]">
          <Image
            src={author.avatar}
            alt={author.name}
            fill
            sizes="32px"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col">
          <span className="font-body text-[11px] text-[#777] leading-none mb-0.5 uppercase tracking-wider font-semibold">Written By</span>
          <span className="font-body text-[13px] font-bold text-[#1A1A1A] hover:text-[#C8102E] transition-colors duration-200">
            {author.name}
          </span>
        </div>
      </Link>

      <button
        onClick={() => setIsFollowing(!isFollowing)}
        className={`flex items-center gap-1 text-[11px] font-bold px-3 py-1.5 rounded-full transition-all duration-200 uppercase tracking-wider cursor-pointer ${
          isFollowing
            ? "bg-black/5 text-[#555] hover:bg-black/10"
            : "bg-[#C8102E] text-white hover:bg-[#9E0C22] shadow-[0_2px_8px_rgba(200,16,46,0.2)]"
        }`}
      >
        {isFollowing ? (
          <>
            <Check size={11} strokeWidth={3} />
            <span>Following</span>
          </>
        ) : (
          <>
            <Plus size={11} strokeWidth={3} />
            <span>Follow</span>
          </>
        )}
      </button>
    </div>
  );
}
