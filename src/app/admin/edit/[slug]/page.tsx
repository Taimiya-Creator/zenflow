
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
    if (!isLoading && slug) {
      const foundArticle = getArticleBySlug(slug);
      if (foundArticle) {
        setArticle(foundArticle);
      } else {
        // We need to give Firestore a moment to load the data initially
        // A better solution would be a global loading state or direct fetch
        setTimeout(() => {
          const foundArticle = getArticleBySlug(slug);
          if (foundArticle) {
            setArticle(foundArticle);
          } else {
            notFound();
          }
        }, 1000)
      }
    }
  }, [slug, getArticleBySlug, isLoading]);

  const handleSubmit = async (articleData: {
    title: string;
    content: string;
    tags: string[];
  }) => {
    if (!article || !article.id) return;
    const newSlug = await updateArticle(article.id, article.slug, articleData);
    if (newSlug !== article.slug) {
        router.push(`/admin/edit/${newSlug}`);
    }
    router.refresh();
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
