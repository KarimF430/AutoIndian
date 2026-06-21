"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Search, ChevronDown, Menu, X } from "lucide-react";

const categories = [
  { label: "Electric", href: "/category/electric" },
  { label: "Supercars", href: "/category/supercars" },
  { label: "SUV & Trucks", href: "/category/suv-trucks" },
  { label: "Classic", href: "/category/classic" },
  { label: "Motorsport", href: "/category/motorsport" },
  { label: "Reviews", href: "/category/reviews" },
  { label: "News", href: "/category/news" },
];

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);

  // We use transparent navbar on Home page (/) and Article page (/articles/[slug]) when not scrolled
  const isHeroPage = pathname === "/" || pathname.startsWith("/articles/");
  const useWhiteText = !scrolled && !isOpen && isHeroPage;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleLinkClick = () => {
    setIsOpen(false);
    setIsDropdownOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled || isOpen
            ? "bg-white/95 backdrop-blur-xl shadow-[0_1px_3px_rgba(0,0,0,0.05)] border-b border-black/5"
            : "bg-transparent"
        }`}
      >
        <div className="container-site h-16 md:h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="z-50 relative flex items-center" onClick={handleLinkClick}>
            <Image
              src="/logo-1.png"
              alt="Auto Indian"
              width={200}
              height={48}
              className={`object-contain h-12 md:h-[58px] w-auto transition-all duration-300 ${
                useWhiteText ? "brightness-0 invert" : ""
              }`}
              priority
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            <Link
              href="/"
              onClick={handleLinkClick}
              className={`font-body text-[14px] font-bold uppercase tracking-wider transition-colors relative py-1 ${
                useWhiteText ? "text-white/80 hover:text-white" : "text-black/60 hover:text-black"
              } ${pathname === "/" ? (useWhiteText ? "!text-white" : "!text-black") : ""}`}
            >
              Home
            </Link>

            {/* Categories Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className={`flex items-center gap-1 font-body text-[14px] font-bold uppercase tracking-wider transition-colors relative py-1 cursor-pointer ${
                  useWhiteText ? "text-white/80 hover:text-white" : "text-black/60 hover:text-black"
                } ${pathname.startsWith("/category/") ? (useWhiteText ? "!text-white" : "!text-black") : ""}`}
              >
                <span>Categories</span>
                <ChevronDown size={14} className={`transition-transform duration-200 ${isDropdownOpen ? "rotate-180" : ""}`} />
              </button>

              {/* Dropdown Box */}
              <div
                className={`absolute left-0 mt-2 w-48 bg-white border border-black/5 rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] py-2 transition-all duration-300 origin-top ${
                  isDropdownOpen
                    ? "opacity-100 scale-y-100 pointer-events-auto"
                    : "opacity-0 scale-y-95 pointer-events-none"
                }`}
              >
                {categories.map((cat) => (
                  <Link
                    key={cat.label}
                    href={cat.href}
                    onClick={handleLinkClick}
                    className="block px-4 py-2 text-[13px] font-semibold text-black/70 hover:text-[#C8102E] hover:bg-black/5 transition-colors duration-200"
                  >
                    {cat.label}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/trending"
              onClick={handleLinkClick}
              className={`font-body text-[14px] font-bold uppercase tracking-wider transition-colors relative py-1 ${
                useWhiteText ? "text-white/80 hover:text-white" : "text-black/60 hover:text-black"
              } ${pathname === "/trending" ? (useWhiteText ? "!text-white" : "!text-black") : ""}`}
            >
              Trending
            </Link>

            <Link
              href="/about"
              onClick={handleLinkClick}
              className={`font-body text-[14px] font-bold uppercase tracking-wider transition-colors relative py-1 ${
                useWhiteText ? "text-white/80 hover:text-white" : "text-black/60 hover:text-black"
              } ${pathname === "/about" ? (useWhiteText ? "!text-white" : "!text-black") : ""}`}
            >
              About
            </Link>

            {/* Search Icon */}
            <Link
              href="/search"
              aria-label="Search"
              onClick={handleLinkClick}
              className={`p-1.5 rounded-full transition-colors ${
                useWhiteText ? "text-white/80 hover:text-white hover:bg-white/10" : "text-black/60 hover:text-black hover:bg-black/5"
              }`}
            >
              <Search size={18} />
            </Link>

            {/* Subscribe CTA */}
            <Link
              href="#subscribe-section"
              className={`font-body text-[12px] font-bold uppercase tracking-widest px-5 py-2.5 rounded-lg transition-all duration-300 ${
                useWhiteText
                  ? "border-2 border-white text-white hover:bg-white hover:text-black"
                  : "bg-[#C8102E] text-white hover:bg-[#9E0C22] shadow-[0_4px_12px_rgba(200,16,46,0.25)]"
              }`}
            >
              Subscribe
            </Link>
          </nav>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-3 z-50 relative">
            <Link
              href="/search"
              aria-label="Search"
              onClick={handleLinkClick}
              className={`p-2 rounded-lg transition-colors ${useWhiteText ? "text-white" : "text-black"}`}
            >
              <Search size={20} />
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg transition-colors ${useWhiteText ? "text-white" : "text-black"}`}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-white z-40 transition-all duration-400 ease-in-out md:hidden flex flex-col ${
          isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <div className="container-site flex flex-col h-full pt-24 pb-8 justify-between overflow-y-auto">
          {/* Mobile Links */}
          <nav className="flex flex-col gap-2">
            <Link
              href="/"
              onClick={handleLinkClick}
              className="flex items-center justify-between py-4 border-b border-black/5 group"
            >
              <span className="font-display text-4xl text-[#1A1A1A] group-hover:text-[#C8102E] transition-colors uppercase">
                Home
              </span>
            </Link>

            {/* Mobile Categories Accordion List */}
            <div className="flex flex-col border-b border-black/5 py-4">
              <span className="font-display text-4xl text-[#1A1A1A] uppercase mb-3">
                Categories
              </span>
              <div className="grid grid-cols-2 gap-2 pl-2">
                {categories.map((cat) => (
                  <Link
                    key={cat.label}
                    href={cat.href}
                    onClick={handleLinkClick}
                    className="py-1.5 text-[14px] font-bold text-black/60 hover:text-[#C8102E] transition-colors"
                  >
                    • {cat.label}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/trending"
              onClick={handleLinkClick}
              className="flex items-center justify-between py-4 border-b border-black/5 group"
            >
              <span className="font-display text-4xl text-[#1A1A1A] group-hover:text-[#C8102E] transition-colors uppercase">
                Trending
              </span>
            </Link>

            <Link
              href="/about"
              onClick={handleLinkClick}
              className="flex items-center justify-between py-4 border-b border-black/5 group"
            >
              <span className="font-display text-4xl text-[#1A1A1A] group-hover:text-[#C8102E] transition-colors uppercase">
                About
              </span>
            </Link>
          </nav>

          {/* Bottom subscribe & copyright info */}
          <div className="flex flex-col gap-6 bg-[#F9F9F9] -mx-4 px-4 py-6 border-t border-black/5 mt-8">
            <Link
              href="#subscribe-section"
              onClick={handleLinkClick}
              className="w-full text-center bg-[#C8102E] text-white py-3 rounded-lg font-body font-bold text-[13px] uppercase tracking-widest hover:bg-[#9E0C22]"
            >
              Subscribe Newsletter
            </Link>

            <div className="flex items-center gap-6">
              {["LinkedIn", "Twitter", "Instagram"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="font-body text-[13px] font-semibold text-[#555] hover:text-[#C8102E] transition-colors"
                >
                  {social}
                </a>
              ))}
            </div>

            <div className="font-body text-[11px] text-[#1A1A1A]/40">
              © {new Date().getFullYear()} AUTO INDIAN. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
