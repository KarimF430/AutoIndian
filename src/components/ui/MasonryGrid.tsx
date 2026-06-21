"use client";

import { Article } from "@/data/articles";
import ArticleCard from "./ArticleCard";
import { motion, useReducedMotion } from "framer-motion";

interface MasonryGridProps {
  articles: Article[];
}

export default function MasonryGrid({ articles }: MasonryGridProps) {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.1,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      className="columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:_balance] w-full"
    >
      {articles.map((article, index) => (
        <div key={article._id} className="break-inside-avoid mb-6">
          <ArticleCard article={article} index={index} />
        </div>
      ))}
    </motion.div>
  );
}
