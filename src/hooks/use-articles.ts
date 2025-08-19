"use client";

import { useState, useEffect, useCallback } from "react";
import { useLocalStorage } from "./use-local-storage";
import { articles as initialArticles } from "@/lib/articles";
import type { Article } from "@/lib/types";
import { useToast } from "./use-toast";

export function useArticles() {
  const [articles, setArticles] = useLocalStorage<Article[]>(
    "zenflow-articles",
    initialArticles
  );
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    // The useLocalStorage hook is async, so we need to wait for it to load
    // For this simple case, we can just set loading to false on mount.
    // In a real app with data fetching, this would be more complex.
    setIsLoading(false);
  }, []);

  const getArticleBySlug = useCallback(
    (slug: string) => {
      return articles.find((a) => a.slug === slug);
    },
    [articles]
  );

  const slugify = (title: string) =>
    title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "");

  const addArticle = (data: {
    title: string;
    content: string;
    tags: string[];
  }) => {
    const slug = slugify(data.title);
    if (getArticleBySlug(slug)) {
      toast({
        title: "Error",
        description: "An article with this title already exists.",
        variant: "destructive",
      });
      return;
    }

    const newArticle: Article = {
      ...data,
      slug,
      author: "Admin User", // Placeholder author
      publishedDate: new Date().toISOString(),
    };
    setArticles([...articles, newArticle]);
    toast({
      title: "Success!",
      description: "New article has been created.",
    });
  };

  const updateArticle = (
    slug: string,
    data: { title: string; content: string; tags: string[] }
  ) => {
    const articleExists = getArticleBySlug(slug);
    if (!articleExists) {
      toast({
        title: "Error",
        description: "Article not found.",
        variant: "destructive",
      });
      return;
    }
    
    // If title is changed, slug needs to be updated.
    const newSlug = slugify(data.title);
    if (newSlug !== slug && getArticleBySlug(newSlug)) {
       toast({
        title: "Error",
        description: "An article with the new title already exists.",
        variant: "destructive",
      });
      return;
    }

    const updatedArticles = articles.map((a) =>
      a.slug === slug ? { ...a, ...data, slug: newSlug } : a
    );
    setArticles(updatedArticles);
    toast({
      title: "Success!",
      description: "Article has been updated.",
    });
    return newSlug;
  };

  const deleteArticle = (slug: string) => {
    const updatedArticles = articles.filter((a) => a.slug !== slug);
    setArticles(updatedArticles);
    toast({
      title: "Success!",
      description: "Article has been deleted.",
      variant: 'destructive'
    });
  };

  return {
    articles,
    isLoading,
    getArticleBySlug,
    addArticle,
    updateArticle,
    deleteArticle,
  };
}
