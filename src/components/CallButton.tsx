"use client";

import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/constants";
import { trackCallClick } from "@/lib/analytics";

interface CallButtonProps {
  variant?: "header" | "bar" | "hero" | "sticky" | "inline" | "secondary";
  className?: string;
  label?: string;
}

export default function CallButton({
  variant = "header",
  className = "",
  label,
}: CallButtonProps) {
  const handleClick = () => trackCallClick(variant);

  if (variant === "bar") {
    return (
      <a
        href={PHONE_TEL}
        onClick={handleClick}
        className={`inline-flex items-center gap-2 bg-white text-[#1565C0] px-4 py-2 rounded-lg text-base font-bold no-underline hover:bg-white/90 shadow-sm ${className}`}
      >
        <PhoneIcon />
        {label || `Call ${PHONE_DISPLAY}`}
      </a>
    );
  }

  if (variant === "hero") {
    return (
      <a
        href={PHONE_TEL}
        onClick={handleClick}
        className={`inline-flex items-center justify-center gap-2 cta-secondary px-6 py-4 rounded-xl text-lg font-bold no-underline ${className}`}
      >
        <PhoneIcon />
        {label || "Call Now"}
      </a>
    );
  }

  if (variant === "secondary") {
    return (
      <a
        href={PHONE_TEL}
        onClick={handleClick}
        className={`inline-flex items-center justify-center gap-2 bg-[#2E7D32] text-white px-6 py-4 rounded-xl text-lg font-bold no-underline hover:bg-[#1B5E20] shadow-md ${className}`}
      >
        <PhoneIcon />
        {label || `Call ${PHONE_DISPLAY}`}
      </a>
    );
  }

  if (variant === "sticky") {
    return (
      <a
        href={PHONE_TEL}
        onClick={handleClick}
        className={`flex items-center justify-center gap-2 bg-[#2E7D32] text-white py-3.5 px-4 rounded-xl font-bold text-lg no-underline hover:bg-[#1B5E20] w-full ${className}`}
      >
        <PhoneIcon />
        <span>{label || "Call Now — Agents Online"}</span>
      </a>
    );
  }

  return (
    <a
      href={PHONE_TEL}
      onClick={handleClick}
      className={`inline-flex items-center gap-2 bg-[#2E7D32] text-white px-5 py-2.5 rounded-lg text-base font-bold no-underline hover:bg-[#1B5E20] whitespace-nowrap shadow-sm ${className}`}
    >
      <PhoneIcon />
      {label || PHONE_DISPLAY}
    </a>
  );
}

function PhoneIcon() {
  return (
    <svg className="w-5 h-5 shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
    </svg>
  );
}
