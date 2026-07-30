import type { Metadata } from "next";
import Link from "next/link";
import { BLOG_POSTS } from "@/data/blog-posts";
import type { BlogCategory } from "@/data/blog-posts";

export const metadata: Metadata = {
  title: "Medicare Resources & Guides",
  description:
    "Expert Medicare articles for seniors turning 65. Learn about enrollment, costs, Medicare Advantage, and more.",
};

const CATEGORIES: BlogCategory[] = ["Medicare Basics", "Enrollment", "Cost & Benefits"];

export default function BlogIndexPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-3">
        Medicare Resources
      </h1>
      <p className="text-gray-600 text-lg mb-10">
        Expert guides to help you navigate Medicare enrollment, costs, and plan selection.
      </p>

      {CATEGORIES.map((category) => {
        const posts = BLOG_POSTS.filter((p) => p.category === category);
        return (
          <section key={category} className="mb-12">
            <h2 className="font-serif text-xl font-bold text-navy-900 mb-4 border-b border-gray-200 pb-2">
              {category}
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="block bg-white border border-gray-200 rounded-xl p-5 no-underline hover:border-navy-900 hover:shadow-md transition-all"
                >
                  <span className="text-xs font-semibold text-orange-500 uppercase tracking-wide">
                    {post.category}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-navy-900 mt-1 mb-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{post.excerpt}</p>
                  <span className="text-xs text-gray-400 mt-3 block">{post.publishedAt}</span>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
