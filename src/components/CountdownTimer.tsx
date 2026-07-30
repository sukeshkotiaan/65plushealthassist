"use client";

import { useEffect, useState } from "react";

/** Countdown to end of current month (enrollment urgency) */
export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0 });

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);
      const diff = endOfMonth.getTime() - now.getTime();
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
      });
    };
    update();
    const id = setInterval(update, 60000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex justify-center gap-4 mt-6">
      {[
        { val: timeLeft.days, label: "Days" },
        { val: timeLeft.hours, label: "Hours" },
        { val: timeLeft.minutes, label: "Min" },
      ].map(({ val, label }) => (
        <div key={label} className="bg-white/10 rounded-lg px-4 py-3 min-w-[70px] text-center">
          <div className="text-3xl font-bold text-white">{val}</div>
          <div className="text-sm text-white/80">{label}</div>
        </div>
      ))}
    </div>
  );
}
