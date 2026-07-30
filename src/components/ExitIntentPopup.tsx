"use client";

import { useEffect, useState } from "react";
import { trackCTAClick } from "@/lib/analytics";
import CallButton from "./CallButton";

export default function ExitIntentPopup() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("exit_popup_shown")) return;

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !sessionStorage.getItem("exit_popup_shown")) {
        setShow(true);
        sessionStorage.setItem("exit_popup_shown", "1");
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl animate-fade-in">
        <div className="bg-[#E65100] text-white text-center py-3 px-4 font-bold text-base">
          ⚠ You may be leaving money on the table
        </div>
        <div className="p-6">
          <h2 className="text-2xl font-bold text-[#1a1a1a] mb-2 leading-tight">
            Wait — check your eligibility first
          </h2>
          <p className="text-[#5f6368] text-lg mb-2">
            Seniors in your area are qualifying for plans with <strong className="text-[#2E7D32]">$0 premiums</strong> and dental coverage.
          </p>
          <p className="text-[#5f6368] text-base mb-6">
            Takes 30 seconds. No cost. No obligation.
          </p>
          <a
            href="#quote-form"
            onClick={() => {
              trackCTAClick("exit_intent");
              setShow(false);
            }}
            className="block text-center cta-primary cta-primary-pulse text-white py-4 rounded-xl text-xl font-bold no-underline mb-3"
          >
            Check My Eligibility — Free
          </a>
          <CallButton variant="secondary" label="Or Call an Agent Now" className="w-full justify-center" />
          <button
            type="button"
            onClick={() => setShow(false)}
            className="w-full text-[#9e9e9e] text-sm py-3 mt-2"
          >
            No thanks, I don&apos;t want to save money
          </button>
        </div>
      </div>
    </div>
  );
}
