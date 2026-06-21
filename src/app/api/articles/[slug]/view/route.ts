import { NextResponse } from "next/server";
import { incrementViewCount } from "@/data/articles";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const success = incrementViewCount(slug);

  if (!success) {
    return NextResponse.json({ error: "Article not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}
