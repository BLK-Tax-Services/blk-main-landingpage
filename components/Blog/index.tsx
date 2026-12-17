import Link from "next/link";
import SectionHeader from "../Common/SectionHeader";
import { getPublicPosts } from "@/lib/blog";
import BlogCard from "./BlogCard";
import Reveal from "./Reveal";

/** Latest three posts for the home page. Renders nothing when there are none (or the API is down). */
const Blog = async () => {
  const { posts } = await getPublicPosts({ limit: 3 });
  if (posts.length === 0) return null;

  return (
    <section className="bg-gray-50 py-20 dark:bg-black lg:py-24">
      <div className="mx-auto max-w-screen-xl px-4 md:px-8">
        <SectionHeader
          headerInfo={{
            title: `NEWS & BLOGS`,
            subtitle: `Latest News & Blogs`,
            description: `Stay updated with the latest insights and news in the world of tax and finance.`,
          }}
        />

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.slice(0, 3).map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.08}>
              <BlogCard post={post} />
            </Reveal>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/blog"
            className="inline-block rounded-md bg-primary px-8 py-3 text-lg font-semibold text-white transition-transform duration-300 hover:scale-105 dark:text-black"
          >
            View All Posts
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Blog;
