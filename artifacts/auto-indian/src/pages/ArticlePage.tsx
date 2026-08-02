import React, { useState } from 'react';
import { useParams, Link } from 'wouter';
import { NavBar } from '@/components/layout/NavBar';
import { Footer } from '@/components/layout/Footer';
import { ReadingProgress } from '@/components/ui/ReadingProgress';
import { ArticleCard } from '@/components/ui/ArticleCard';
import { getArticleBySlug, getArticles, ContentBlock } from '@/data/articles';
import { Facebook, Twitter, Linkedin, Share2 } from 'lucide-react';
import NotFound from './not-found';

export function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = getArticleBySlug(slug || '');
  const [visibleRelated, setVisibleRelated] = useState(4);

  if (!article) return <NotFound />;

  const relatedArticles = getArticles()
    .filter(a => a.category === article.category && a._id !== article._id)
    .slice(0, 8); // Max 8 related

  const handleShare = (platform: string) => {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(article.title);
    
    if (platform === 'native' && navigator.share) {
      navigator.share({ title: article.title, url: window.location.href }).catch(() => {});
      return;
    }
    
    let shareUrl = '';
    switch(platform) {
      case 'twitter': shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${title}`; break;
      case 'facebook': shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`; break;
      case 'linkedin': shareUrl = `https://www.linkedin.com/shareArticle?mini=true&url=${url}&title=${title}`; break;
    }
    
    if (shareUrl) window.open(shareUrl, '_blank', 'width=600,height=400');
  };

  const renderBlock = (block: ContentBlock, index: number) => {
    switch (block.type) {
      case 'text':
        return <p key={index} className="mb-6 font-body text-lg text-brand-black leading-relaxed">{block.content}</p>;
      case 'quote':
        return (
          <blockquote key={index} className="my-10 pl-6 border-l-4 border-brand-red">
            <p className="font-display text-3xl md:text-4xl text-brand-black mb-4 leading-tight">"{block.text}"</p>
            {block.attribution && <footer className="font-mono text-xs font-bold uppercase tracking-wider text-brand-gray">— {block.attribution}</footer>}
          </blockquote>
        );
      case 'image':
        return (
          <figure key={index} className={`my-10 ${block.fullWidth ? '-mx-4 md:-mx-12 lg:-mx-24' : ''}`}>
            <img src={block.src} alt={block.caption || 'Article image'} className="w-full rounded-lg" />
            {block.caption && <figcaption className="mt-3 text-center font-body text-xs text-brand-gray">{block.caption}</figcaption>}
          </figure>
        );
      case 'gallery':
        return (
          <div key={index} className="my-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {block.images.map((src, i) => (
              <img key={i} src={src} alt={`Gallery image ${i+1}`} className="w-full aspect-[4/3] object-cover rounded-lg" />
            ))}
          </div>
        );
      case 'specs-table':
        return (
          <div key={index} className="my-10 bg-brand-bg rounded-xl border border-brand-border p-6 md:p-8">
            <h4 className="font-display text-2xl mb-6 text-brand-black">Technical Specifications</h4>
            <div className="divide-y divide-brand-border">
              {block.specs.map((spec, i) => (
                <div key={i} className="flex flex-col md:flex-row md:items-center py-3">
                  <span className="w-1/3 font-mono text-xs font-bold text-brand-gray uppercase tracking-wider mb-1 md:mb-0">{spec.label}</span>
                  <span className="w-2/3 font-body font-bold text-brand-black">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const formattedDate = new Date(article.publishedAt).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric'
  });

  return (
    <div className="min-h-[100dvh] flex flex-col bg-white">
      <ReadingProgress />
      <NavBar />
      
      <main className="flex-1">
        {/* Dark Hero Section */}
        <section className="relative w-full min-h-[70vh] flex items-end pb-16 pt-[120px]">
          <div className="absolute inset-0 z-0">
            <img 
              src={article.coverImage} 
              alt={article.title} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/80 to-black/30" />
          </div>
          
          <div className="container-site relative z-10 w-full">
            <div className="max-w-4xl mx-auto text-center">
              <div className="mb-6">
                <span className="inline-flex items-center font-mono text-xs font-bold uppercase tracking-[0.15em] px-3 py-1 rounded bg-brand-red text-white">
                  {article.category}
                </span>
              </div>
              <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-white leading-[0.9] mb-8">
                {article.title}
              </h1>
              <div className="flex items-center justify-center gap-6 font-mono text-xs text-gray-400 tracking-widest uppercase font-bold">
                <span>{formattedDate}</span>
                <span className="w-1 h-1 rounded-full bg-brand-red"></span>
                <span>{article.readTime} MIN READ</span>
              </div>
            </div>
          </div>
        </section>

        {/* Article Body */}
        <article className="py-16 md:py-24">
          <div className="container-site">
            <div className="max-w-3xl mx-auto">
              {/* Excerpt as lead paragraph */}
              <p className="font-body text-xl md:text-2xl text-brand-black leading-relaxed font-medium mb-12">
                {article.excerpt}
              </p>
              
              {/* Blocks */}
              <div className="article-content">
                {article.body.map((block, index) => renderBlock(block, index))}
              </div>
              
              {/* Share Section */}
              <div className="mt-16 pt-8 border-t border-brand-border">
                <h4 className="font-display text-2xl mb-6 text-brand-black text-center">Share This Article</h4>
                <div className="flex items-center justify-center gap-4">
                  <button onClick={() => handleShare('twitter')} className="w-12 h-12 rounded-full border border-brand-border flex items-center justify-center text-brand-black hover:border-brand-red hover:text-brand-red transition-all">
                    <Twitter className="w-5 h-5" />
                  </button>
                  <button onClick={() => handleShare('facebook')} className="w-12 h-12 rounded-full border border-brand-border flex items-center justify-center text-brand-black hover:border-brand-red hover:text-brand-red transition-all">
                    <Facebook className="w-5 h-5" />
                  </button>
                  <button onClick={() => handleShare('linkedin')} className="w-12 h-12 rounded-full border border-brand-border flex items-center justify-center text-brand-black hover:border-brand-red hover:text-brand-red transition-all">
                    <Linkedin className="w-5 h-5" />
                  </button>
                  <button onClick={() => handleShare('native')} className="w-12 h-12 rounded-full bg-brand-red flex items-center justify-center text-white hover:bg-brand-red-dim transition-all">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Next Stories */}
        {relatedArticles.length > 0 && (
          <section className="py-16 md:py-24 bg-brand-bg border-t border-brand-border">
            <div className="container-site max-w-5xl mx-auto">
              <h3 className="font-display text-4xl text-brand-black mb-10 text-center">Next Stories</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                {relatedArticles.slice(0, visibleRelated).map(related => (
                  <ArticleCard key={related._id} article={related} />
                ))}
              </div>
              
              {visibleRelated < relatedArticles.length && (
                <div className="text-center">
                  <button 
                    onClick={() => setVisibleRelated(prev => prev + 4)}
                    className="btn-outline-red px-10 py-3 text-sm"
                  >
                    Load More
                  </button>
                </div>
              )}
            </div>
          </section>
        )}
      </main>
      
      <Footer />
    </div>
  );
}
