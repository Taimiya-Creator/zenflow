
"use client";

import { notFound, useParams } from "next/navigation";
import { useEffect, useState, useCallback } from "react";
import { format } from "date-fns";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { useArticles } from "@/hooks/use-articles";
import { ArticleView } from "@/components/ArticleView";
import { Badge } from "@/components/ui/badge";
import type { Article } from "@/lib/types";

export default function ArticlePage() {
  const params = useParams();
  const { getArticleBySlug } = useArticles();
  const [article, setArticle] = useState<Article | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchArticle = useCallback(async () => {
    // Correctly extract the slug from the params object.
    const slug = Array.isArray(params.slug) ? params.slug[0] : params.slug;
    if (!slug) return;

    setIsLoading(true);
    const foundArticle = await getArticleBySlug(slug);
    if (foundArticle) {
      setArticle(foundArticle);
    } else {
      notFound();
    }
    setIsLoading(false);
  }, [params, getArticleBySlug]);
  
  useEffect(() => {
    fetchArticle();
  }, [fetchArticle]);


  if (isLoading) {
    return (
        <div className="max-w-4xl mx-auto animate-pulse">
            <div className="h-6 w-40 bg-muted rounded mb-4"></div>
            <div className="h-12 w-3/4 bg-muted rounded mb-3"></div>
            <div className="h-5 w-1/2 bg-muted rounded mb-4"></div>
            <div className="flex gap-2 mb-8">
                <div className="h-6 w-20 bg-muted rounded-full"></div>
                <div className="h-6 w-24 bg-muted rounded-full"></div>
            </div>
            <div className="space-y-4">
                <div className="h-5 w-full bg-muted rounded"></div>
                <div className="h-5 w-full bg-muted rounded"></div>
                <div className="h-5 w-5/6 bg-muted rounded"></div>
            </div>
        </div>
    );
  }
  
  if (!article) {
    // This will render the not-found.tsx component
    notFound();
    return null;
  }

  const formattedDate = format(new Date(article.publishedDate), "MMMM d, yyyy");

  return (
    <div className="max-w-4xl mx-auto">
      <Link
        href="/"
        className="inline-flex items-center text-muted-foreground hover:text-foreground mb-4 transition-colors"
      >
        <ChevronLeft className="h-4 w-4 mr-1" />
        Back to articles
      </Link>
      <article>
        <header className="mb-8">
          <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight mb-3">
            {article.title}
          </h1>
          <div className="text-muted-foreground text-sm mb-4">
            <span>By {article.author}</span> &bull; <span>{formattedDate}</span>
          </div>
          <div className="flex gap-2">
            {article.tags.map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>
        </header>
        <ArticleView article={article} />
      </article>
    </div>
  );
}
