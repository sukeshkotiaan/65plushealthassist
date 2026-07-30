"use client";

import { useEffect, useState } from "react";
import CTAButton from "./CTAButton";

export default function FloatingDesktopCTA() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;

  return (
    <div className="hidden lg:block fixed bottom-6 right-6 z-50 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 p-5 w-72">
        <p className="text-sm font-semibold text-[#2E7D32] mb-1 flex items-center gap-1.5">
          <span className="w-2 h-2 bg-[#2E7D32] rounded-full live-dot" />
          Agents available now
        </p>
        <p className="text-lg font-bold text-[#1a1a1a] mb-3 leading-snug">
          See if you qualify for better Medicare coverage
        </p>
        <CTAButton location="floating_desktop" variant="primary" pulse fullWidth>
          Check Eligibility
        </CTAButton>
        <p className="text-xs text-[#5f6368] text-center mt-2">Free · 30 seconds · No obligation</p>
      </div>
    </div>
  );
}
