
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArticleEditor } from "@/components/ArticleEditor";
import { useArticles } from "@/hooks/use-articles";
import type { Article } from "@/lib/types";

interface EditArticlePage1Props {
  params: {
    slug: string;
  };
}

export default function EditArticlePage1({ params }: EditArticlePage1Props) {
  const router = useRouter();
  const { getArticleBySlug, updateArticle } = useArticles();
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticle = async () => {
      const fetchedArticle = await getArticleBySlug(params.slug);
      if (fetchedArticle) {
        setArticle(fetchedArticle);
      } else {
        // Handle case where article is not found
        router.push("/admin1"); 
      }
      setLoading(false);
    };
    fetchArticle();
  }, [params.slug, getArticleBySlug, router]);

  const handleSubmit = async (articleData: {
    title: string;
    content: string;
    tags: string[];
  }) => {
    if (!article || !article.id) return;
    const newSlug = await updateArticle(article.id, article.slug, articleData);

    if (newSlug) {
      router.push(`/admin1/edit/${newSlug}`);
      router.refresh(); // Refresh to ensure UI updates if slug changed
    } else {
       router.push(`/admin1/`);
    }
  };
  
  if (loading) {
    return <div>Loading article for editing...</div>;
  }
  
  if (!article) {
    return <div>Article not found.</div>;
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
