"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";

const PreviewPane = ({ title, content }: { title: string; content: string }) => (
    <div className="prose dark:prose-invert max-w-none">
        <h1 className="font-headline">{title || 'Article Title Preview'}</h1>
        {content.split('\n').map((line, i) => {
            if (line.startsWith('```')) {
                return <pre key={i} className="bg-muted p-2 rounded"><code>{`// Code block preview`}</code></pre>;
            }
            if (line.startsWith('###')) {
                return <h3 key={i} className="font-headline">{line.replace('###', '')}</h3>
            }
            if (line.startsWith('##')) {
                return <h2 key={i} className="font-headline">{line.replace('##', '')}</h2>
            }
            return <p key={i}>{line}</p>;
        })}
    </div>
);


export function ArticleEditor() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) {
      toast({
        title: "Missing Fields",
        description: "Please fill in both title and content.",
        variant: "destructive",
      });
      return;
    }
    console.log("New Article:", { title, content });
    toast({
      title: "Article Created (in console)",
      description: "Check the browser console for the new article object.",
    });
    setTitle("");
    setContent("");
  };

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="title">Article Title</Label>
          <Input
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Mastering React Hooks"
          />
        </div>
        <div>
          <Label htmlFor="content">Content (Markdown)</Label>
          <Textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your article content here... Use Markdown for formatting."
            className="min-h-[400px] font-code"
          />
        </div>
        <Button type="submit">Create Article</Button>
      </form>

      <div>
        <Label>Live Preview</Label>
        <Card className="mt-2 min-h-[400px]">
          <CardContent className="p-6">
            <PreviewPane title={title} content={content} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
