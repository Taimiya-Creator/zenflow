import { ArticleList } from "@/components/ArticleList";
import { articles } from "@/lib/articles";

export default function Home() {
  return (
    <div className="space-y-8 animate-fade-in-up">
      <header className="text-center space-y-2">
        <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight">
          Welcome to ZenFlow
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Explore our curated collection of coding articles, tutorials, and snippets to elevate your development journey.
        </p>
      </header>
      <ArticleList articles={articles} />
    </div>
  );
}
