
import { getArticlesServer } from "@/lib/articles.server";
import { AdminArticleList } from "@/components/AdminArticleList";

export default async function AdminDashboardPage() {
  const articles = await getArticlesServer();

  return (
    <div className="space-y-6">
      <AdminArticleList initialArticles={articles} />
    </div>
  );
}
