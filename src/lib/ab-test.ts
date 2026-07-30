export type ABVariant = "A" | "B";

export interface ABTestConfig {
  headlineA: string;
  headlineB: string;
  ctaA: string;
  ctaB: string;
}

export const AB_TEST_CONFIG: ABTestConfig = {
  headlineA: "Turning 65? Check Medicare Plans in 60 Seconds",
  headlineB: "Compare Medicare Advantage Plans — Free & Fast",
  ctaA: "Check Eligibility",
  ctaB: "Get My Free Quote",
};

export function getVariantFromCookie(cookieValue?: string): ABVariant {
  if (cookieValue === "A" || cookieValue === "B") return cookieValue;
  return Math.random() < 0.5 ? "A" : "B";
}

export function getHeadline(variant: ABVariant): string {
  return variant === "A" ? AB_TEST_CONFIG.headlineA : AB_TEST_CONFIG.headlineB;
}

export function getCTA(variant: ABVariant): string {
  return variant === "A" ? AB_TEST_CONFIG.ctaA : AB_TEST_CONFIG.ctaB;
}
