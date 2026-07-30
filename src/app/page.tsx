import LeadForm from "@/components/LeadForm";
import CallButton from "@/components/CallButton";
import GeoHeadline from "@/components/GeoHeadline";
import TrustBar from "@/components/TrustBar";
import Testimonials from "@/components/Testimonials";
import WhyChooseUs from "@/components/WhyChooseUs";
import FAQSection from "@/components/FAQSection";
import CTAButton from "@/components/CTAButton";
import CountdownTimer from "@/components/CountdownTimer";
import ExitIntentPopup from "@/components/ExitIntentPopup";
import StickyCallBar from "@/components/StickyCallBar";
import FloatingDesktopCTA from "@/components/FloatingDesktopCTA";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/constants";
import Link from "next/link";
import { getAllStateSlugs } from "@/data/states";

function InlineCTAStrip({ location, text = "Check My Eligibility — Free" }: { location: string; text?: string }) {
  return (
    <div className="bg-[#F5F9FF] border-y border-[#BBDEFB] py-8 px-4">
      <div className="max-w-2xl mx-auto text-center">
        <p className="text-lg text-[#5f6368] mb-4">
          <span className="text-[#2E7D32] font-bold">● 12 agents available now</span>
          {" · "}Free consultation · No obligation
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <CTAButton location={location} variant="primary" pulse>
            {text}
          </CTAButton>
          <CallButton variant="secondary" label="Call Now" />
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  const stateSlugs = getAllStateSlugs();

  return (
    <>
      <ExitIntentPopup />
      <StickyCallBar />
      <FloatingDesktopCTA />

      {/* Hero — form first on mobile (insurance funnel best practice) */}
      <section className="bg-gradient-to-b from-[#E3F2FD] to-white pt-6 pb-12 md:pt-10 md:pb-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* Copy — second on mobile, first on desktop */}
            <div className="lg:pt-4">
              <GeoHeadline />

              <div className="inline-flex items-center gap-2 bg-[#E8F5E9] text-[#1B5E20] text-sm font-bold px-3 py-1.5 rounded-full mb-4">
                <span className="w-2 h-2 bg-[#2E7D32] rounded-full live-dot" />
                Agents Online Now
              </div>

              <h1 className="text-[2rem] md:text-[2.75rem] lg:text-5xl font-extrabold text-[#1a1a1a] leading-[1.15] mb-4 tracking-tight">
                Get the Best Medicare Plan in Minutes
              </h1>

              <p className="text-xl md:text-2xl text-[#5f6368] mb-6 leading-relaxed">
                Speak with a <strong className="text-[#1a1a1a]">Licensed Agent</strong>.
                Free Consultation. No Obligation.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
                {[
                  { icon: "✓", text: "Licensed Agents" },
                  { icon: "🔒", text: "Secure & Private" },
                  { icon: "🛡", text: "No Spam Guarantee" },
                ].map((b) => (
                  <div
                    key={b.text}
                    className="flex items-center gap-2 bg-white rounded-lg px-4 py-3 border border-gray-200 shadow-sm text-base font-semibold text-[#1a1a1a]"
                  >
                    <span className="text-[#2E7D32] text-lg">{b.icon}</span>
                    {b.text}
                  </div>
                ))}
              </div>

              <div className="hidden lg:flex flex-col sm:flex-row gap-3 mb-6">
                <CTAButton location="hero_primary" variant="primary" pulse>
                  Check My Eligibility
                </CTAButton>
                <CallButton variant="hero" />
              </div>

              <a
                href={PHONE_TEL}
                className="hidden lg:inline-flex items-center gap-3 bg-white border-2 border-[#2E7D32] rounded-xl px-5 py-3 no-underline hover:bg-[#E8F5E9] transition-colors"
              >
                <span className="w-10 h-10 bg-[#2E7D32] text-white rounded-full flex items-center justify-center text-lg">
                  📞
                </span>
                <div>
                  <p className="text-xs text-[#5f6368] font-medium">Prefer to call? Agents available</p>
                  <p className="text-xl font-bold text-[#1a1a1a]">{PHONE_DISPLAY}</p>
                </div>
              </a>
            </div>

            {/* Form — first on mobile */}
            <div className="w-full">
              <LeadForm source="homepage" />
            </div>
          </div>
        </div>
      </section>

      <TrustBar />

      <InlineCTAStrip location="post_trust" />

      {/* Benefits */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <p className="text-center text-[#1E88E5] font-bold text-sm uppercase tracking-widest mb-2">
            Your Benefits
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a1a1a] text-center mb-3">
            Why Seniors Switch Plans With Us
          </h2>
          <p className="text-center text-[#5f6368] text-lg mb-12 max-w-2xl mx-auto">
            Don&apos;t overpay or miss benefits you&apos;re entitled to. We find the right plan for your needs.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { title: "Lower Premiums", desc: "Many plans with $0 extra monthly cost", highlight: "Save $100+/mo" },
              { title: "Better Coverage", desc: "Dental, vision, hearing & Rx included", highlight: "More benefits" },
              { title: "No Hidden Fees", desc: "100% free service — you pay nothing", highlight: "$0 cost to you" },
              { title: "Personal Matching", desc: "Matched to your doctors & medications", highlight: "Custom fit" },
            ].map((b) => (
              <div
                key={b.title}
                className="relative border-2 border-gray-100 rounded-2xl p-6 hover:border-[#1E88E5]/30 hover:shadow-md transition-all"
              >
                <span className="absolute -top-3 left-4 bg-[#2E7D32] text-white text-xs font-bold px-2.5 py-0.5 rounded-full">
                  {b.highlight}
                </span>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-2 mt-1">{b.title}</h3>
                <p className="text-[#5f6368] text-base leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WhyChooseUs />

      <InlineCTAStrip location="post_why" text="Start My Free Quiz" />

      {/* How it works */}
      <section className="py-16 md:py-20 bg-[#FAFAFA]">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a1a1a] mb-12">
            How It Works
          </h2>
          <div className="grid md:grid-cols-3 gap-6 md:gap-10">
            {[
              { step: "1", title: "Answer a few questions", desc: "30-second quiz — we handle the rest", icon: "📋" },
              { step: "2", title: "Compare plans", desc: "We match you with the best options in your ZIP", icon: "📊" },
              { step: "3", title: "Speak with an agent", desc: "Licensed expert calls with your free comparison", icon: "📞" },
            ].map((s) => (
              <div key={s.step} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                <span className="text-3xl mb-3 block">{s.icon}</span>
                <div className="w-10 h-10 bg-[#1E88E5] text-white rounded-full flex items-center justify-center text-lg font-bold mx-auto mb-4">
                  {s.step}
                </div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">{s.title}</h3>
                <p className="text-[#5f6368] text-base">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Urgency — loss aversion */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-[#1565C0] to-[#0D47A1] text-center px-4">
        <span className="inline-block bg-[#E65100] text-white text-sm font-bold px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">
          Limited Time
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-3">
          Don&apos;t Miss Your Medicare Benefits
        </h2>
        <p className="text-xl text-white/85 max-w-xl mx-auto mb-2">
          Missing your enrollment window can mean <strong>permanent penalties</strong> and gaps in coverage.
        </p>
        <p className="text-lg text-white/70 mb-6">
          Enrollment period ending soon for many seniors:
        </p>
        <CountdownTimer />
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center max-w-lg mx-auto">
          <CTAButton location="urgency" variant="white" pulse>
            Check Eligibility Now
          </CTAButton>
          <CallButton variant="secondary" label="Call an Agent" className="border-2 border-white text-white bg-transparent hover:bg-white/10" />
        </div>
      </section>

      <Testimonials />

      <InlineCTAStrip location="post_testimonials" />

      {/* States */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-extrabold text-[#1a1a1a] mb-2">
            Medicare Plans in Your State
          </h2>
          <p className="text-[#5f6368] text-lg mb-8">
            Localized plan info and free licensed agent support.
          </p>
          <div className="flex flex-wrap gap-2">
            {stateSlugs.map((slug) => (
              <Link
                key={slug}
                href={`/medicare-${slug}`}
                className="bg-[#F5F9FF] border border-[#BBDEFB] text-[#1565C0] text-base font-semibold px-4 py-2 rounded-full no-underline hover:bg-[#1E88E5] hover:text-white hover:border-[#1E88E5] capitalize transition-colors"
              >
                {slug.replace(/-/g, " ")}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FAQSection />

      {/* Final CTA — high contrast close */}
      <section className="py-16 md:py-20 bg-[#1a1a1a] text-center px-4">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-3">
          Ready to Find Your Plan?
        </h2>
        <p className="text-xl text-white/70 mb-8 max-w-lg mx-auto">
          Join thousands of seniors who found better Medicare coverage — free, fast, and with zero pressure.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
          <CTAButton location="footer" variant="primary" pulse fullWidth>
            Check My Eligibility
          </CTAButton>
        </div>
        <p className="text-white/50 text-sm mt-6">
          Or call <a href={PHONE_TEL} className="text-[#81C784] font-bold no-underline">{PHONE_DISPLAY}</a> — agents available now
        </p>
      </section>
    </>
  );
}
