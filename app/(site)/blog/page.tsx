import type { Metadata } from "next";
import Link from "next/link";
import { FiSearch } from "react-icons/fi";
import BlogCard from "@/components/Blog/BlogCard";
import EmptyState from "@/components/Blog/EmptyState";
import FeaturedPost from "@/components/Blog/FeaturedPost";
import Pagination from "@/components/Blog/Pagination";
import Reveal from "@/components/Blog/Reveal";
import { BLOG_PAGE_SIZE, SITE_URL, getPublicPosts } from "@/lib/blog";

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

function first(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value)?.trim().slice(0, 100) || "";
}

function parseParams(sp: { [key: string]: string | string[] | undefined }) {
  const page = Math.max(1, Math.min(1000, parseInt(first(sp.page), 10) || 1));
  return { q: first(sp.q), category: first(sp.category), page };
}

function buildHref(params: { q?: string; category?: string; page?: number }): string {
  const qs = new URLSearchParams();
  if (params.category) qs.set("category", params.category);
  if (params.q) qs.set("q", params.q);
  if (params.page && params.page > 1) qs.set("page", String(params.page));
  const s = qs.toString();
  return s ? `/blog?${s}` : "/blog";
}

export async function generateMetadata({ searchParams }: { searchParams: SearchParams }): Promise<Metadata> {
  const { q, category, page } = parseParams(await searchParams);
  const title = category ? `${category} articles | BLK Tax Services Blog` : "Blog | BLK Tax Services";
  return {
    title,
    description:
      "Practical tax tips, filing deadlines, IRS updates and small-business guidance from the BLK Tax Services team.",
    alternates: { canonical: `${SITE_URL}/blog` },
    robots: q || page > 1 ? { index: false, follow: true } : undefined,
    openGraph: { title, type: "website", url: `${SITE_URL}/blog` },
  };
}

const chipBase =
  "inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors duration-300";
const chipIdle =
  "border-stroke bg-white text-black hover:border-blue-600 hover:text-blue-600 dark:border-strokedark dark:bg-blacksection dark:text-white dark:hover:border-blue-400 dark:hover:text-blue-300";
const chipActive = "border-blue-600 bg-blue-600 text-white";

const BlogPage = async ({ searchParams }: { searchParams: SearchParams }) => {
  const { q, category, page } = parseParams(await searchParams);
  const result = await getPublicPosts({ q, category, page, limit: BLOG_PAGE_SIZE });
  const { posts, categories, total } = result;
  const totalPages = Math.max(1, Math.ceil(total / result.limit));
  const filtered = Boolean(q || category);
  const showFeatured = page === 1 && posts.length > 0;
  const featured = showFeatured ? posts[0] : null;
  const gridPosts = showFeatured ? posts.slice(1) : posts;

  return (
    <section className="pb-20 pt-35 lg:pb-25 lg:pt-44 xl:pb-30">
      <div className="mx-auto max-w-c-1280 px-4 md:px-8 xl:px-0">
        <Reveal className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-block rounded-full bg-blue-100 px-4 py-1.5 dark:bg-blue-900/30">
            <span className="text-sm font-semibold text-blue-600 dark:text-blue-300">BLOG</span>
          </div>
          <h1 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white md:text-sectiontitle3">
            Tax insights, in plain English
          </h1>
          <p>Deadlines, IRS updates and practical guidance from the BLK Tax Services team.</p>
        </Reveal>

        <form action="/blog" method="get" role="search" className="mx-auto mt-10 flex max-w-xl gap-2">
          {category && <input type="hidden" name="category" value={category} />}
          <label htmlFor="blog-search" className="sr-only">
            Search articles
          </label>
          <div className="relative flex-1">
            <FiSearch
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
            />
            <input
              id="blog-search"
              type="search"
              name="q"
              defaultValue={q}
              placeholder="Search articles"
              maxLength={100}
              className="w-full rounded-lg border border-stroke bg-white py-3 pl-11 pr-4 text-black shadow-solid-12 focus:border-blue-600 focus:outline-none dark:border-strokedark dark:bg-black dark:text-white dark:shadow-none dark:focus:border-blue-400"
            />
          </div>
          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Search
          </button>
        </form>

        {categories.length > 0 && (
          <nav aria-label="Article categories" className="mt-8 flex flex-wrap justify-center gap-2">
            <Link
              href={buildHref({ q })}
              aria-current={!category ? "true" : undefined}
              className={`${chipBase} ${!category ? chipActive : chipIdle}`}
            >
              All
            </Link>
            {categories.map((c) => (
              <Link
                key={c.name}
                href={buildHref({ q, category: c.name })}
                aria-current={category === c.name ? "true" : undefined}
                className={`${chipBase} ${category === c.name ? chipActive : chipIdle}`}
              >
                {c.name}
                <span className={`text-xs ${category === c.name ? "text-blue-100" : "text-gray-400"}`}>
                  {c.count}
                </span>
              </Link>
            ))}
          </nav>
        )}

        <div className="mt-12">
          {result.failed ? (
            <EmptyState
              title="Our articles are taking a short break"
              actions={[
                { href: "/blog", label: "Try again", primary: true },
                { href: "/", label: "Back to home" },
              ]}
            >
              We could not load the latest posts right now. Please check back in a few minutes.
            </EmptyState>
          ) : posts.length === 0 ? (
            filtered ? (
              <EmptyState
                title="No articles found"
                actions={[{ href: "/blog", label: "Clear filters", primary: true }]}
              >
                {q ? `Nothing matched "${q}"` : "There are no articles in this category yet"}
                {q && category ? ` in ${category}` : ""}. Try a different search or browse all articles.
              </EmptyState>
            ) : (
              <EmptyState
                title="New articles are on the way"
                actions={[
                  { href: "/survey", label: "Get your price", primary: true },
                  { href: "/", label: "Back to home" },
                ]}
              >
                We are preparing our first posts. Check back soon for tax tips and updates.
              </EmptyState>
            )
          ) : (
            <>
              {filtered && (
                <p className="mb-6 text-sm text-gray-600 dark:text-gray-300" role="status">
                  {total} {total === 1 ? "article" : "articles"}
                  {category ? ` in ${category}` : ""}
                  {q ? ` matching "${q}"` : ""} ·{" "}
                  <Link href="/blog" className="font-medium text-blue-600 hover:underline dark:text-blue-300">
                    Clear filters
                  </Link>
                </p>
              )}

              {featured && (
                <Reveal className="mb-10">
                  <FeaturedPost post={featured} />
                </Reveal>
              )}

              {gridPosts.length > 0 && (
                <div className="grid grid-cols-1 gap-7.5 md:grid-cols-2 lg:grid-cols-3 xl:gap-10">
                  {gridPosts.map((post, i) => (
                    <Reveal key={post.slug} delay={(i % 3) * 0.08}>
                      <BlogCard post={post} />
                    </Reveal>
                  ))}
                </div>
              )}

              <Pagination
                page={page}
                totalPages={totalPages}
                hrefFor={(p) => buildHref({ q, category, page: p })}
              />
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default BlogPage;
