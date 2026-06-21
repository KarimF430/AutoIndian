"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import CategoryBadge from "./CategoryBadge";
import { Article } from "@/data/articles";
import { Eye, Clock } from "lucide-react";

interface ArticleCardProps {
  article: Article;
  index?: number;
  searchQuery?: string;
}

export default function ArticleCard({ article, index = 0, searchQuery }: ArticleCardProps) {
  const shouldReduceMotion = useReducedMotion();

  const formattedDate = new Date(article.publishedAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const highlightText = (text: string, highlight?: string) => {
    if (!highlight || !highlight.trim()) return text;
    const regex = new RegExp(`(${highlight.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')})`, "gi");
    const parts = text.split(regex);
    return (
      <>
        {parts.map((part, i) =>
          regex.test(part) ? (
            <mark key={i} className="bg-[#C8102E]/10 text-[#C8102E] px-0.5 rounded font-bold">{part}</mark>
          ) : (
            part
          )
        )}
      </>
    );
  };

  const cardVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.5,
        ease: "easeOut" as const,
        delay: shouldReduceMotion ? 0 : index * 0.1,
      },
    },
  };

  return (
    <motion.article
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      className="card flex flex-col h-full group bg-white border border-[#EBEBEB] rounded-2xl overflow-hidden hover:border-[#C8102E] hover:shadow-[0_12px_40px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 cursor-pointer"
    >
      <div className="relative overflow-hidden aspect-[16/10] bg-gray-100">
        <Link href={`/articles/${article.slug}`} className="block w-full h-full relative">
          <Image
            src={article.coverImage}
            alt={article.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {/* Animated Hover Context Overlay - Desktop Only */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent hidden md:flex flex-col justify-end p-5 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 z-10">
            <span className="font-mono text-[9px] text-[#C8102E] tracking-widest font-bold uppercase mb-1">
              Quick Preview
            </span>
            <p className="font-body text-[13px] text-white/90 leading-relaxed line-clamp-3 mb-2 font-light">
              {article.excerpt}
            </p>
            <div className="flex items-center gap-3 text-white/50 text-[10px] font-mono">
              <span>{article.readTime} min read</span>
              <span>•</span>
              <span>{article.viewCount.toLocaleString()} views</span>
            </div>
          </div>
        </Link>
        <div className="absolute top-4 left-4 z-20">
          <CategoryBadge category={article.category} />
        </div>
      </div>

      <div className="flex flex-col flex-grow p-5 md:p-6 justify-between">
        <div>
          <div className="flex items-center justify-between text-black/40 text-[11px] font-mono mb-3">
            <span>{formattedDate}</span>
            <span className="md:hidden font-mono">{article.viewCount.toLocaleString()} views</span>
          </div>

          <Link href={`/articles/${article.slug}`} className="block group-hover:text-[#C8102E] transition-colors duration-200">
            <h3 className="font-body font-bold text-lg md:text-xl text-[#1A1A1A] leading-snug group-hover:text-[#C8102E] transition-colors duration-200 line-clamp-2">
              {highlightText(article.title, searchQuery)}
            </h3>
          </Link>

          {/* Excerpt Fallback for Mobile Viewports */}
          <p className="font-body text-[13px] text-[#555] leading-relaxed mt-2.5 block md:hidden line-clamp-3">
            {highlightText(article.excerpt, searchQuery)}
          </p>
        </div>

        <div className="pt-4 border-t border-[#EBEBEB] flex items-center justify-between mt-4">
          <Link href={`/authors/${article.author.slug}`} className="flex items-center gap-3 group/author">
            <div className="relative w-8 h-8 rounded-full overflow-hidden bg-gray-100 border border-[#EBEBEB]">
              <Image
                src={article.author.avatar}
                alt={article.author.name}
                fill
                sizes="32px"
                className="object-cover"
              />
            </div>
            <span className="font-body font-medium text-[13px] text-[#1A1A1A] group-hover/author:text-[#C8102E] transition-colors duration-200">
              {article.author.name}
            </span>
          </Link>

          <div className="flex items-center gap-1.5 text-black/50 text-[12px] font-mono">
            <Clock size={13} />
            <span>{article.readTime}m read</span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
