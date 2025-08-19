import { ArticleEditor } from "@/components/ArticleEditor";

export default function CreateArticlePage() {
  return (
    <div>
      <h2 className="text-2xl font-semibold font-headline mb-4">Create New Article</h2>
      <ArticleEditor />
    </div>
  );
}
