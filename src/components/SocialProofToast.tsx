"use client";

import { useEffect, useState } from "react";

const ACTIVITIES = [
  "Margaret from Tampa just checked her eligibility",
  "Robert from Dallas compared 12 plans",
  "Susan from Phoenix saved $214/month",
  "James from Columbus enrolled today",
  "Linda from Miami spoke with an agent",
  "David from Houston found a $0 premium plan",
];

export default function SocialProofToast() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex((i) => (i + 1) % ACTIVITIES.length);
        setVisible(true);
      }, 400);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={`flex items-center gap-2.5 bg-[#E8F5E9] border border-[#A5D6A7] rounded-lg px-4 py-2.5 text-base text-[#1B5E20] transition-opacity duration-300 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      role="status"
      aria-live="polite"
    >
      <span className="w-2.5 h-2.5 bg-[#2E7D32] rounded-full shrink-0 live-dot" />
      <span className="font-medium">{ACTIVITIES[index]}</span>
    </div>
  );
}
