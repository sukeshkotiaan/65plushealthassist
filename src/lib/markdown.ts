import { SITE_NAME } from "@/lib/constants";

/** Simple markdown-to-HTML for blog/state content */
export function renderMarkdown(content: string): string {
  return content
    .split("\n\n")
    .map((block) => {
      const trimmed = block.trim();
      if (!trimmed) return "";
      if (trimmed.startsWith("## ")) {
        return `<h2 class="text-2xl font-serif font-bold text-navy-900 mt-8 mb-4">${trimmed.slice(3)}</h2>`;
      }
      if (trimmed.startsWith("### ")) {
        return `<h3 class="text-xl font-serif font-bold text-navy-900 mt-6 mb-3">${trimmed.slice(4)}</h3>`;
      }
      if (trimmed.startsWith("- ")) {
        const items = trimmed
          .split("\n")
          .map((line) => `<li class="mb-2">${line.replace(/^- /, "")}</li>`)
          .join("");
        return `<ul class="list-disc pl-6 mb-4 text-gray-700 leading-relaxed">${items}</ul>`;
      }
      return `<p class="text-gray-700 leading-relaxed mb-4 text-base">${trimmed}</p>`;
    })
    .join("\n");
}

export function buildFaqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildArticleSchema(post: {
  title: string;
  metaDescription: string;
  publishedAt: string;
  slug: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription,
    datePublished: post.publishedAt,
    author: { "@type": "Organization", name: SITE_NAME },
  };
}
