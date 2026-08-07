import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useParams, Link } from 'wouter';
import { NavBar } from '@/components/layout/NavBar';
import { Footer } from '@/components/layout/Footer';
import { ReadingProgress } from '@/components/ui/ReadingProgress';
import { getArticleBySlug, getArticles, ContentBlock, Article } from '@/data/articles';
import { Twitter, Link2, Share2, Check, ChevronRight, Clock, Calendar, Tag, ArrowUp } from 'lucide-react';
import NotFound from './not-found';
import { Seo } from '@/components/seo/Seo';

function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function extractHeadings(body: ContentBlock[]): { id: string; text: string; level: number }[] {
  const headings: { id: string; text: string; level: number }[] = [];
  body.forEach((block) => {
    if (block.type === 'text' && block.content.length > 0) {
      const sentences = block.content.split('. ');
      if (sentences.length > 1) {
        const headingText = sentences[0].replace(/\.$/, '');
        if (headingText.length > 10 && headingText.length < 80) {
          headings.push({ id: slugify(headingText), text: headingText, level: 2 });
        }
      }
    }
    if (block.type === 'specs-table') {
      headings.push({ id: 'specifications', text: 'Technical Specifications', level: 2 });
    }
    if (block.type === 'quote' && block.attribution) {
      headings.push({ id: slugify(`quote-${block.attribution}`), text: `"${block.text.slice(0, 50)}..."`, level: 3 });
    }
  });
  return headings;
}

