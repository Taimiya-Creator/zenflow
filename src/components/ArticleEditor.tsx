"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";
import type { Article } from "@/lib/types";

interface ArticleEditorProps {
  article?: Article | null;
  onSave: (data: { title: string; content: string; tags: string[] }) => void;
}

const PreviewPane = ({ title, content }: { title: string; content: string }) => (
  <div className="prose dark:prose-invert max-w-none">
    <h1 className="font-headline">{title || "Article Title Preview"}</h1>
    {content.split("\\n").map((line, i) => {
      if (line.startsWith("```")) {
        return (
          <pre key={i} className="bg-muted p-2 rounded">
            <code>{`// Code block preview`}</code>
          </pre>
        );
      }
      if (line.startsWith("###")) {
        return (
          <h3 key={i} className="font-headline">
            {line.replace("###", "")}
          </h3>
        );
      }
      if (line.startsWith("##")) {
        return (
          <h2 key={i} className="font-headline">
            {line.replace("##", "")}
          </h2>
        );
      }
      return <p key={i}>{line}</p>;
    })}
  </div>
);

export function ArticleEditor({ article, onSave }: ArticleEditorProps) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    if (article) {
      setTitle(article.title);
      setContent(article.content);
      setTags(article.tags.join(", "));
    }
  }, [article]);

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
    const tagsArray = tags.split(",").map((tag) => tag.trim()).filter(Boolean);
    onSave({ title, content, tags: tagsArray });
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
          <Label htmlFor="tags">Tags (comma-separated)</Label>
          <Input
            id="tags"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="e.g., React, JavaScript, WebDev"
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
        <Button type="submit">{article ? "Save Changes" : "Create Article"}</Button>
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
