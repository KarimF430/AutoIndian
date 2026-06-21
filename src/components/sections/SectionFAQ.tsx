"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What is Auto Indian?",
    answer: "Auto Indian is a premium digital automotive publication covering hypercars, electric vehicles, offroad trucks, classic restoration projects, and global motorsport news."
  },
  {
    question: "How are your track times and telemetry data verified?",
    answer: "All vehicle performance testing is conducted on closed racing circuits by professional drivers using professional VBOX GPS data loggers and diagnostic sensors to ensure absolute accuracy."
  },
  {
    question: "Can I submit my custom car project for a restoration feature?",
    answer: "Absolutely! We love sharing custom builds and garage projects. Reach out to our editorial team or get in touch directly with Priya Sharma in the Classics section."
  },
  {
    question: "How can I subscribe to the print edition or newsletters?",
    answer: "You can sign up for our weekly digital gazette using the newsletter subscription box at the bottom of the page. Announcements regarding special print editions are shared directly with our subscribers."
  }
];

export default function SectionFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-12 md:py-16 bg-white">
      {/* FAQPage JSON-LD for Google rich snippets */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          }),
        }}
      />
      <div className="container-site max-w-3xl mx-auto px-4 md:px-0">
        
        <div className="text-center mb-8 md:mb-10">
          <h2 className="font-display text-[#1A1A1A] leading-[1.1] mb-3" style={{ fontSize: "clamp(1.5rem, 3vw, 2.2rem)" }}>
            Frequently Asked <span className="text-[#C8102E]">Questions</span>
          </h2>
          <p className="font-body text-[#777] text-[14px] md:text-[15px] max-w-lg mx-auto">
            Everything you need to know about our testing standards, custom reviews, and editorial values.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div 
                key={index} 
                className={`border transition-colors duration-300 ${isOpen ? 'border-[#C8102E]/20 bg-white shadow-sm' : 'border-black/5 bg-white hover:border-black/10'}`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-4 md:p-5 text-left focus:outline-none group"
                >
                  <span className={`font-body text-[15px] md:text-[16px] font-medium transition-colors duration-300 ${isOpen ? 'text-[#C8102E]' : 'text-[#1A1A1A] group-hover:text-[#C8102E]'}`}>
                    {faq.question}
                  </span>
                  <div className={`ml-4 flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full bg-[#1A1A1A]/5 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-[#C8102E]/10 text-[#C8102E]' : 'text-[#1A1A1A]'}`}>
                    <ChevronDown size={16} strokeWidth={2} />
                  </div>
                </button>
                
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="p-4 md:p-5 pt-0 font-body text-[13px] md:text-[14px] text-[#666] leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
