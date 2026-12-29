export interface TnebBillEstimate {
  biMonthlyUnits: number;
  estimatedEnergyChargeInr: number;
  freeSubsidyUnits: number;
  slabBreakdown: Array<{ slabLabel: string; units: number; rateInr: number; costInr: number }>;
}

/**
 * Computes approximate TN domestic bi-monthly electricity slab estimate
 * (first 100 units free domestic subsidy tier). Reference utility helper only.
 */
export function estimateDomesticTnebBill(biMonthlyUnits: number): TnebBillEstimate {
  if (!Number.isFinite(biMonthlyUnits) || biMonthlyUnits < 0) {
    throw new Error('Units consumed must be a non-negative finite number.');
  }

  const units = Math.round(biMonthlyUnits);
  const slabs: Array<{ maxUpper: number; rate: number; label: string }> = [
    { maxUpper: 100, rate: 0, label: '0–100 units (Free Subsidy)' },
    { maxUpper: 200, rate: 2.35, label: '101–200 units' },
    { maxUpper: 400, rate: 4.7, label: '201–400 units' },
    { maxUpper: 500, rate: 6.3, label: '401–500 units' },
    { maxUpper: Number.POSITIVE_INFINITY, rate: 8.4, label: '501+ units' },
  ];

  let prev = 0;
  let total = 0;
  const breakdown: TnebBillEstimate['slabBreakdown'] = [];

  for (const s of slabs) {
    if (units <= prev) break;
    const span = Math.min(units, s.maxUpper) - prev;
    const costInr = Number((span * s.rate).toFixed(2));
    total += costInr;
    breakdown.push({ slabLabel: s.label, units: span, rateInr: s.rate, costInr });
    prev = s.maxUpper;
  }

  return {
    biMonthlyUnits: units,
    estimatedEnergyChargeInr: Number(total.toFixed(2)),
    freeSubsidyUnits: Math.min(100, units),
    slabBreakdown: breakdown,
  };
}
