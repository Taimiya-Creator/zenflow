
"use client";

import { ArticleEditor } from "@/components/ArticleEditor";
import { useArticles } from "@/hooks/use-articles";
import { useRouter } from "next/navigation";

export default function CreateArticlePage1() {
  const { addArticle } = useArticles();
  const router = useRouter();

  const handleSubmit = (articleData: {
    title: string;
    content: string;
    tags: string[];
  }) => {
    addArticle(articleData);
    router.push("/admin1");
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold font-headline mb-4">
        Create New Article
      </h2>
      <ArticleEditor onSave={handleSubmit} />
    </div>
  );
}
