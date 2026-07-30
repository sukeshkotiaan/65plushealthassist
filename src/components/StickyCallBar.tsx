"use client";

import { PHONE_TEL, PHONE_DISPLAY } from "@/lib/constants";
import { trackCallClick, trackCTAClick } from "@/lib/analytics";

export default function StickyCallBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white border-t-2 border-[#1E88E5]/20 shadow-[0_-6px_24px_rgba(0,0,0,0.12)]">
      <div className="px-3 pt-2 pb-3">
        <p className="text-center text-sm font-bold text-[#E65100] mb-2">
          ⏱ Call within 5 min — agents standing by
        </p>
        <div className="grid grid-cols-2 gap-2">
          <a
            href={PHONE_TEL}
            onClick={() => trackCallClick("sticky_dual")}
            className="flex items-center justify-center gap-1.5 bg-[#2E7D32] text-white py-3.5 rounded-xl text-base font-bold no-underline"
          >
            <PhoneIcon />
            Call Now
          </a>
          <a
            href="#quote-form"
            onClick={() => trackCTAClick("sticky_dual_quiz")}
            className="flex items-center justify-center bg-[#1E88E5] text-white py-3.5 rounded-xl text-base font-bold no-underline"
          >
            Free Quiz
          </a>
        </div>
        <p className="text-center text-xs text-[#5f6368] mt-1.5">{PHONE_DISPLAY}</p>
      </div>
    </div>
  );
}

function PhoneIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
    </svg>
  );
}
