import { notFound } from "next/navigation";
import { format } from "date-fns";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { articles } from "@/lib/articles";
import { ArticleView } from "@/components/ArticleView";
import { Badge } from "@/components/ui/badge";

interface ArticlePageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export default function ArticlePage({ params }: ArticlePageProps) {
  const article = articles.find((a) => a.slug === params.slug);

  if (!article) {
    notFound();
  }

  const formattedDate = format(new Date(article.publishedDate), "MMMM d, yyyy");

  return (
    <div className="max-w-4xl mx-auto">
      <Link
        href="/"
        className="inline-flex items-center text-muted-foreground hover:text-foreground mb-4 transition-colors"
      >
        <ChevronLeft className="h-4 w-4 mr-1" />
        Back to articles
      </Link>
      <article>
        <header className="mb-8">
          <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight mb-3">
            {article.title}
          </h1>
          <div className="text-muted-foreground text-sm mb-4">
            <span>By {article.author}</span> &bull; <span>{formattedDate}</span>
          </div>
          <div className="flex gap-2">
            {article.tags.map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>
        </header>
        <ArticleView article={article} />
      </article>
    </div>
  );
}
