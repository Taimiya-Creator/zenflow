
import { notFound } from "next/navigation";
import { ArticleEditor } from "@/components/ArticleEditor";
import { getArticleBySlugServer } from "@/lib/articles.server";
import { EditArticleClient } from "@/components/EditArticleClient";

interface EditArticlePageProps {
  params: {
    slug: string;
  };
}

export default async function EditArticlePage({ params }: EditArticlePageProps) {
  const article = await getArticleBySlugServer(params.slug);

  if (!article) {
    notFound();
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold font-headline mb-4">
        Edit Article: {article.title}
      </h2>
      <EditArticleClient article={article} />
    </div>
  );
}
