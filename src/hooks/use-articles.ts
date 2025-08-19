
"use client";

import { useState, useEffect, useCallback } from "react";
import { 
  collection, 
  onSnapshot, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc,
  query,
  getDocs,
  where
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useToast } from "./use-toast";
import type { Article } from "@/lib/types";

export function useArticles() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();
  
  const articlesCollection = collection(db, 'articles');

  useEffect(() => {
    const unsubscribe = onSnapshot(articlesCollection, (snapshot) => {
      const articlesData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as Article));
      setArticles(articlesData);
      setIsLoading(false);
    }, (error) => {
      console.error("Error fetching articles: ", error);
      toast({
        title: "Error",
        description: "Could not fetch articles from the database.",
        variant: "destructive"
      });
      setIsLoading(false);
    });

    return () => unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  
  const getArticleBySlug = useCallback((slug: string) => {
    return articles.find((a) => a.slug === slug);
  }, [articles]);

  const slugify = (title: string) =>
    title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "");

  const addArticle = async (data: {
    title: string;
    content: string;
    tags: string[];
  }) => {
    const slug = slugify(data.title);
    
    // Check if slug already exists in Firestore
    const q = query(articlesCollection, where("slug", "==", slug));
    const querySnapshot = await getDocs(q);
    
    if (!querySnapshot.empty) {
      toast({
        title: "Error",
        description: "An article with this title already exists.",
        variant: "destructive",
      });
      return;
    }

    const newArticle = {
      ...data,
      slug,
      author: "Admin User", // Placeholder author
      publishedDate: new Date().toISOString(),
    };
    
    try {
      await addDoc(articlesCollection, newArticle);
      toast({
        title: "Success!",
        description: "New article has been created.",
      });
    } catch (error) {
      console.error("Error adding document: ", error);
      toast({
        title: "Error",
        description: "Could not create the new article.",
        variant: "destructive"
      });
    }
  };

  const updateArticle = async (
    id: string,
    currentSlug: string,
    data: { title: string; content: string; tags: string[] }
  ) => {
    const articleRef = doc(db, 'articles', id);
    const newSlug = slugify(data.title);

    if (newSlug !== currentSlug) {
      const q = query(articlesCollection, where("slug", "==", newSlug));
      const querySnapshot = await getDocs(q);
      if (!querySnapshot.empty) {
        toast({
          title: "Error: Title already exists",
          description: "An article with this new title already exists. Please choose a different title.",
          variant: "destructive",
        });
        return currentSlug; // Return original slug on failure
      }
    }
    
    try {
      await updateDoc(articleRef, {...data, slug: newSlug});
      toast({
        title: "Success!",
        description: "Article has been updated.",
      });
      return newSlug; // Return new slug on success
    } catch (error) {
      console.error("Error updating document: ", error);
      toast({
        title: "Error",
        description: "Could not update the article.",
        variant: "destructive"
      });
      return currentSlug; // Return original slug on failure
    }
  };

  const deleteArticle = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'articles', id));
      toast({
        title: "Success!",
        description: "Article has been deleted.",
        variant: 'destructive'
      });
    } catch (error) {
      console.error("Error deleting document: ", error);
      toast({
        title: "Error",
        description: "Could not delete the article.",
        variant: "destructive"
      });
    }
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
