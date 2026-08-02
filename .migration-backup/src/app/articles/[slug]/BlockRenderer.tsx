"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ContentBlock } from "@/data/articles";
import { Gauge } from "lucide-react";

interface BlockRendererProps {
  blocks: ContentBlock[];
}

export default function BlockRenderer({ blocks }: BlockRendererProps) {
  const shouldReduceMotion = useReducedMotion();

  const animationVariants: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: shouldReduceMotion ? 0 : 0.6 },
    },
  };

  return (
    <div className="flex flex-col">
      {blocks.map((block, idx) => {
        switch (block.type) {
          case "text":
            return (
              <motion.p
                key={idx}
                variants={animationVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                className="font-body text-[16px] sm:text-[18px] text-black/80 leading-[1.8] max-w-[720px] mx-auto mb-6 px-4 sm:px-0"
              >
                {block.content}
              </motion.p>
            );

          case "image":
            return (
              <motion.div
                key={idx}
                variants={animationVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                className={`my-8 mx-auto w-full px-4 sm:px-0 ${
                  block.fullWidth ? "max-w-5xl" : "max-w-[720px]"
                }`}
              >
                <div className="relative aspect-[16/10] bg-gray-50 border border-black/5 rounded-2xl overflow-hidden shadow-sm">
                  <Image
                    src={block.src}
                    alt={block.caption || "Article Image"}
                    fill
                    sizes="(max-width: 1024px) 100vw, 1200px"
                    className="object-cover"
                  />
                </div>
                {block.caption && (
                  <p className="font-body text-[12px] text-black/50 text-center mt-3 italic">
                    {block.caption}
                  </p>
                )}
              </motion.div>
            );

          case "gallery":
            return (
              <motion.div
                key={idx}
                variants={animationVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                className="my-8 overflow-hidden w-full"
              >
                <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
                  {block.images.map((imgSrc, imgIdx) => (
                    <div
                      key={imgIdx}
                      className="flex-shrink-0 w-[260px] sm:w-[320px] aspect-[4/3] relative bg-gray-50 border border-black/5 rounded-xl overflow-hidden shadow-sm"
                    >
                      <Image
                        src={imgSrc}
                        alt={`Gallery Image ${imgIdx + 1}`}
                        fill
                        sizes="320px"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
                <p className="font-body text-[11px] text-black/40 text-center uppercase tracking-widest mt-2">
                  ← Swipe to view gallery →
                </p>
              </motion.div>
            );

          case "video":
            return (
              <motion.div
                key={idx}
                variants={animationVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                className="my-8 max-w-3xl mx-auto w-full px-4 sm:px-0"
              >
                <div className="aspect-video w-full rounded-2xl overflow-hidden shadow-lg border border-black/10 bg-black relative">
                  {block.src.includes("youtube.com") || block.src.includes("embed") ? (
                    <iframe
                      src={block.src}
                      title="Video block player"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                    />
                  ) : (
                    <video src={block.src} controls className="w-full h-full object-cover" />
                  )}
                </div>
              </motion.div>
            );

          case "quote":
            return (
              <motion.blockquote
                key={idx}
                variants={animationVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                className="max-w-[720px] mx-auto border-l-[3px] border-[#C8102E] pl-6 my-10"
              >
                <p className="font-body italic text-xl sm:text-2xl text-[#1A1A1A] leading-relaxed mb-3">
                  “{block.text}”
                </p>
                {block.attribution && (
                  <cite className="font-body not-italic text-[12px] font-bold uppercase tracking-wider text-black/50">
                    — {block.attribution}
                  </cite>
                )}
              </motion.blockquote>
            );

          case "specs-table":
            return (
              <motion.div
                key={idx}
                variants={animationVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                className="max-w-[720px] mx-auto my-10 bg-[#F8F8F8] border border-[#EBEBEB] rounded-2xl p-6 md:p-8"
              >
                <div className="flex items-center gap-2 mb-6 pb-4 border-b border-black/5">
                  <Gauge className="text-[#C8102E]" size={20} />
                  <h4 className="font-body font-bold text-sm uppercase tracking-wider text-[#1A1A1A]">
                    Technical Specifications
                  </h4>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                  {block.specs.map((spec, specIdx) => (
                    <div
                      key={specIdx}
                      className="flex flex-col pb-2 border-b border-black/5"
                    >
                      <span className="font-body text-[11px] text-black/40 uppercase tracking-widest font-semibold">
                        {spec.label}
                      </span>
                      <span className="font-body text-[14px] font-bold text-[#1A1A1A] mt-0.5">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );

          case "animation":
            return (
              <motion.div
                key={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-20px" }}
                className="my-12 py-10 max-w-[720px] mx-auto text-center border-t border-b border-black/5 overflow-hidden"
              >
                <motion.div
                  animate={
                    shouldReduceMotion
                      ? {}
                      : {
                          scale: [1, 1.02, 1],
                          borderColor: ["rgba(200,16,46,0.1)", "rgba(200,16,46,0.5)", "rgba(200,16,46,0.1)"],
                        }
                  }
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  className="p-6 md:p-8 border border-[#C8102E]/20 bg-[#FFF0F2]/10 rounded-2xl flex flex-col items-center justify-center"
                >
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="w-12 h-12 rounded-full bg-[#C8102E]/10 flex items-center justify-center mb-4 text-[#C8102E]"
                  >
                    <Gauge size={24} />
                  </motion.div>
                  <motion.h5
                    initial={{ y: 10, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.4 }}
                    className="font-display text-2xl text-[#1A1A1A] tracking-wide mb-2"
                  >
                    AUTO INDIAN TECH-LAB APPROVED
                  </motion.h5>
                  <motion.p
                    initial={{ y: 10, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.4 }}
                    className="font-body text-[13px] text-[#555] max-w-md"
                  >
                    Performance dynamics and telemetry measurements are verified using proprietary vbox GPS trackers on closed racing circuits.
                  </motion.p>
                </motion.div>
              </motion.div>
            );

          default:
            return null;
        }
      })}
    </div>
  );
}
