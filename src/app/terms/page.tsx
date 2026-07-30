import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Use",
};

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="font-serif text-3xl font-bold text-navy-900 mb-6">Terms of Use</h1>
      <p className="text-gray-700 leading-relaxed mb-4">
        By using the {SITE_NAME} website, you agree to these terms. {SITE_NAME} is a licensed insurance marketing organization that connects consumers with licensed Medicare insurance agents.
      </p>
      <h2 className="font-serif text-xl font-bold text-navy-900 mt-8 mb-3">Not Government Affiliated</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        {SITE_NAME} is not affiliated with, endorsed by, or connected to the U.S. Government or the federal Medicare program. For complete Medicare information, visit Medicare.gov or call 1-800-MEDICARE.
      </p>
      <h2 className="font-serif text-xl font-bold text-navy-900 mt-8 mb-3">No Guarantee of Coverage</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        We do not offer every plan available in your area. Any information provided is limited to plans we represent in your area. Please contact Medicare.gov for information on all available options.
      </p>
      <h2 className="font-serif text-xl font-bold text-navy-900 mt-8 mb-3">Consent to Contact</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        By submitting your information, you provide express written consent to be contacted by licensed agents regarding Medicare-related products, as described in our TCPA consent language.
      </p>
    </div>
  );
}
