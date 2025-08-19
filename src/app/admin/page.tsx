
"use client";

import { useEffect, useState } from "react";
import { AdminArticleList } from "@/components/AdminArticleList";
import { useArticles } from "@/hooks/use-articles";
import type { Article } from "@/lib/types";

export default function AdminDashboardPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const { getArticles } = useArticles();

  useEffect(() => {
    const fetchArticles = async () => {
      const fetchedArticles = await getArticles();
      setArticles(fetchedArticles);
      setLoading(false);
    };
    fetchArticles();
  }, [getArticles]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div>Loading articles...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <AdminArticleList initialArticles={articles} />
    </div>
  );
}
