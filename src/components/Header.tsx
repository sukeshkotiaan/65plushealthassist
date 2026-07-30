import Link from "next/link";
import { SITE_NAME, PHONE_DISPLAY, PHONE_TEL } from "@/lib/constants";
import CallButton from "./CallButton";

export default function Header() {
  return (
    <>
      <div className="bg-[#0D47A1] px-4 py-2.5 hidden sm:block">
        <div className="max-w-6xl mx-auto flex items-center justify-between text-white text-sm">
          <span className="flex items-center gap-2 font-medium">
            <span className="w-2 h-2 bg-[#69F0AE] rounded-full live-dot" />
            <strong className="text-[#69F0AE]">12 agents online</strong>
            <span className="text-white/70">· Serving all 50 states · Free consultation</span>
          </span>
          <CallButton variant="bar" label={`📞 ${PHONE_DISPLAY}`} />
        </div>
      </div>
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 h-[60px] md:h-16 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2.5 no-underline shrink-0">
            <div className="w-10 h-10 bg-gradient-to-br from-[#1E88E5] to-[#1565C0] rounded-xl flex items-center justify-center shadow-sm">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />
              </svg>
            </div>
            <div className="hidden xs:block">
              <span className="block font-extrabold text-[#1a1a1a] text-base leading-tight">
                {SITE_NAME}
              </span>
              <span className="block text-[11px] text-[#2E7D32] font-semibold">
                Licensed Medicare Help
              </span>
            </div>
          </Link>

          <a
            href={PHONE_TEL}
            className="md:hidden flex flex-col items-end no-underline"
          >
            <span className="text-[10px] text-[#2E7D32] font-bold uppercase tracking-wide">Call Free</span>
            <span className="text-base font-extrabold text-[#1a1a1a]">{PHONE_DISPLAY}</span>
          </a>

          <div className="hidden md:flex items-center gap-5">
            <div className="text-right">
              <p className="text-xs text-[#5f6368]">Speak with an agent</p>
              <a href={PHONE_TEL} className="text-lg font-extrabold text-[#1a1a1a] no-underline hover:text-[#1E88E5]">
                {PHONE_DISPLAY}
              </a>
            </div>
            <CallButton variant="header" label="Call Now" />
          </div>
        </div>
      </header>
    </>
  );
}
