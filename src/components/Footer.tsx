import Link from "next/link";
import { SITE_NAME, PHONE_DISPLAY, PHONE_TEL } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-[#212121] text-white mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-8">
        <div>
          <p className="font-bold text-xl mb-3">{SITE_NAME}</p>
          <p className="text-white/60 text-base leading-relaxed">
            Licensed insurance marketing organization connecting seniors with licensed Medicare agents.
          </p>
        </div>
        <div>
          <p className="text-white/50 text-sm uppercase tracking-wider mb-3">Links</p>
          <Link href="/blog" className="block text-white/70 text-base mb-2 hover:text-white no-underline">Resources</Link>
          <Link href="/medicare-florida" className="block text-white/70 text-base mb-2 hover:text-white no-underline">Medicare by State</Link>
          <Link href="/privacy" className="block text-white/70 text-base mb-2 hover:text-white no-underline">Privacy Policy</Link>
          <Link href="/terms" className="block text-white/70 text-base hover:text-white no-underline">Terms of Use</Link>
        </div>
        <div>
          <p className="text-white/50 text-sm uppercase tracking-wider mb-3">Contact</p>
          <a href={PHONE_TEL} className="text-[#4CAF50] text-xl font-bold block mb-1 no-underline">
            {PHONE_DISPLAY}
          </a>
          <p className="text-white/60 text-base">Mon–Fri 9:30am–6pm EST</p>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center px-4">
        <p className="text-white/40 text-sm max-w-3xl mx-auto leading-relaxed">
          Not affiliated with or endorsed by the U.S. government or federal Medicare program.
          We do not offer every plan available in your area. Please contact Medicare.gov or 1-800-MEDICARE for all options.
          © {new Date().getFullYear()} {SITE_NAME}.
        </p>
      </div>
    </footer>
  );
}
