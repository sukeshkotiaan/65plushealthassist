"use client";

import { useEffect, useState } from "react";
import { trackCTAClick } from "@/lib/analytics";

interface CTAButtonProps {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "white";
  location: string;
  className?: string;
  pulse?: boolean;
  fullWidth?: boolean;
}

export default function CTAButton({
  href = "#quote-form",
  children,
  variant = "primary",
  location,
  className = "",
  pulse = false,
  fullWidth = false,
}: CTAButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-xl font-bold no-underline tracking-tight";

  const variants = {
    primary: `cta-primary text-white ${pulse ? "cta-primary-pulse" : ""}`,
    secondary: "cta-secondary",
    white: "bg-white text-[#1565C0] hover:bg-gray-50 shadow-lg",
  };

  return (
    <a
      href={href}
      onClick={() => trackCTAClick(location)}
      className={`${base} ${variants[variant]} ${fullWidth ? "w-full" : ""} ${className}`}
    >
      {children}
      <span aria-hidden className="text-2xl leading-none">→</span>
    </a>
  );
}
