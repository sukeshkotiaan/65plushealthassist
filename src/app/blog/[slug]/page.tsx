import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { getPostBySlug, getAllPostSlugs } from "@/data/blog-posts";
import { renderMarkdown, buildArticleSchema } from "@/lib/markdown";
import LeadForm from "@/components/LeadForm";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.metaDescription,
    alternates: { canonical: `/blog/${slug}` },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const articleSchema = buildArticleSchema(post);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <div className="max-w-6xl mx-auto px-4 py-10 grid lg:grid-cols-3 gap-10">
        <article className="lg:col-span-2">
          <nav className="text-sm text-gray-500 mb-4">
            <Link href="/" className="text-navy-900 no-underline">Home</Link>
            {" › "}
            <Link href="/blog" className="text-navy-900 no-underline">Blog</Link>
            {" › "}
            <span>{post.title}</span>
          </nav>

          <span className="text-xs font-semibold text-orange-500 uppercase tracking-wide">
            {post.category}
          </span>
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mt-2 mb-3">
            {post.title}
          </h1>
          <p className="text-sm text-gray-400 mb-8">{post.publishedAt}</p>

          <div dangerouslySetInnerHTML={{ __html: renderMarkdown(post.content) }} />

          <div className="mt-10 p-6 bg-blue-50 border border-blue-200 rounded-xl">
            <h2 className="font-serif text-xl font-bold text-navy-900 mb-2">
              Ready to compare Medicare plans?
            </h2>
            <p className="text-gray-600 mb-4">
              Get a free comparison from a licensed agent in your area. No obligation.
            </p>
            <Link href="/#quote-form" className="inline-block bg-orange-500 text-white px-6 py-3 rounded-lg font-bold no-underline hover:bg-orange-600">
              Check Eligibility — Free
            </Link>
          </div>
        </article>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <LeadForm source={`blog-${slug}`} />
        </aside>
      </div>
    </>
  );
}
