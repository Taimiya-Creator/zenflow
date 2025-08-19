
"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams, useRouter, notFound } from "next/navigation";
import { ArticleEditor } from "@/components/ArticleEditor";
import { useArticles } from "@/hooks/use-articles";
import type { Article } from "@/lib/types";

export default function EditArticlePage() {
  const router = useRouter();
  const params = useParams();
  const { getArticleBySlug, updateArticle } = useArticles();
  const [article, setArticle] = useState<Article | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const slug = Array.isArray(params.slug) ? params.slug[0] : params.slug;

  const fetchArticle = useCallback(async () => {
    if (!slug) return;
    setIsLoading(true);
    const foundArticle = await getArticleBySlug(slug);
    if (foundArticle) {
      setArticle(foundArticle);
    } else {
      notFound();
    }
    setIsLoading(false);
  }, [slug, getArticleBySlug, notFound]);

  useEffect(() => {
    fetchArticle();
  }, [fetchArticle]);


  const handleSubmit = async (articleData: {
    title: string;
    content: string;
    tags: string[];
  }) => {
    if (!article || !article.id) return;
    const newSlug = await updateArticle(article.id, article.slug, articleData);
    
    if (newSlug) {
      // If the slug changed, redirect to the new slug URL
      // Otherwise, just refresh the data on the current page
      if (newSlug !== article.slug) {
        router.push(`/admin/edit/${newSlug}`);
      } else {
        fetchArticle();
      }
    }
  };
  
  if (isLoading || !article) {
    return <div>Loading editor...</div>
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold font-headline mb-4">
        Edit Article: {article.title}
      </h2>
      <ArticleEditor article={article} onSave={handleSubmit} />
    </div>
  );
}
