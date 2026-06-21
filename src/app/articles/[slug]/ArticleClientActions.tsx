"use client";

import { useEffect } from "react";

interface ArticleClientActionsProps {
  slug: string;
}

export default function ArticleClientActions({ slug }: ArticleClientActionsProps) {
  useEffect(() => {
    async function trackView() {
      try {
        await fetch(`/api/articles/${slug}/view`, { method: "POST" });
      } catch (err) {
        console.error("Failed to increment view count", err);
      }
    }
    trackView();
  }, [slug]);

  return null;
}
