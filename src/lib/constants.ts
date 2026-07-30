export const SITE_NAME = "65Plus Health Assist";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://65plushealthassist.com";
export const PHONE_RAW =
  process.env.NEXT_PUBLIC_PHONE_NUMBER || "18583638275";
export const PHONE_DISPLAY =
  process.env.NEXT_PUBLIC_PHONE_DISPLAY || "1-858-363-8275";
export const PHONE_TEL = `tel:+${PHONE_RAW}`;

export const TCPA_DISCLAIMER =
  "By clicking submit, you agree to be contacted by licensed insurance agents at the phone number provided, including via automated dialing systems, pre-recorded messages, and text messages (SMS/MMS), regarding Medicare Advantage, Medicare Supplement, and Medicare Part D plans. Consent is not required to purchase. Message and data rates may apply. You may opt out at any time. Not affiliated with or endorsed by the U.S. Government or federal Medicare program.";

export const BUSINESS_HOURS = {
  timezone: "America/New_York",
  startHour: 9,
  startMinute: 30,
  endHour: 18,
  endMinute: 0,
};
