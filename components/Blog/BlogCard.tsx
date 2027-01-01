import Link from "next/link";
import type { PublicBlogSummary } from "@/lib/blog";
import Avatar from "./Avatar";
import CategoryBadge from "./CategoryBadge";
import PostMeta from "./PostMeta";

const BlogCard = ({ post }: { post: PublicBlogSummary }) => (
  <Link
    href={`/blog/${post.slug}`}
    className="group flex h-full flex-col overflow-hidden rounded-lg border border-stroke bg-white shadow-solid-13 transition-shadow duration-300 hover:shadow-solid-4 dark:border-strokedark dark:bg-blacksection"
  >
    <div className="relative aspect-[16/9] overflow-hidden bg-gradient-to-br from-blue-100 to-zumthor dark:from-blue-900/30 dark:to-blacksection">
      {post.coverImageUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={post.coverImageUrl}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
        />
      )}
    </div>
    <div className="flex flex-1 flex-col p-6">
      <div className="mb-3">
        <CategoryBadge name={post.category} />
      </div>
      <h3 className="text-xl font-semibold leading-snug text-black transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-300">
        {post.title}
      </h3>
      {post.excerpt && <p className="mt-2 line-clamp-3 text-gray-600 dark:text-gray-300">{post.excerpt}</p>}
      <div className="mt-auto flex items-center gap-3 pt-5">
        <Avatar author={post.author} size={36} />
        <div className="min-w-0">
          {post.author?.name && (
            <p className="truncate text-sm font-medium text-black dark:text-white">{post.author.name}</p>
          )}
          <PostMeta post={post} />
        </div>
      </div>
    </div>
  </Link>
);

export default BlogCard;
