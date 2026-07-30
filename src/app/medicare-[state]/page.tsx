import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getStateBySlug, getAllStateSlugs } from "@/data/states";
import LeadForm from "@/components/LeadForm";
import CallButton from "@/components/CallButton";
import { renderMarkdown, buildFaqSchema } from "@/lib/markdown";
import Link from "next/link";

interface Props {
  params: Promise<{ state: string }>;
}

export async function generateStaticParams() {
  return getAllStateSlugs().map((state) => ({ state }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state: slug } = await params;
  const data = getStateBySlug(slug);
  if (!data) return {};
  return {
    title: data.metaTitle,
    description: data.metaDescription,
    alternates: { canonical: `/medicare-${slug}` },
  };
}

export default async function StatePage({ params }: Props) {
  const { state: slug } = await params;
  const data = getStateBySlug(slug);
  if (!data) notFound();

  const faqSchema = buildFaqSchema(data.faqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <section className="bg-navy-900 py-12 text-center px-4">
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-white mb-3">
          Medicare Advantage Plans in {data.name}
        </h1>
        <p className="text-white/75 text-lg max-w-2xl mx-auto mb-6">
          Free help from licensed agents serving {data.name} seniors. Compare every plan at your ZIP code.
        </p>
        <CallButton variant="hero" />
      </section>

      <div className="max-w-6xl mx-auto px-4 py-10 grid lg:grid-cols-3 gap-10">
        <article className="lg:col-span-2">
          <nav className="text-sm text-gray-500 mb-6">
            <Link href="/" className="text-navy-900 no-underline hover:underline">Home</Link>
            {" › "}
            <span>{data.name}</span>
          </nav>

          <div
            className="prose-content"
            dangerouslySetInnerHTML={{ __html: renderMarkdown(data.content) }}
          />

          <section className="mt-12">
            <h2 className="font-serif text-2xl font-bold text-navy-900 mb-6">
              Frequently Asked Questions — {data.name}
            </h2>
            <div className="space-y-4">
              {data.faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="bg-white border border-blue-100 rounded-lg p-4 border-l-4 border-l-orange-500"
                >
                  <summary className="font-semibold text-navy-900 cursor-pointer text-base">
                    {faq.question}
                  </summary>
                  <p className="text-gray-600 mt-3 text-sm leading-relaxed">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>
        </article>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <LeadForm source={`state-${slug}`} />
        </aside>
      </div>
    </>
  );
}
