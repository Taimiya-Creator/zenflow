import Link from "next/link";
import { format } from "date-fns";
import type { Article } from "@/lib/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";

interface ArticleCardProps {
  article: Article;
}

export function ArticleCard({ article }: ArticleCardProps) {
  const snippet = article.content.substring(0, 150).trim() + "...";
  const formattedDate = format(new Date(article.publishedDate), "MMMM d, yyyy");

  return (
    <Link href={`/articles/${article.slug}`} className="group block">
      <Card className="h-full flex flex-col transition-all duration-300 ease-in-out group-hover:shadow-lg group-hover:-translate-y-1">
        <CardHeader>
          <CardTitle className="font-headline text-xl leading-tight group-hover:text-primary transition-colors">
            {article.title}
          </CardTitle>
          <CardDescription>
            By {article.author} on {formattedDate}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-grow">
          <p className="text-muted-foreground text-sm">{snippet}</p>
        </CardContent>
        <CardFooter className="flex-wrap gap-2">
          {article.tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
          <div className="ml-auto flex items-center text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
            Read More <ArrowRight className="ml-1 h-4 w-4" />
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
