"use client";

export default function UrgencyBanner() {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 text-sm">
      <span className="flex items-center gap-2 text-orange-600 font-semibold animate-pulse">
        <span className="w-2 h-2 bg-green-500 rounded-full animate-ping" />
        Agents available now
      </span>
      <span className="text-gray-600 font-medium">
        Limited availability in your area
      </span>
    </div>
  );
}
