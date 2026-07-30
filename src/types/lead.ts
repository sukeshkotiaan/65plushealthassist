export type AgeStatus = "turning_65" | "already_65";
export type HasMedicare = "yes" | "no" | "not_sure";
export type CoverageLookingFor =
  | "medicare_advantage"
  | "medicare_supplement"
  | "part_d"
  | "not_sure";

/** @deprecated Use CoverageLookingFor */
export type CoverageType = "none" | "medicare" | "employer" | "not_sure";

export interface LeadFormData {
  zip: string;
  ageStatus: AgeStatus;
  hasMedicare: HasMedicare;
  coverageLookingFor: CoverageLookingFor;
  fullName: string;
  phone: string;
  tcpaConsent: boolean;
  consentTimestamp?: string;
  state?: string;
  city?: string;
  source?: string;
  campaign?: string;
  abVariant?: string;
  /** Legacy field for routing */
  turning65?: boolean;
  coverage?: CoverageType;
}

export interface LeadRecord extends LeadFormData {
  _id?: string;
  ipAddress: string;
  userAgent: string;
  timestamp: string;
  geo?: GeoData;
  routingStatus: "routed_live" | "queued" | "failed";
  buyerResponse?: string;
}

export interface GeoData {
  country?: string;
  region?: string;
  city?: string;
  latitude?: number;
  longitude?: number;
  timezone?: string;
}

export interface LeadSubmissionPayload extends LeadFormData {
  userAgent?: string;
  referrer?: string;
  pageUrl?: string;
}
