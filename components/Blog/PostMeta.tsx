import type { ReactNode } from "react";
import { formatDate, type PublicBlogSummary } from "@/lib/blog";

const PostMeta = ({ post }: { post: PublicBlogSummary }) => {
  const date = formatDate(post.publishedAt);
  const parts: ReactNode[] = [];
  if (date) {
    parts.push(
      <time key="date" dateTime={post.publishedAt || undefined}>
        {date}
      </time>,
    );
  }
  if (post.readingMinutes) parts.push(<span key="read">{post.readingMinutes} min read</span>);
  if (parts.length === 0) return null;
  return (
    <p className="flex flex-wrap items-center gap-x-2 text-sm text-gray-500 dark:text-gray-400">
      {parts.map((part, i) => (
        <span key={i} className="flex items-center gap-x-2">
          {i > 0 && <span aria-hidden="true">·</span>}
          {part}
        </span>
      ))}
    </p>
  );
};

export default PostMeta;
