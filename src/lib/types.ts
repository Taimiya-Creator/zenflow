export interface Article {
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
