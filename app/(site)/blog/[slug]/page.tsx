import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Avatar from "@/components/Blog/Avatar";
import BlogCard from "@/components/Blog/BlogCard";
import CategoryBadge from "@/components/Blog/CategoryBadge";
import EmptyState from "@/components/Blog/EmptyState";
import PostMeta from "@/components/Blog/PostMeta";
import Reveal from "@/components/Blog/Reveal";
import ShareButtons from "@/components/Blog/ShareButtons";
import VideoEmbeds from "@/components/Blog/VideoEmbeds";
import { SITE_URL, getPublicPost, safeUrl } from "@/lib/blog";

type Params = Promise<{ slug: string }>;

const SUFFIX = "BLK Tax Services";

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const result = await getPublicPost(slug);

  if (result.state === "notfound") {
    return { title: `Article not found | ${SUFFIX}`, robots: { index: false, follow: false } };
  }
  if (result.state === "error") {
    return { title: `Blog | ${SUFFIX}`, robots: { index: false, follow: false } };
  }

  const { post } = result;
  const title = `${post.title} | ${SUFFIX}`;
  const description = post.seoDescription || post.excerpt || undefined;
  const url = `${SITE_URL}/blog/${post.slug}`;
  const images = post.coverImageUrl ? [{ url: post.coverImageUrl, alt: post.title }] : undefined;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title,
      description,
      url,
      siteName: SUFFIX,
      images,
      publishedTime: post.publishedAt || undefined,
      authors: post.author?.name ? [post.author.name] : undefined,
      section: post.category || undefined,
    },
    twitter: {
      card: post.coverImageUrl ? "summary_large_image" : "summary",
      title,
      description,
      images: post.coverImageUrl ? [post.coverImageUrl] : undefined,
    },
  };
}

const BlogPostPage = async ({ params }: { params: Params }) => {
  const { slug } = await params;
  const result = await getPublicPost(slug);

  if (result.state === "notfound") notFound();

  if (result.state === "error") {
    return (
      <section className="pb-20 pt-35 lg:pb-25 lg:pt-44">
        <div className="mx-auto max-w-c-1280 px-4 md:px-8">
          <EmptyState
            title="This article is unavailable right now"
            actions={[
              { href: `/blog/${encodeURIComponent(slug)}`, label: "Try again", primary: true },
              { href: "/blog", label: "All articles" },
            ]}
          >
            We could not load this article. Please try again in a few minutes.
          </EmptyState>
        </div>
      </section>
    );
  }

  const { post, related } = result;
  const url = `${SITE_URL}/blog/${post.slug}`;
  const sources = (post.sources || [])
    .map((s) => ({ ...s, href: safeUrl(s?.url) }))
    .filter((s) => s.href && s.title);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.seoDescription || post.excerpt || undefined,
    image: post.coverImageUrl ? [post.coverImageUrl] : undefined,
    datePublished: post.publishedAt || undefined,
    author: post.author?.name ? { "@type": "Person", name: post.author.name } : undefined,
    publisher: { "@type": "Organization", name: SUFFIX },
    mainEntityOfPage: url,
  };

  return (
    <article className="pb-20 pt-35 lg:pb-25 lg:pt-44">
      <script
        type="application/ld+json"
        // Escape "<" so post text can never close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <div className="mx-auto max-w-3xl px-4 md:px-8">
        <Reveal>
          <Link
            href="/blog"
            className="mb-8 inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:underline dark:text-blue-300"
          >
            <span aria-hidden="true">←</span> All articles
          </Link>

          <header>
            {post.category && (
              <Link
                href={`/blog?category=${encodeURIComponent(post.category)}`}
                className="mb-4 inline-block"
                aria-label={`More ${post.category} articles`}
              >
                <CategoryBadge name={post.category} />
              </Link>
            )}
            <h1 className="text-3xl font-bold leading-tight text-black dark:text-white sm:text-4xl lg:text-5xl lg:leading-tight">
              {post.title}
            </h1>
            {post.excerpt && (
              <p className="mt-5 text-lg leading-relaxed text-gray-600 dark:text-gray-300">{post.excerpt}</p>
            )}

            <div className="mt-8 flex items-center gap-4 border-y border-stroke py-5 dark:border-strokedark">
              <Avatar author={post.author} size={52} />
              <div>
                {post.author?.name && (
                  <p className="font-semibold text-black dark:text-white">{post.author.name}</p>
                )}
                {post.author?.jobTitle && (
                  <p className="text-sm text-gray-500 dark:text-gray-400">{post.author.jobTitle}</p>
                )}
                <PostMeta post={post} />
              </div>
            </div>
          </header>
        </Reveal>

        {post.coverImageUrl && (
          <figure className="mt-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.coverImageUrl}
              alt={post.title}
              fetchPriority="high"
              decoding="async"
              className="aspect-[16/9] w-full rounded-lg object-cover shadow-solid-13"
            />
            {post.coverImageCredit && (
              <figcaption className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                {post.coverImageCredit}
              </figcaption>
            )}
          </figure>
        )}

        <div className="blog-prose mt-10" dangerouslySetInnerHTML={{ __html: post.contentHtml }} />

        <VideoEmbeds media={post.media} />

        {sources.length > 0 && (
          <section
            aria-labelledby="sources-heading"
            className="mt-12 rounded-lg bg-gray-50 p-6 dark:bg-blacksection"
          >
            <h2 id="sources-heading" className="mb-4 text-xl font-semibold text-black dark:text-white">
              Sources
            </h2>
            <ol className="list-decimal space-y-2 pl-5 text-sm text-gray-700 dark:text-gray-300">
              {sources.map((s, i) => (
                <li key={`${s.href}-${i}`}>
                  <a
                    href={s.href!}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="font-medium text-blue-600 hover:underline dark:text-blue-300"
                  >
                    {s.title}
                  </a>
                  {s.note ? <span className="text-gray-500 dark:text-gray-400"> — {s.note}</span> : null}
                </li>
              ))}
            </ol>
          </section>
        )}

        <div className="mt-10 border-t border-stroke pt-6 dark:border-strokedark">
          <ShareButtons url={url} title={post.title} />
        </div>

        <Reveal className="mt-12">
          <div className="rounded-lg bg-black px-7 py-10 text-center dark:bg-blacksection md:px-12">
            <h2 className="text-2xl font-bold text-white md:text-3xl">Ready to file with confidence?</h2>
            <p className="mx-auto mt-3 max-w-xl text-gray-300">
              Answer a few quick questions and get a clear, flat price for your return. No surprises.
            </p>
            <Link
              href="/survey"
              className="mt-6 inline-block rounded-md bg-white px-8 py-3 font-semibold text-black transition-transform duration-300 hover:scale-105"
            >
              Get your price
            </Link>
          </div>
        </Reveal>
      </div>

      {related.length > 0 && (
        <div className="mx-auto mt-20 max-w-c-1280 px-4 md:px-8 xl:px-0">
          <h2 className="mb-8 text-2xl font-bold text-black dark:text-white md:text-3xl">Keep reading</h2>
          <div className="grid grid-cols-1 gap-7.5 md:grid-cols-2 lg:grid-cols-3 xl:gap-10">
            {related.map((r, i) => (
              <Reveal key={r.slug} delay={i * 0.08}>
                <BlogCard post={r} />
              </Reveal>
            ))}
          </div>
        </div>
      )}
    </article>
  );
};

export default BlogPostPage;
