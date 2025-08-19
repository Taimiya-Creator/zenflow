
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter, notFound } from "next/navigation";
import { ArticleEditor } from "@/components/ArticleEditor";
import { useArticles } from "@/hooks/use-articles";
import type { Article } from "@/lib/types";

export default function EditArticlePage() {
  const router = useRouter();
  const params = useParams();
  const { getArticleBySlug, updateArticle, isLoading } = useArticles();
  const [article, setArticle] = useState<Article | null>(null);

  const slug = Array.isArray(params.slug) ? params.slug[0] : params.slug;

  useEffect(() => {
    if (slug) {
      // The articles hook might still be loading.
      // We find the article from the hook's state if available.
      const foundArticle = getArticleBySlug(slug);
      if (foundArticle) {
        setArticle(foundArticle);
      }
      // If not found and the hook has finished loading, it means the article doesn't exist.
      else if (!isLoading) {
        notFound();
      }
    }
  }, [slug, getArticleBySlug, isLoading, notFound]);


  const handleSubmit = async (articleData: {
    title: string;
    content: string;
    tags: string[];
  }) => {
    if (!article || !article.id) return;
    const newSlug = await updateArticle(article.id, article.slug, articleData);
    if (newSlug && newSlug !== article.slug) {
        router.push(`/admin/edit/${newSlug}`);
    } else {
        // If slug didn't change, just refresh to show potential toast message etc.
        router.refresh();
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
