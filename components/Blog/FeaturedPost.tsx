import Link from "next/link";
import type { PublicBlogSummary } from "@/lib/blog";
import Avatar from "./Avatar";
import CategoryBadge from "./CategoryBadge";
import PostMeta from "./PostMeta";

const FeaturedPost = ({ post }: { post: PublicBlogSummary }) => (
  <Link
    href={`/blog/${post.slug}`}
    className="group grid overflow-hidden rounded-lg border border-stroke bg-white shadow-solid-13 transition-shadow duration-300 hover:shadow-solid-4 dark:border-strokedark dark:bg-blacksection lg:grid-cols-2"
  >
    <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-blue-100 to-zumthor dark:from-blue-900/30 dark:to-blacksection lg:aspect-auto lg:min-h-[340px]">
      {post.coverImageUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={post.coverImageUrl}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
        />
      )}
    </div>
    <div className="flex flex-col justify-center p-7 md:p-10">
      <div className="mb-4 flex items-center gap-3">
        <span className="rounded-full bg-black px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white dark:bg-white dark:text-black">
          Latest
        </span>
        <CategoryBadge name={post.category} />
      </div>
      <h2 className="text-2xl font-bold leading-tight text-black transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-300 md:text-3xl">
        {post.title}
      </h2>
      {post.excerpt && <p className="mt-4 line-clamp-4 text-gray-600 dark:text-gray-300">{post.excerpt}</p>}
      <div className="mt-6 flex items-center gap-3">
        <Avatar author={post.author} size={44} />
        <div>
          {post.author?.name && (
            <p className="text-sm font-medium text-black dark:text-white">
              {post.author.name}
              {post.author.jobTitle && (
                <span className="font-normal text-gray-500 dark:text-gray-400">
                  {" "}
                  · {post.author.jobTitle}
                </span>
              )}
            </p>
          )}
          <PostMeta post={post} />
        </div>
      </div>
      <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-blue-600 dark:text-blue-300">
        Read article
        <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      </span>
    </div>
  </Link>
);

export default FeaturedPost;
