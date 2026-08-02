import { NextResponse } from "next/server";
import { getArticles } from "@/data/articles";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const author = searchParams.get("author");
  const category = searchParams.get("category");
  const tag = searchParams.get("tag");
  const featured = searchParams.get("featured");

  let filtered = getArticles();

  if (author) {
    filtered = filtered.filter(
      (a) => a.author.slug.toLowerCase() === author.toLowerCase()
    );
  }

  if (category) {
    filtered = filtered.filter(
      (a) => a.category.toLowerCase() === category.toLowerCase()
    );
  }

  if (tag) {
    filtered = filtered.filter((a) =>
      a.tags.some((t) => t.toLowerCase() === tag.toLowerCase())
    );
  }

  if (featured === "true") {
    filtered = filtered.filter((a) => a.featured);
  }

  // Sort by publishedAt descending by default
  filtered = [...filtered].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  // Strip massive body and comments arrays for fast list load times
  const optimizedList = filtered.map(({ body, comments, ...rest }) => rest);

  return NextResponse.json(optimizedList);
}
