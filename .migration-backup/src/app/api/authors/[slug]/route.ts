import { NextResponse } from "next/server";
import { authors, getArticles } from "@/data/articles";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const author = authors.find((a) => a.slug.toLowerCase() === slug.toLowerCase());

  if (!author) {
    return NextResponse.json({ error: "Author not found" }, { status: 404 });
  }

  const allArticles = getArticles();
  const authorArticles = allArticles.filter(
    (a) => a.author.slug.toLowerCase() === slug.toLowerCase()
  );

  const articleCount = authorArticles.length;
  const totalViews = authorArticles.reduce((sum, a) => sum + a.viewCount, 0);

  return NextResponse.json({
    ...author,
    articleCount,
    totalViews,
  });
}
