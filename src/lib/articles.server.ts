
import { collection, getDocs, query, where, orderBy } from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { Article } from "@/lib/types";

// Server-side functions
export async function getArticlesServer(): Promise<Article[]> {
  try {
    const articlesCollection = collection(db, 'articles');
    const q = query(articlesCollection, orderBy("publishedDate", "desc"));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as Article));
  } catch (error) {
    console.error("Error fetching articles on server: ", error);
    return [];
  }
}

export async function getArticleBySlugServer(slug: string): Promise<Article | null> {
  try {
    const articlesCollection = collection(db, 'articles');
    const q = query(articlesCollection, where("slug", "==", slug));
    const querySnapshot = await getDocs(q);
    if (querySnapshot.empty) {
        return null;
    }
    const docData = querySnapshot.docs[0];
    return { id: docData.id, ...docData.data() } as Article;
  } catch (error) {
      console.error("Error fetching article by slug on server:", error);
      return null;
  }
}
