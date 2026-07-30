const TESTIMONIALS = [
  {
    name: "Margaret T.",
    location: "Tampa, FL",
    text: "They helped me find a plan with dental and vision at no extra cost. The agent was patient and explained everything clearly.",
    saved: "Saved $180/mo",
  },
  {
    name: "Robert K.",
    location: "Dallas, TX",
    text: "I was confused about Medicare until I called. Within 10 minutes I had a clear picture of my options. No pressure at all.",
    saved: "$0 premium plan",
  },
  {
    name: "Susan M.",
    location: "Phoenix, AZ",
    text: "Saved over $200 a month by switching plans. The whole process took less than 30 minutes. Wish I had called sooner!",
    saved: "Saved $214/mo",
  },
  {
    name: "James W.",
    location: "Columbus, OH",
    text: "Professional and knowledgeable. They checked all my doctors and prescriptions before recommending a plan.",
    saved: "Found better coverage",
  },
];

export default function Testimonials() {
  return (
    <section className="py-16 md:py-20 bg-[#FAFAFA]">
      <div className="max-w-6xl mx-auto px-4">
        <p className="text-center text-[#1E88E5] font-bold text-sm uppercase tracking-widest mb-2">
          Real Reviews
        </p>
        <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a1a1a] text-center mb-3">
          What Seniors Are Saying
        </h2>
        <p className="text-center text-[#5f6368] text-lg mb-12">
          ★★★★★ 4.9/5 from 2,400+ verified reviews
        </p>
        <div className="grid md:grid-cols-2 gap-5">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="text-[#F9A825] text-lg tracking-wide" aria-hidden>
                  ★★★★★
                </div>
                <span className="text-xs font-bold text-[#2E7D32] bg-[#E8F5E9] px-2.5 py-1 rounded-full">
                  {t.saved}
                </span>
              </div>
              <p className="text-[#1a1a1a] text-lg leading-relaxed mb-4">
                &ldquo;{t.text}&rdquo;
              </p>
              <p className="font-bold text-[#1a1a1a]">{t.name}</p>
              <p className="text-[#5f6368] text-sm">{t.location}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
