export default function TrustBar() {
  return (
    <section className="bg-[#1565C0] py-5">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-white">
          <div className="flex items-center gap-3">
            <span className="text-2xl tracking-wider text-[#FFD54F]" aria-label="5 stars">
              ★★★★★
            </span>
            <div>
              <p className="font-bold text-lg leading-tight">Trusted by Thousands of Seniors</p>
              <p className="text-white/80 text-sm">4.9/5 average rating · 50,000+ helped nationwide</p>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-sm font-semibold text-white/90">
            <span>🔒 SSL Secured</span>
            <span>✓ Licensed Agents</span>
            <span>✓ 100% Free</span>
            <span>✓ No Spam</span>
          </div>
        </div>
      </div>
    </section>
  );
}
