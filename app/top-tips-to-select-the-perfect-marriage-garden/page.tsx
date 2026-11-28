import { ArticleView } from "@/components/ArticleView";
import { getArticle } from "@/content/blog";
import { pageMeta } from "@/lib/seo";

const article = getArticle("top-tips-to-select-the-perfect-marriage-garden")!;

export const metadata = pageMeta(article.title, article.description, article.href, article.image);

export default function Page() {
  return <ArticleView article={article} />;
}
