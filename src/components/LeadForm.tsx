"use client";

import { useState, useCallback, useEffect } from "react";
import ProgressBar from "./ProgressBar";
import CallButton from "./CallButton";
import SocialProofToast from "./SocialProofToast";
import { validateZip, validatePhone, formatPhone, getStateFromZip } from "@/lib/zip-state";
import { TCPA_DISCLAIMER } from "@/lib/constants";
import {
  trackStepComplete,
  trackFormSubmit,
  trackLead,
  trackFormAbandonment,
  trackCTAClick,
} from "@/lib/analytics";
import type { AgeStatus, HasMedicare, CoverageLookingFor } from "@/types/lead";

interface LeadFormProps {
  source?: string;
  initialZip?: string;
  abVariant?: string;
}

const TOTAL_STEPS = 5;

export default function LeadForm({
  source = "homepage",
  initialZip = "",
  abVariant = "A",
}: LeadFormProps) {
  const [step, setStep] = useState(1);
  const [zip, setZip] = useState(initialZip);
  const [ageStatus, setAgeStatus] = useState<AgeStatus | "">("");
  const [hasMedicare, setHasMedicare] = useState<HasMedicare | "">("");
  const [coverageLookingFor, setCoverageLookingFor] = useState<CoverageLookingFor | "">("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [tcpaConsent, setTcpaConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [planCount, setPlanCount] = useState<number | null>(null);

  useEffect(() => {
    const handleUnload = () => {
      if (!submitted && step > 1 && step < TOTAL_STEPS) {
        trackFormAbandonment(step);
      }
    };
    window.addEventListener("beforeunload", handleUnload);
    return () => window.removeEventListener("beforeunload", handleUnload);
  }, [step, submitted]);

  const goToStep = useCallback((next: number) => {
    setStep(next);
    if (next > 1) trackStepComplete(next - 1);
  }, []);

  const selectAndAdvance = (next: number, setter: () => void) => {
    setter();
    setErrors({});
    setTimeout(() => goToStep(next), 120);
  };

  const handleZipNext = () => {
    const cleaned = zip.replace(/\D/g, "");
    if (!validateZip(cleaned)) {
      setErrors({ zip: "Please enter a valid 5-digit ZIP code" });
      return;
    }
    setZip(cleaned);
    setPlanCount(18 + (parseInt(cleaned.slice(-2), 10) % 35));
    setErrors({});
    goToStep(2);
  };

  const handlePhoneChange = (val: string) => {
    setPhone(formatPhone(val.replace(/\D/g, "").slice(0, 10)));
  };

  const handleSubmit = async () => {
    const newErrors: Record<string, string> = {};
    if (!fullName.trim()) newErrors.name = "Please enter your full name";
    if (!validatePhone(phone)) newErrors.phone = "Please enter a valid 10-digit phone number";
    if (!tcpaConsent) newErrors.tcpa = "You must agree to be contacted";

    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }

    setSubmitting(true);
    const state = getStateFromZip(zip) || undefined;
    const turning65 = ageStatus === "turning_65";

    try {
      const apiBase = process.env.NEXT_PUBLIC_LEAD_API_URL || "";
      const endpoint = apiBase ? `${apiBase.replace(/\/$/, "")}/api/leads` : "/api/leads";

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          zip,
          ageStatus,
          hasMedicare,
          coverageLookingFor,
          turning65,
          fullName: fullName.trim(),
          phone: phone.replace(/\D/g, ""),
          tcpaConsent,
          consentTimestamp: new Date().toISOString(),
          state,
          source,
          abVariant,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Submission failed");
      }

      trackFormSubmit(state);
      trackLead(phone);
      setSubmitted(true);
    } catch (err) {
      setErrors({
        submit: err instanceof Error ? err.message : "Something went wrong. Please call us instead.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="form-card bg-white rounded-2xl p-8 md:p-10 text-center">
        <div className="w-20 h-20 bg-[#2E7D32] text-white rounded-full flex items-center justify-center text-4xl font-bold mx-auto mb-5">
          ✓
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-[#1a1a1a] mb-3">
          You&apos;re all set, {fullName.split(" ")[0]}!
        </h2>
        <p className="text-[#5f6368] text-lg mb-2">
          A licensed agent will call you within the next few minutes.
        </p>
        <p className="text-[#E65100] font-semibold text-base mb-6">
          Want faster help? Call now while agents are available.
        </p>
        <CallButton variant="secondary" label="Call Now — Skip the Wait" className="w-full justify-center text-lg py-4" />
      </div>
    );
  }

  return (
    <div id="quote-form" className="form-card bg-white rounded-2xl overflow-hidden">
      {/* Form header — high-contrast insurance funnel pattern */}
      <div className="bg-gradient-to-r from-[#1565C0] to-[#1E88E5] px-6 py-4 text-white text-center">
        <span className="inline-block bg-[#FFD54F] text-[#1a1a1a] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-2">
          100% Free
        </span>
        <h2 className="text-xl md:text-2xl font-bold leading-tight">
          Medicare Plan Comparison
        </h2>
        <p className="text-white/90 text-base mt-1">
          Takes less than 30 seconds · No obligation
        </p>
      </div>

      <div className="p-6 md:p-8">
        {step === 1 && (
          <div className="mb-4">
            <SocialProofToast />
          </div>
        )}

        {planCount && step >= 2 && (
          <p className="text-center text-sm font-semibold text-[#2E7D32] bg-[#E8F5E9] rounded-lg py-2 px-3 mb-4">
            ✓ {planCount}+ plans may be available in your area
          </p>
        )}

        <ProgressBar currentStep={step} totalSteps={TOTAL_STEPS} />

        <div className="min-h-[200px]">
          {step === 1 && (
            <div>
              <h3 className="text-2xl font-bold text-[#1a1a1a] mb-1">
                Enter Your Zip Code
              </h3>
              <p className="text-[#5f6368] text-base mb-5">
                See plans and rates available where you live.
              </p>
              <input
                id="zip"
                type="text"
                inputMode="numeric"
                maxLength={5}
                value={zip}
                onChange={(e) => setZip(e.target.value.replace(/\D/g, "").slice(0, 5))}
                onKeyDown={(e) => e.key === "Enter" && handleZipNext()}
                placeholder="Enter ZIP code"
                className="w-full text-2xl text-center font-semibold p-5 border-2 border-gray-300 rounded-xl focus:border-[#1E88E5] focus:ring-4 focus:ring-[#1E88E5]/20 focus:outline-none tracking-widest"
                autoFocus
              />
              {errors.zip && <p className="text-red-600 text-base mt-2 text-center">{errors.zip}</p>}
              <p className="text-xs text-[#9e9e9e] text-center mt-2">
                🔒 Your information is secure and never sold
              </p>
              <button
                type="button"
                onClick={() => {
                  trackCTAClick("form_step1");
                  handleZipNext();
                }}
                className="w-full mt-5 cta-primary cta-primary-pulse text-white py-4 rounded-xl text-xl font-bold"
              >
                Check My Eligibility
              </button>
            </div>
          )}

          {step === 2 && (
            <div>
              <h3 className="text-2xl font-bold text-[#1a1a1a] mb-4">
                Are you turning 65 or already 65+?
              </h3>
              <OptionGrid
                options={[
                  { val: "turning_65" as AgeStatus, label: "Turning 65 soon", sub: "Within the next 6 months" },
                  { val: "already_65" as AgeStatus, label: "Already 65 or older", sub: "Currently on or eligible for Medicare" },
                ]}
                selected={ageStatus}
                onSelect={(val) => selectAndAdvance(3, () => setAgeStatus(val as AgeStatus))}
              />
              <BackButton onClick={() => goToStep(1)} />
            </div>
          )}

          {step === 3 && (
            <div>
              <h3 className="text-2xl font-bold text-[#1a1a1a] mb-4">
                Do you currently have Medicare?
              </h3>
              <OptionGrid
                options={[
                  { val: "yes" as HasMedicare, label: "Yes" },
                  { val: "no" as HasMedicare, label: "No" },
                  { val: "not_sure" as HasMedicare, label: "Not sure" },
                ]}
                selected={hasMedicare}
                onSelect={(val) => selectAndAdvance(4, () => setHasMedicare(val as HasMedicare))}
              />
              <BackButton onClick={() => goToStep(2)} />
            </div>
          )}

          {step === 4 && (
            <div>
              <h3 className="text-2xl font-bold text-[#1a1a1a] mb-4">
                What coverage are you looking for?
              </h3>
              <OptionGrid
                options={[
                  { val: "medicare_advantage" as CoverageLookingFor, label: "Medicare Advantage", sub: "All-in-one plan with extras" },
                  { val: "medicare_supplement" as CoverageLookingFor, label: "Medicare Supplement", sub: "Fill gaps in Original Medicare" },
                  { val: "part_d" as CoverageLookingFor, label: "Prescription Drug (Part D)" },
                  { val: "not_sure" as CoverageLookingFor, label: "Not sure — help me decide", sub: "We'll guide you for free" },
                ]}
                selected={coverageLookingFor}
                onSelect={(val) => selectAndAdvance(5, () => setCoverageLookingFor(val as CoverageLookingFor))}
              />
              <BackButton onClick={() => goToStep(3)} />
            </div>
          )}

          {step === 5 && (
            <div>
              <div className="bg-[#FFF8E1] border border-[#FFE082] rounded-xl p-4 mb-5 text-center">
                <p className="text-[#E65100] font-bold text-base">🎉 You&apos;re almost done!</p>
                <p className="text-[#5f6368] text-sm mt-1">
                  Enter your info and a licensed agent will call with your free comparison.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-base font-bold text-[#1a1a1a] mb-2">
                    Full Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Jane Smith"
                    autoComplete="name"
                    className="w-full text-lg p-4 border-2 border-gray-300 rounded-xl focus:border-[#1E88E5] focus:outline-none"
                  />
                  {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="phone" className="block text-base font-bold text-[#1a1a1a] mb-2">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => handlePhoneChange(e.target.value)}
                    placeholder="(555) 000-1234"
                    autoComplete="tel"
                    className="w-full text-lg p-4 border-2 border-gray-300 rounded-xl focus:border-[#1E88E5] focus:outline-none"
                  />
                  {errors.phone && <p className="text-red-600 text-sm mt-1">{errors.phone}</p>}
                </div>
              </div>

              <div className="mt-4 p-4 bg-gray-50 border border-gray-200 rounded-xl">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={tcpaConsent}
                    onChange={(e) => setTcpaConsent(e.target.checked)}
                    className="w-5 h-5 mt-0.5 accent-[#2E7D32] shrink-0"
                  />
                  <span className="text-xs text-[#5f6368] leading-relaxed">{TCPA_DISCLAIMER}</span>
                </label>
                {errors.tcpa && <p className="text-red-600 text-sm mt-2">{errors.tcpa}</p>}
              </div>

              {errors.submit && <p className="text-red-600 text-base mt-2">{errors.submit}</p>}

              <button
                type="button"
                onClick={() => {
                  trackCTAClick("form_submit");
                  handleSubmit();
                }}
                disabled={submitting}
                className="w-full mt-5 cta-primary cta-primary-pulse text-white py-5 rounded-xl text-xl font-bold disabled:opacity-60"
              >
                {submitting ? "Submitting..." : "Get My Free Quote →"}
              </button>
              <p className="text-center text-xs text-[#9e9e9e] mt-3">
                No credit card · No hidden fees · Cancel anytime
              </p>
              <BackButton onClick={() => goToStep(4)} />
            </div>
          )}
        </div>

        <FormTrustStrip />
      </div>
    </div>
  );
}

function OptionGrid<T extends string>({
  options,
  selected,
  onSelect,
}: {
  options: { val: T; label: string; sub?: string }[];
  selected: T | "";
  onSelect: (val: T) => void;
}) {
  return (
    <div className="grid gap-3">
      {options.map(({ val, label, sub }) => (
        <button
          key={val}
          type="button"
          onClick={() => onSelect(val)}
          className={`py-4 px-5 rounded-xl text-left border-2 transition-all ${
            selected === val
              ? "border-[#2E7D32] bg-[#E8F5E9] shadow-sm"
              : "border-gray-200 bg-white hover:border-[#1E88E5] hover:bg-[#E3F2FD]/30"
          }`}
        >
          <span className="block text-lg font-bold text-[#1a1a1a]">{label}</span>
          {sub && <span className="block text-sm text-[#5f6368] mt-0.5">{sub}</span>}
        </button>
      ))}
    </div>
  );
}

function FormTrustStrip() {
  return (
    <div className="grid grid-cols-3 gap-2 mt-6 pt-5 border-t border-gray-100 text-center">
      {[
        { icon: "🛡", text: "Licensed" },
        { icon: "🔒", text: "Secure" },
        { icon: "✓", text: "No Spam" },
      ].map((item) => (
        <div key={item.text} className="text-xs text-[#5f6368] font-medium">
          <span className="block text-lg mb-0.5">{item.icon}</span>
          {item.text}
        </div>
      ))}
    </div>
  );
}

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="mt-4 text-[#9e9e9e] text-sm font-medium hover:text-[#1E88E5]"
    >
      ← Go back
    </button>
  );
}
