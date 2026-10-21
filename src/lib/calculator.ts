import { SolarCalculationResult } from "@/types";

export function calculateSolarEstimate(
  monthlyBill: number,
  roofAreaSqFt: number = 500
): SolarCalculationResult {
  // Average tariff in PVVNL / UPPCL (Ghaziabad, UP) is ~₹7.20 / unit for residential tier
  const averageTariffPerUnit = 7.2;

  // Monthly units consumed estimate
  const estimatedMonthlyUnits = Math.max(50, Math.round(monthlyBill / averageTariffPerUnit));

  // 1 kW produces approx 125 units (kWh) per month in NCR / Western UP (Ghaziabad)
  const unitsPerKwPerMonth = 125;

  // System size needed based on consumption
  let calculatedKw = estimatedMonthlyUnits / unitsPerKwPerMonth;

  // Area constraint: ~85 sq ft per kW
  const maxKwByArea = Math.max(1, Math.floor(roofAreaSqFt / 85));

  // Recommended kW (rounded to 1 decimal place, minimum 1 kW, max capped by roof)
  let recommendedKw = Math.min(Math.max(1, Math.round(calculatedKw * 2) / 2), Math.max(1, maxKwByArea));
  if (recommendedKw > 25) recommendedKw = 25; // max single residential calculation

  // 545W Mono-PERC Bifacial panels
  const solarPanelsCount = Math.ceil((recommendedKw * 1000) / 545);

  // Generation
  const dailyGenerationKwh = Math.round(recommendedKw * 4.2 * 10) / 10;
  const monthlyGenerationKwh = Math.round(dailyGenerationKwh * 30);
  const annualGenerationKwh = Math.round(dailyGenerationKwh * 365);

  // Capital Cost Estimation (Turnkey with structure, inverter, bi-directional net meter)
  let costPerKw = 70000;
  if (recommendedKw >= 3 && recommendedKw < 6) costPerKw = 64000;
  else if (recommendedKw >= 6 && recommendedKw < 10) costPerKw = 58000;
  else if (recommendedKw >= 10) costPerKw = 52000;

  const estimatedGrossCost = Math.round(recommendedKw * costPerKw);

  // PM Surya Ghar Muft Bijli Yojana Subsidy (Residential)
  // 1 kW = ₹30,000, 2 kW = ₹60,000, 3 kW and above = ₹78,000
  let suryaGharSubsidy = 0;
  if (recommendedKw >= 3) {
    suryaGharSubsidy = 78000;
  } else if (recommendedKw >= 2) {
    suryaGharSubsidy = 60000;
  } else if (recommendedKw >= 1) {
    suryaGharSubsidy = 30000;
  }

  const netEstimatedCost = Math.max(0, estimatedGrossCost - suryaGharSubsidy);

  // Estimated Savings
  const estimatedMonthlySavings = Math.min(
    monthlyBill,
    Math.round(monthlyGenerationKwh * averageTariffPerUnit)
  );
  const estimatedAnnualSavings = Math.round(estimatedMonthlySavings * 12);

  // Payback period in years
  const paybackPeriodYears =
    estimatedAnnualSavings > 0
      ? Math.round((netEstimatedCost / estimatedAnnualSavings) * 10) / 10
      : 0;

  // CO2 offset: ~0.82 kg CO2 per kWh solar in Indian energy mix
  const co2OffsetTonsPerYear =
    Math.round(((annualGenerationKwh * 0.82) / 1000) * 10) / 10;

  return {
    monthlyBill,
    roofAreaSqFt,
    recommendedKw,
    solarPanelsCount,
    dailyGenerationKwh,
    monthlyGenerationKwh,
    annualGenerationKwh,
    estimatedGrossCost,
    suryaGharSubsidy,
    netEstimatedCost,
    estimatedMonthlySavings,
    estimatedAnnualSavings,
    paybackPeriodYears,
    co2OffsetTonsPerYear,
  };
}
