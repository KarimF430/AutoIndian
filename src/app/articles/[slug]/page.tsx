import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticleBySlug, getArticles } from "@/data/articles";
import NavBar from "@/components/layout/NavBar";
import Footer from "@/components/layout/Footer";
import CategoryBadge from "@/components/ui/CategoryBadge";
import ReadingProgress from "@/components/ui/ReadingProgress";
import AuthorChip from "@/components/ui/AuthorChip";
import ArticleCard from "@/components/ui/ArticleCard";
import ArticleClientActions from "./ArticleClientActions";
import BlockRenderer from "./BlockRenderer";
import ShareButtons from "./ShareButtons";
import AuthorBioSection from "./AuthorBioSection";
import CommentsSection from "./CommentsSection";

export const revalidate = 3600;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const allArticles = getArticles();
  return allArticles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return {
      title: "Article Not Found",
    };
  }

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.publishedAt,
      authors: [article.author.name],
      images: [
        {
          url: article.coverImage,
          alt: article.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: [article.coverImage],
    },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const allArticles = getArticles();
  const relatedArticles = allArticles
    .filter((a) => a.category === article.category && a.slug !== article.slug)
    .slice(0, 3);

  const authorArticles = allArticles
    .filter((a) => a.author.slug === article.author.slug && a.slug !== article.slug)
    .slice(0, 3);

  const formattedDate = new Date(article.publishedAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <>
      <ReadingProgress />
      <NavBar />
      
      {/* Hidden tracker to register views on load */}
      <ArticleClientActions slug={article.slug} />

      <main id="main-content" className="bg-white">
        
        {/* Compact Article Header */}
        <section className="bg-[#0D0D0D] text-white">
          {/* Cover image strip — fixed height, no full-screen takeover */}
          <div className="relative w-full h-[45vw] max-h-[360px] min-h-[200px] overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/80 z-10" />
            <Image
              src={article.coverImage}
              alt={article.title}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center z-0"
            />
          </div>

          {/* Title + Meta block below the image */}
          <div className="container-site max-w-4xl px-4 py-6 sm:py-8">
            <CategoryBadge category={article.category} className="mb-4" />
            <h1 className="font-display text-2xl sm:text-4xl md:text-5xl leading-[1.0] uppercase tracking-tight mb-5">
              {article.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-[12px] font-mono text-white/60 border-t border-white/10 pt-4">
              <Link href={`/authors/${article.author.slug}`} className="flex items-center gap-2 group">
                <div className="relative w-7 h-7 rounded-full overflow-hidden border border-white/20">
                  <Image
                    src={article.author.avatar}
                    alt={article.author.name}
                    fill
                    sizes="28px"
                    className="object-cover"
                  />
                </div>
                <span className="font-semibold group-hover:text-[#C8102E] transition-colors text-white/80">
                  {article.author.name}
                </span>
              </Link>

              <span>{formattedDate}</span>
              <span className="flex items-center gap-1">{article.readTime} min read</span>
            </div>
          </div>
        </section>

        {/* Article Body Section */}
        <section className="py-12 md:py-16">
          <div className="container-site max-w-4xl">
            {/* Block Renderer */}
            <div className="mb-12">
              <BlockRenderer blocks={article.body} />
            </div>

            {/* Rich Author Bio Profile Section */}
            <AuthorBioSection author={article.author} relatedArticles={authorArticles} />

            {/* Social Share Buttons */}
            <div className="border-t border-b border-[#EBEBEB] py-6 flex flex-col sm:flex-row items-center justify-between gap-4 my-10 max-w-[720px] mx-auto px-4 sm:px-0">
              <span className="font-body font-bold text-[13px] uppercase tracking-wider text-[#1A1A1A]">
                Share This Article
              </span>
              <ShareButtons title={article.title} slug={article.slug} />
            </div>

            {/* Reddit-Style Comments Section */}
            <CommentsSection initialComments={article.comments} articleId={article._id} />
          </div>
        </section>

        {/* Related Articles Strip (3 cards, same category) */}
        {relatedArticles.length > 0 && (
          <section className="py-12 md:py-16 bg-[#F8F8F8] border-t border-[#EBEBEB]">
            <div className="container-site">
              <div className="mb-8 md:mb-10 text-center sm:text-left">
                <span className="font-mono text-[10px] text-[#C8102E] tracking-widest font-bold uppercase block mb-1">
                  Keep Reading
                </span>
                <h2 className="font-display text-[#1A1A1A] leading-none uppercase" style={{ fontSize: "clamp(2rem, 3vw, 2.5rem)" }}>
                  Related Articles
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {relatedArticles.map((a, idx) => (
                  <ArticleCard key={a._id} article={a} index={idx} />
                ))}
              </div>
            </div>
          </section>
        )}

      </main>
      <Footer />
    </>
  );
}
