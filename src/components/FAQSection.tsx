const FAQS = [
  {
    q: "What is Medicare?",
    a: "Medicare is federal health insurance for people 65 and older, and some younger people with disabilities. It helps cover hospital stays, doctor visits, and prescription drugs.",
  },
  {
    q: "Who qualifies for Medicare?",
    a: "You qualify at age 65 if you or your spouse worked and paid Medicare taxes for at least 10 years. You can also qualify earlier with certain disabilities or conditions.",
  },
  {
    q: "Is this really free?",
    a: "Yes. Our consultation and plan comparison service is 100% free. Licensed agents are compensated by insurance companies — you never pay us anything.",
  },
  {
    q: "When can I enroll?",
    a: "Your Initial Enrollment Period starts 3 months before your 65th birthday and lasts 7 months total. You can also enroll during the Annual Enrollment Period (Oct 15 – Dec 7) each year.",
  },
  {
    q: "Will I lose my current doctor?",
    a: "Not necessarily. We check your doctors against every plan's network before recommending options. Many plans include the same doctors you see today.",
  },
  {
    q: "How long does the process take?",
    a: "The eligibility quiz takes less than 30 seconds. A licensed agent typically calls within a few hours during business hours with your personalized plan comparison.",
  },
];

export default function FAQSection() {
  return (
    <section className="py-14 bg-white" id="faq">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-[#212121] text-center mb-10">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {FAQS.map((faq) => (
            <details
              key={faq.q}
              className="bg-gray-50 border border-gray-200 rounded-lg p-5 group"
            >
              <summary className="text-lg font-semibold text-[#212121] cursor-pointer list-none flex justify-between items-center">
                {faq.q}
                <span className="text-[#1E88E5] text-2xl group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="text-[#616161] text-lg mt-3 leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
