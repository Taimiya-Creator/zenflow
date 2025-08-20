
import { ArticleList } from "@/components/ArticleList";
import { getArticlesServer } from "@/lib/articles.server";
import type { Article } from "@/lib/types";

export const dynamic = 'force-dynamic';

export default async function Home() {
  const articles: Article[] = await getArticlesServer();

  return (
    <div className="space-y-8 animate-fade-in-up">
      <header className="text-center space-y-2">
        <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight">
          Welcome to ZenFlow
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Explore our curated collection of coding articles, tutorials, and
          snippets to elevate your development journey.
        </p>
      </header>
      <ArticleList articles={articles} />
    </div>
  );
}
