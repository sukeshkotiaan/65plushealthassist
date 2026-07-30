import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12 prose-content">
      <h1 className="font-serif text-3xl font-bold text-navy-900 mb-6">Privacy Policy</h1>
      <p className="text-gray-700 leading-relaxed mb-4">
        {SITE_NAME} (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) respects your privacy. This policy describes how we collect, use, and protect your personal information when you use our website and services.
      </p>
      <h2 className="font-serif text-xl font-bold text-navy-900 mt-8 mb-3">Information We Collect</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        We collect information you provide directly, including your name, phone number, ZIP code, and responses to eligibility questions. We also collect technical data such as IP address, browser type, and device information.
      </p>
      <h2 className="font-serif text-xl font-bold text-navy-900 mt-8 mb-3">How We Use Your Information</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        We use your information to connect you with licensed insurance agents, improve our services, and comply with legal obligations. With your express written consent (TCPA), we may contact you via phone, text, or automated systems regarding Medicare plans.
      </p>
      <h2 className="font-serif text-xl font-bold text-navy-900 mt-8 mb-3">Data Security</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        We implement industry-standard security measures to protect your personal information. Your data is encrypted in transit and stored securely.
      </p>
      <h2 className="font-serif text-xl font-bold text-navy-900 mt-8 mb-3">Contact Us</h2>
      <p className="text-gray-700 leading-relaxed">
        For privacy-related questions, contact us at the phone number listed on our website.
      </p>
    </div>
  );
}
