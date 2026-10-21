export type Role = "SUPER_ADMIN" | "EDITOR" | "SALES";

export type LeadStatus =
  | "NEW"
  | "CONTACTED"
  | "SITE_VISIT"
  | "QUOTED"
  | "WON"
  | "LOST";

export type CustomerType =
  | "RESIDENTIAL"
  | "COMMERCIAL"
  | "INDUSTRIAL"
  | "AGRICULTURAL";

export type PostStatus = "DRAFT" | "PUBLISHED" | "SCHEDULED";

export interface SolarCalculationResult {
  monthlyBill: number;
  roofAreaSqFt: number;
  recommendedKw: number;
  solarPanelsCount: number;
  dailyGenerationKwh: number;
  monthlyGenerationKwh: number;
  annualGenerationKwh: number;
  estimatedGrossCost: number;
  suryaGharSubsidy: number;
  netEstimatedCost: number;
  estimatedMonthlySavings: number;
  estimatedAnnualSavings: number;
  paybackPeriodYears: number;
  co2OffsetTonsPerYear: number;
}
