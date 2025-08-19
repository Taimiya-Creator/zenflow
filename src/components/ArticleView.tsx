"use client";

import { useState, useTransition } from "react";
import { Sparkles, Save, Loader, ClipboardCopy, Check } from "lucide-react";
import { summarizeArticle } from "@/ai/flows/summarize-article";
import type { Article, Snippet } from "@/lib/types";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

interface ArticleViewProps {
  article: Article;
}

const CodeBlock = ({
  code,
  onSave,
}: {
  code: string;
  onSave: () => void;
}) => {
  const [hasCopied, setHasCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    setHasCopied(true);
    setTimeout(() => setHasCopied(false), 2000);
  };

  return (
    <div className="relative group my-6">
      <pre className="bg-muted text-muted-foreground p-4 rounded-lg overflow-x-auto text-sm">
        <code>{code.trim()}</code>
      </pre>
      <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button variant="ghost" size="icon" onClick={onSave} title="Save snippet">
          <Save className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" onClick={copyToClipboard} title="Copy code">
          {hasCopied ? (
            <Check className="h-4 w-4 text-green-500" />
          ) : (
            <ClipboardCopy className="h-4 w-4" />
          )}
        </Button>
      </div>
    </div>
  );
};

export function ArticleView({ article }: ArticleViewProps) {
  const [summary, setSummary] = useState<string | null>(null);
  const [showSummary, setShowSummary] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [savedSnippets, setSavedSnippets] = useLocalStorage<Snippet[]>(
    "zenflow-snippets",
    []
  );
  const { toast } = useToast();

  const handleSummarize = () => {
    startTransition(async () => {
      if (summary) {
        setShowSummary(!showSummary);
        return;
      }
      try {
        const result = await summarizeArticle({ articleContent: article.content });
        setSummary(result.summary);
        setShowSummary(true);
      } catch (error) {
        toast({
          title: "Error Summarizing",
          description: "Could not generate a summary for this article.",
          variant: "destructive",
        });
        console.error(error);
      }
    });
  };

  const handleSaveSnippet = (code: string) => {
    const isAlreadySaved = savedSnippets.some(s => s.code === code && s.articleSlug === article.slug);
    if(isAlreadySaved) {
        toast({ title: "Snippet already saved!" });
        return;
    }
    const newSnippet: Snippet = {
      id: crypto.randomUUID(),
      articleSlug: article.slug,
      articleTitle: article.title,
      code,
    };
    setSavedSnippets([...savedSnippets, newSnippet]);
    toast({
      title: "Snippet Saved!",
      description: "You can view your saved snippets on the Snippets page.",
    });
  };

  const contentParts = article.content.split(/(```[\s\S]*?```)/g);

  return (
    <div className="prose dark:prose-invert max-w-none">
      <div className="flex items-center justify-between p-4 border rounded-lg mb-8">
        <div className="flex items-center space-x-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <Label htmlFor="summary-toggle" className="font-semibold">
            Toggle AI Summary
          </Label>
        </div>
        <div className="flex items-center gap-4">
          <Button onClick={handleSummarize} disabled={isPending} size="sm">
            {isPending && !summary ? (
              <Loader className="mr-2 h-4 w-4 animate-spin" />
            ) : null}
            {summary ? "Show/Hide Summary" : "Generate Summary"}
          </Button>
        </div>
      </div>

      {isPending && !summary && (
        <p className="text-center text-muted-foreground">Generating summary...</p>
      )}

      {showSummary && summary && (
        <Card className="mb-8 bg-primary/5 border-primary/20">
          <CardHeader>
            <CardTitle className="font-headline text-lg flex items-center">
              <Sparkles className="h-5 w-5 mr-2 text-primary" />
              AI Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-foreground/90">{summary}</p>
          </CardContent>
        </Card>
      )}

      <div>
        {contentParts.map((part, index) => {
          if (part.startsWith("```")) {
            const codeContent = part.replace(/^```(?:\w+\n)?/, "").replace(/```$/, "");
            return <CodeBlock key={index} code={codeContent} onSave={() => handleSaveSnippet(codeContent)} />;
          }
          const lines = part.trim().split('\n').map(l => l.trim()).filter(Boolean);
          return lines.map((line, lineIndex) => {
            if (line.startsWith('###')) {
              return <h3 key={`${index}-${lineIndex}`} className="font-headline">{line.replace('###', '')}</h3>
            }
            if (line.startsWith('##')) {
              return <h2 key={`${index}-${lineIndex}`} className="font-headline">{line.replace('##', '')}</h2>
            }
            return <p key={`${index}-${lineIndex}`}>{line}</p>
          })
        })}
      </div>
    </div>
  );
}
