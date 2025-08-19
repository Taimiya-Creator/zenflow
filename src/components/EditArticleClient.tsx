
"use client";

import { useRouter } from "next/navigation";
import { ArticleEditor } from "@/components/ArticleEditor";
import { useArticles } from "@/hooks/use-articles";
import type { Article } from "@/lib/types";

export function EditArticleClient({ article }: { article: Article }) {
  const router = useRouter();
  const { updateArticle } = useArticles();

  const handleSubmit = async (articleData: {
    title: string;
    content: string;
    tags: string[];
  }) => {
    if (!article || !article.id) return;
    const newSlug = await updateArticle(article.id, article.slug, articleData);

    if (newSlug) {
      router.push(`/admin/edit/${newSlug}`);
      router.refresh();
    }
  };

  return <ArticleEditor article={article} onSave={handleSubmit} />;
}
