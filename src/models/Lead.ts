import mongoose, { Schema, Model } from "mongoose";
import type { LeadRecord } from "@/types/lead";

const LeadSchema = new Schema<LeadRecord>(
  {
    zip: { type: String, required: true },
    ageStatus: { type: String, enum: ["turning_65", "already_65"] },
    hasMedicare: { type: String, enum: ["yes", "no", "not_sure"] },
    coverageLookingFor: {
      type: String,
      enum: ["medicare_advantage", "medicare_supplement", "part_d", "not_sure"],
    },
    turning65: { type: Boolean },
    coverage: { type: String },
    fullName: { type: String, required: true },
    phone: { type: String, required: true },
    tcpaConsent: { type: Boolean, required: true },
    consentTimestamp: { type: String },
    state: { type: String },
    city: { type: String },
    source: { type: String },
    campaign: { type: String },
    abVariant: { type: String },
    ipAddress: { type: String, required: true },
    userAgent: { type: String, required: true },
    timestamp: { type: String, required: true },
    geo: {
      country: String,
      region: String,
      city: String,
      latitude: Number,
      longitude: Number,
      timezone: String,
    },
    routingStatus: {
      type: String,
      enum: ["routed_live", "queued", "failed"],
      default: "queued",
    },
    buyerResponse: { type: String },
  },
  { timestamps: true }
);

LeadSchema.index({ timestamp: -1 });
LeadSchema.index({ state: 1 });

export const Lead: Model<LeadRecord> =
  mongoose.models.Lead || mongoose.model<LeadRecord>("Lead", LeadSchema);
