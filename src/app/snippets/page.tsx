"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { X, ClipboardCopy, Check } from "lucide-react";

import { useLocalStorage } from "@/hooks/use-local-storage";
import type { Snippet } from "@/lib/types";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

function SnippetCard({
  snippet,
  onRemove,
}: {
  snippet: Snippet;
  onRemove: (id: string) => void;
}) {
  const [hasCopied, setHasCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(snippet.code);
    setHasCopied(true);
    setTimeout(() => setHasCopied(false), 2000);
  };
  
  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-lg font-headline">From: {snippet.articleTitle}</CardTitle>
            <CardDescription>
              <Link
                href={`/articles/${snippet.articleSlug}`}
                className="hover:underline text-primary"
              >
                View original article
              </Link>
            </CardDescription>
          </div>
          <div className="flex gap-1">
            <Button variant="ghost" size="icon" onClick={copyToClipboard} title="Copy code">
                {hasCopied ? (
                    <Check className="h-4 w-4 text-green-500" />
                ) : (
                    <ClipboardCopy className="h-4 w-4" />
                )}
            </Button>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                  <X className="h-4 w-4" />
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will permanently delete this snippet. This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={() => onRemove(snippet.id)}>
                    Delete
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <pre className="bg-muted text-muted-foreground p-4 rounded-md overflow-x-auto text-sm">
          <code>{snippet.code.trim()}</code>
        </pre>
      </CardContent>
    </Card>
  );
}

export default function SnippetsPage() {
  const [savedSnippets, setSavedSnippets] = useLocalStorage<Snippet[]>(
    "zenflow-snippets",
    []
  );
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleRemoveSnippet = (id: string) => {
    setSavedSnippets(savedSnippets.filter((s) => s.id !== id));
  };

  if (!isClient) {
    return null; // or a loading spinner
  }

  return (
    <div className="space-y-8">
      <header className="text-center space-y-2">
        <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight">
          Your Saved Snippets
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Here are the code snippets you've collected. Revisit your favorite bits of code anytime.
        </p>
      </header>
      {savedSnippets.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2">
          {savedSnippets.map((snippet) => (
            <SnippetCard
              key={snippet.id}
              snippet={snippet}
              onRemove={handleRemoveSnippet}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
          <h3 className="text-xl font-semibold">No Snippets Saved Yet</h3>
          <p className="text-muted-foreground mt-2">
            Start exploring articles and save useful code snippets!
          </p>
        </div>
      )}
    </div>
  );
}
