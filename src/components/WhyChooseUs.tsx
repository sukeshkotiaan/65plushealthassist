const ITEMS = [
  { title: "Licensed & Certified Agents", desc: "Every agent is state-licensed and Medicare-certified" },
  { title: "100% Free Consultation", desc: "You never pay us — our service is completely free" },
  { title: "No Obligation", desc: "Compare plans with zero pressure to enroll" },
  { title: "Fast & Easy Enrollment", desc: "Most seniors complete enrollment in one phone call" },
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a1a1a] text-center mb-12">
          Why Choose Us
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ITEMS.map((item) => (
            <div
              key={item.title}
              className="text-center p-6 rounded-2xl bg-[#FAFAFA] border border-gray-100"
            >
              <div className="w-14 h-14 bg-[#E8F5E9] text-[#2E7D32] rounded-2xl flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                ✓
              </div>
              <p className="text-lg font-bold text-[#1a1a1a] mb-2">{item.title}</p>
              <p className="text-[#5f6368] text-base leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
