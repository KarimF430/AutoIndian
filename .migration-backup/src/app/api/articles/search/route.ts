import { NextResponse } from "next/server";
import { getArticles } from "@/data/articles";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q") || "";

  if (!q.trim()) {
    return NextResponse.json([]);
  }

  const query = q.toLowerCase();
  const allArticles = getArticles();

  const results = allArticles.filter((article) => {
    // Search in title
    if (article.title.toLowerCase().includes(query)) return true;
    
    // Search in excerpt
    if (article.excerpt.toLowerCase().includes(query)) return true;
    
    // Search in category
    if (article.category.toLowerCase().includes(query)) return true;
    
    // Search in tags
    if (article.tags.some((tag) => tag.toLowerCase().includes(query))) return true;

    // Search in body contents
    return article.body.some((block) => {
      if (block.type === "text") {
        return block.content.toLowerCase().includes(query);
      }
      if (block.type === "quote") {
        return block.text.toLowerCase().includes(query);
      }
      if (block.type === "specs-table") {
        return block.specs.some(
          (spec) =>
            spec.label.toLowerCase().includes(query) ||
            spec.value.toLowerCase().includes(query)
        );
      }
      return false;
    });
  });

  return NextResponse.json(results);
}
