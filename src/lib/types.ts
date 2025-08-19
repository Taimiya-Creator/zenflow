
export interface Article {
  id?: string; // Add optional id for Firestore documents
  slug: string;
  title: string;
  author: string;
  publishedDate: string;
  tags: string[];
  content: string; // Markdown content
}

export interface Snippet {
  id: string;
  articleSlug: string;
  articleTitle: string;
  code: string;
}
