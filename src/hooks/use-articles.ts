
"use client";

import { useCallback } from "react";
import { 
  collection, 
  getDocs,
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc,
  query,
  where,
  orderBy
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useToast } from "./use-toast";
import type { Article } from "@/lib/types";

// Server-side functions moved to src/lib/articles.server.ts to avoid client/server conflicts

// Client-side hook for admin dashboard
export function useArticles() {
  const { toast } = useToast();
  
  const articlesCollection = collection(db, 'articles');

  const getArticles = useCallback(async (): Promise<Article[]> => {
    try {
      const q = query(articlesCollection, orderBy("publishedDate", "desc"));
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as Article));
    } catch (error)
    {
      console.error("Error fetching articles: ", error);
      toast({
        title: "Error",
        description: "Could not fetch articles from the database.",
        variant: "destructive"
      });
      return [];
    }
  }, [articlesCollection, toast]);
  
  const getArticleBySlug = useCallback(async (slug: string): Promise<Article | null> => {
    try {
        const q = query(articlesCollection, where("slug", "==", slug));
        const querySnapshot = await getDocs(q);
        if (querySnapshot.empty) {
            return null;
        }
        const docData = querySnapshot.docs[0];
        return { id: docData.id, ...docData.data() } as Article;
    } catch (error) {
        console.error("Error fetching article by slug:", error);
        toast({
            title: "Error",
            description: "Could not fetch the article.",
            variant: "destructive",
        });
        return null;
    }
  }, [articlesCollection, toast]);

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
      author: "Admin User",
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
  ): Promise<string | undefined> => {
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
        return;
      }
    }
    
    try {
      await updateDoc(articleRef, {...data, slug: newSlug});
      toast({
        title: "Success!",
        description: "Article has been updated.",
      });
      return newSlug;
    } catch (error) {
      console.error("Error updating document: ", error);
      toast({
        title: "Error",
        description: "Could not update the article.",
        variant: "destructive"
      });
    }
  };

  const deleteArticle = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'articles', id));
      toast({
        title: "Success!",
        description: "Article has been deleted.",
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
    getArticles,
    getArticleBySlug,
    addArticle,
    updateArticle,
    deleteArticle,
  };
}