export function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = getArticleBySlug(slug || '');
  const [copied, setCopied] = useState(false);
  const [loadedSlugs, setLoadedSlugs] = useState<string[]>([]);
  const [loadingMore, setLoadingMore] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  const allArticles = getArticles();
  const relatedArticles = article
    ? allArticles.filter(a => a._id !== article._id).slice(0, 20)
    : [];

  const maxAutoLoad = relatedArticles.length;

  const loadNextArticle = useCallback(() => {
    if (loadingMore || loadedSlugs.length >= maxAutoLoad || relatedArticles.length === 0) return;
    setLoadingMore(true);
    setTimeout(() => {
      const nextIndex = loadedSlugs.length;
      if (nextIndex < relatedArticles.length) {
        setLoadedSlugs(prev => [...prev, relatedArticles[nextIndex].slug]);
      }
      setLoadingMore(false);
    }, 400);
  }, [loadingMore, loadedSlugs, relatedArticles, maxAutoLoad]);

  useEffect(() => {
    if (!sentinelRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) loadNextArticle();
      },
      { rootMargin: '400px' }
    );
    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [loadNextArticle]);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 800);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!article) return <NotFound />;

  const handleShare = (platform: string) => {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(article.title);
    if (platform === 'copy') {
      navigator.clipboard.writeText(window.location.href).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
      return;
    }
    if (platform === 'native' && typeof navigator.share === 'function') {
      navigator.share({ title: article.title, url: window.location.href }).catch(() => {});
      return;
    }
    let shareUrl = '';
    switch (platform) {
      case 'twitter': shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${title}`; break;
      case 'whatsapp': shareUrl = `https://wa.me/?text=${title}%20${url}`; break;
    }
    if (shareUrl) window.open(shareUrl, '_blank', 'width=600,height=400');
  };

  const renderBlock = (block: ContentBlock, index: number, articleSlug: string) => {
    switch (block.type) {
      case 'text': {
        const sentences = block.content.split('. ');
        const headingCandidate = sentences.length > 1 ? sentences[0].replace(/\.$/, '') : null;
        const isHeading = headingCandidate && headingCandidate.length > 10 && headingCandidate.length < 80;
        return (
          <div key={index} className="mb-8">
            {isHeading && (
              <h2 id={slugify(headingCandidate!)} className="font-display text-2xl md:text-3xl text-brand-black mb-4 mt-12 scroll-mt-28">
                {headingCandidate}
              </h2>
            )}
            <p className="font-body text-lg md:text-xl text-brand-black leading-[1.8]">
              {isHeading ? sentences.slice(1).join('. ') : block.content}
            </p>
          </div>
        );
      }
      case 'quote':
        return (
          <blockquote key={index} className="my-12 pl-6 md:pl-8 border-l-4 border-brand-red bg-brand-bg/50 py-6 pr-6 rounded-r-xl">
            <p className="font-display text-2xl md:text-3xl lg:text-4xl text-brand-black mb-4 leading-tight">
              &ldquo;{block.text}&rdquo;
            </p>
            {block.attribution && (
              <footer className="font-mono text-xs font-bold uppercase tracking-wider text-brand-gray flex items-center gap-2">
                <span className="w-8 h-[2px] bg-brand-red inline-block"></span>
                {block.attribution}
              </footer>
            )}
          </blockquote>
        );
      case 'image':
        return (
          <figure key={index} className={`my-10 ${block.fullWidth ? '-mx-4 md:-mx-12 lg:-mx-24' : ''}`}>
            <div className="overflow-hidden rounded-xl">
              <img src={block.src} alt={block.caption || 'Article image'} className="w-full object-cover" />
            </div>
            {block.caption && (
              <figcaption className="mt-3 text-center font-body text-xs text-brand-gray italic">
                {block.caption}
              </figcaption>
            )}
          </figure>
        );
      case 'gallery':
        return (
          <div key={index} className="my-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {block.images.map((src, i) => (
              <div key={i} className="overflow-hidden rounded-xl">
                <img src={src} alt={`Gallery image ${i + 1}`} className="w-full aspect-[4/3] object-cover hover:scale-[1.03] transition-transform duration-200" />
              </div>
            ))}
          </div>
        );
      case 'specs-table':
        return (
          <div key={index} id="specifications" className="my-12 scroll-mt-28">
            <h2 className="font-display text-2xl md:text-3xl text-brand-black mb-6">Technical Specifications</h2>
            <div className="bg-brand-bg rounded-xl border border-brand-border overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-brand-border bg-brand-black">
                    <th className="text-left px-6 py-3 font-mono text-[10px] font-bold text-white uppercase tracking-wider w-1/3">Specification</th>
                    <th className="text-left px-6 py-3 font-mono text-[10px] font-bold text-white uppercase tracking-wider">Value</th>
                  </tr>
                </thead>
                <tbody>
                  {block.specs.map((spec, i) => (
                    <tr key={i} className={`border-b border-brand-border last:border-0 ${i % 2 === 0 ? 'bg-white' : 'bg-brand-bg/50'}`}>
                      <td className="px-6 py-4 font-mono text-xs font-bold text-brand-gray uppercase tracking-wider">{spec.label}</td>
                      <td className="px-6 py-4 font-body font-bold text-brand-black">{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const formattedDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  const shortDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  const renderArticle = (art: Article, isFirst: boolean) => {
    const headings = extractHeadings(art.body);
    const articleRelated = allArticles
      .filter(a => a.category === art.category && a._id !== art._id)
      .slice(0, 4);

    return (
      <div key={art._id} className={`${!isFirst ? 'border-t-8 border-brand-black' : ''}`}>
        {/* Article Hero */}
        <section className="relative w-full min-h-[50vh] md:min-h-[65vh] flex items-end">
          <div className="absolute inset-0 z-0">
            <img src={art.coverImage} alt={art.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
          </div>
          <div className="container-site relative z-10 w-full pb-12 md:pb-16 pt-32">
            <div className="max-w-4xl mx-auto">
              {/* Breadcrumbs */}
              <nav className="flex items-center gap-2 mb-6 font-mono text-[10px] md:text-xs text-white/60 uppercase tracking-wider">
                <Link href="/" className="hover:text-white transition-colors duration-200">Home</Link>
                <ChevronRight className="w-3 h-3" />
                <Link href={`/category/${art.category.toLowerCase().replace(/\s+/g, '-')}`} className="hover:text-white transition-colors duration-200">
                  {art.category}
                </Link>
                <ChevronRight className="w-3 h-3" />
                <span className="text-white truncate max-w-[200px]">{art.title}</span>
              </nav>

              {/* Category + Meta */}
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-flex items-center font-mono text-[10px] font-bold uppercase tracking-[0.15em] px-3 py-1 rounded bg-brand-red text-white">
                  {art.category}
                </span>
              </div>

              {/* Title */}
              <h1 className="font-display text-5xl md:text-7xl lg:text-[5.5rem] text-white leading-[0.88] mb-6 tracking-wide">
                {art.title}
              </h1>

              {/* Meta bar */}
              <div className="flex flex-wrap items-center gap-4 md:gap-6 text-white/60">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5" />
                  <span className="font-mono text-[10px] md:text-xs tracking-wider uppercase">{formattedDate(art.publishedAt)}</span>
                </div>
                <span className="w-1 h-1 rounded-full bg-brand-red"></span>
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5" />
                  <span className="font-mono text-[10px] md:text-xs tracking-wider uppercase">{art.readTime} min read</span>
                </div>
                <span className="w-1 h-1 rounded-full bg-brand-red"></span>
                <div className="flex items-center gap-2">
                  <Tag className="w-3.5 h-3.5" />
                  <span className="font-mono text-[10px] md:text-xs tracking-wider uppercase">{art.tags.slice(0, 3).join(', ')}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Article Body with optional TOC sidebar */}
        <article className="py-12 md:py-16">
          <div className="container-site">
            <div className="flex gap-12 lg:gap-16">
              {/* Main content */}
              <div className="flex-1 min-w-0">
                <div className="max-w-3xl">
                  {/* Lead paragraph */}
                  <p className="font-body text-xl md:text-2xl text-brand-black leading-relaxed font-medium mb-10 pb-10 border-b border-brand-border">
                    {art.excerpt}
                  </p>

                  {/* Content blocks */}
                  <div className="article-content">
                    {art.body.map((block, index) => renderBlock(block, index, art.slug))}
                  </div>

                  {/* Tags */}
                  {art.tags.length > 0 && (
                    <div className="mt-12 pt-8 border-t border-brand-border">
                      <div className="flex flex-wrap items-center gap-2">
                        <Tag className="w-4 h-4 text-brand-gray" />
                        {art.tags.map(tag => (
                          <span key={tag} className="px-3 py-1.5 bg-brand-bg border border-brand-border rounded-full font-mono text-[10px] font-bold uppercase tracking-wider text-brand-gray hover:text-brand-red hover:border-brand-red transition-colors duration-200 cursor-pointer">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Share Section */}
                  <div className="mt-12 pt-8 border-t border-brand-border">
                    <h4 className="font-display text-2xl mb-6 text-brand-black text-center">Share This Article</h4>
                    <div className="flex items-center justify-center gap-4">
                      <button onClick={() => handleShare('twitter')} className="flex flex-col items-center gap-1.5 group">
                        <div className="w-12 h-12 rounded-full border border-brand-border flex items-center justify-center text-brand-black group-hover:border-brand-red group-hover:text-brand-red transition-all duration-200">
                          <Twitter className="w-5 h-5" />
                        </div>
                        <span className="font-mono text-[9px] text-brand-gray uppercase tracking-wider">Twitter</span>
                      </button>
                      <button onClick={() => handleShare('whatsapp')} className="flex flex-col items-center gap-1.5 group">
                        <div className="w-12 h-12 rounded-full border border-brand-border flex items-center justify-center text-brand-black group-hover:border-brand-red group-hover:text-brand-red transition-all duration-200">
                          <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 1.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                          </svg>
                        </div>
                        <span className="font-mono text-[9px] text-brand-gray uppercase tracking-wider">WhatsApp</span>
                      </button>
                      <button onClick={() => handleShare('copy')} className="flex flex-col items-center gap-1.5 group">
                        <div className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-200 ${copied ? 'border-green-500 text-green-500' : 'border-brand-border text-brand-black group-hover:border-brand-red group-hover:text-brand-red'}`}>
                          {copied ? <Check className="w-5 h-5" /> : <Link2 className="w-5 h-5" />}
                        </div>
                        <span className="font-mono text-[9px] text-brand-gray uppercase tracking-wider">{copied ? 'Copied' : 'Copy Link'}</span>
                      </button>
                      {typeof navigator.share === 'function' && (
                        <button onClick={() => handleShare('native')} className="flex flex-col items-center gap-1.5 group">
                          <div className="w-12 h-12 rounded-full bg-brand-red flex items-center justify-center text-white hover:bg-brand-red-dim transition-all duration-200">
                            <Share2 className="w-5 h-5" />
                          </div>
                          <span className="font-mono text-[9px] text-brand-gray uppercase tracking-wider">Share</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Related stories inline */}
                  {isFirst && articleRelated.length > 0 && (
                    <div className="mt-16 pt-10 border-t border-brand-border">
                      <h3 className="font-display text-3xl text-brand-black mb-8">More in {art.category}</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {articleRelated.map(rel => (
                          <Link key={rel._id} href={`/articles/${rel.slug}`} className="group flex gap-4 p-4 rounded-xl border border-brand-border hover:border-brand-red transition-colors duration-200">
                            <div className="flex-shrink-0 w-24 h-20 rounded-lg overflow-hidden">
                              <img src={rel.coverImage} alt={rel.title} className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200" />
                            </div>
                            <div className="flex flex-col justify-center min-w-0">
                              <span className="font-mono text-[9px] font-bold uppercase tracking-[0.1em] text-brand-red mb-1">{rel.category}</span>
                              <h4 className="font-body font-bold text-sm text-brand-black line-clamp-2 group-hover:text-brand-red transition-colors duration-200">{rel.title}</h4>
                              <span className="font-mono text-[9px] text-brand-gray mt-1">{rel.readTime} MIN READ</span>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Desktop TOC sidebar */}
              {headings.length > 1 && isFirst && (
                <aside className="hidden xl:block w-64 flex-shrink-0">
                  <div className="sticky top-28">
                    <h4 className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gray mb-4">In This Article</h4>
                    <nav className="space-y-2">
                      {headings.map((h, i) => (
                        <a
                          key={i}
                          href={`#${h.id}`}
                          className={`block text-sm font-body text-brand-gray hover:text-brand-red transition-colors duration-200 ${h.level === 3 ? 'pl-4' : ''}`}
                        >
                          {h.text}
                        </a>
                      ))}
                    </nav>
                  </div>
                </aside>
              )}
            </div>
          </div>
        </article>
      </div>
    );
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-white">
      <Seo
        title={article.title}
        description={article.excerpt}
        image={article.coverImage}
        type="article"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Article",
          "headline": article.title,
          "description": article.excerpt,
          "image": article.coverImage,
          "datePublished": article.publishedAt,
          "author": { "@type": "Organization", "name": "Auto Indian" },
          "publisher": {
            "@type": "Organization",
            "name": "Auto Indian",
            "logo": { "@type": "ImageObject", "url": "/logo-1.png" }
          },
          "mainEntityOfPage": { "@type": "WebPage", "@id": `/articles/${article.slug}` },
          "articleSection": article.category,
          "keywords": article.tags.join(', '),
          "wordCount": article.body.reduce((acc, b) => acc + (b.type === 'text' ? b.content.split(' ').length : 0), 0),
          "timeRequired": `PT${article.readTime}M`
        }}
      />
      <ReadingProgress />
      <NavBar />

      <main className="flex-1">
        {/* First article */}
        {renderArticle(article, true)}

        {/* Continuously loaded articles */}
        {loadedSlugs.map((s) => {
          const art = getArticleBySlug(s);
          if (!art) return null;
          return renderArticle(art, false);
        })}

        {/* Sentinel for infinite scroll */}
        {loadedSlugs.length < maxAutoLoad && (
          <div ref={sentinelRef} className="py-12 text-center">
            {loadingMore && (
              <div className="flex flex-col items-center gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-brand-red animate-pulse"></div>
                  <div className="w-2 h-2 rounded-full bg-brand-red animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-2 h-2 rounded-full bg-brand-red animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                </div>
                <span className="font-mono text-[10px] text-brand-gray uppercase tracking-wider">Loading next story</span>
              </div>
            )}
          </div>
        )}

        {/* End of feed */}
        {loadedSlugs.length >= maxAutoLoad && (
          <div className="py-16 text-center border-t-8 border-brand-black">
            <div className="container-site">
              <p className="font-display text-3xl text-brand-black mb-4">You&apos;ve reached the end</p>
              <p className="font-body text-brand-gray mb-8">Check back later for fresh stories.</p>
              <Link href="/" className="btn-red text-xs">Back to Home</Link>
            </div>
          </div>
        )}
      </main>

      {/* Back to top */}
      {showBackToTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-50 w-12 h-12 bg-brand-black text-white rounded-full flex items-center justify-center shadow-lg hover:bg-brand-red transition-colors duration-200"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      <Footer />
    </div>
  );
}
