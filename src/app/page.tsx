
"use client";

import { useEffect, useState, useCallback } from "react";
import { ArticleList } from "@/components/ArticleList";
import { useArticles } from "@/hooks/use-articles";
import type { Article } from "@/lib/types";

export default function Home() {
  const { getArticles } = useArticles();
  const [articles, setArticles] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchArticles = useCallback(async () => {
    setIsLoading(true);
    const articles = await getArticles();
    setArticles(articles);
    setIsLoading(false);
  }, [getArticles]);

  useEffect(() => {
    fetchArticles();
  }, [fetchArticles]);

  if (isLoading) {
    return (
      <div className="space-y-8">
        <header className="text-center space-y-2">
          <div className="h-12 bg-muted w-1/2 mx-auto rounded-md animate-pulse"></div>
          <div className="h-6 bg-muted w-3/4 mx-auto rounded-md animate-pulse"></div>
        </header>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-64 bg-muted rounded-lg animate-pulse"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in-up">
      <header className="text-center space-y-2">
        <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight">
          Welcome to ZenFlow
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Explore our curated collection of coding articles, tutorials, and
          snippets to elevate your development journey.
        </p>
      </header>
      <ArticleList articles={articles} />
    </div>
  );
}
