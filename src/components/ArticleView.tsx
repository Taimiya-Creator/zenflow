
"use client";

import { useState } from "react";
import { Save, ClipboardCopy, Check } from "lucide-react";
import type { Article, Snippet } from "@/lib/types";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";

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
  const [savedSnippets, setSavedSnippets] = useLocalStorage<Snippet[]>(
    "zenflow-snippets",
    []
  );
  const { toast } = useToast();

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
