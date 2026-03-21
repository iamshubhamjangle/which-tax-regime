// =============================================================================
// India Income Tax Calculator - FY 2025-26 (AY 2026-27)
// Old Regime vs New Regime comparison engine
// =============================================================================

export interface SalaryInput {
  basicAnnual: number;
  hraAnnual: number;
  specialAllowanceAnnual: number;
  otherAllowancesAnnual: number;
  bonusAnnual: number;

  pfMode: "percentage" | "absolute";
  pfValue: number; // % of basic or absolute amount

  npsEmployerMode: "percentage" | "absolute";
  npsEmployerValue: number; // % of basic or absolute amount

  isMetro: boolean;
  monthlyRent: number;
  ageCategory: "below60" | "60to80" | "above80";

  // Old regime deductions (user can override defaults)
  additionalSection80C: number; // Beyond PF (PPF, ELSS, LIC, etc.)
  section80CCD1B: number; // Additional NPS employee
  section80DSelf: number; // Health insurance self+family
  section80DParents: number; // Health insurance parents
  isSelfSenior: boolean; // For 80D limits
  isParentSenior: boolean; // For 80D limits
  section24b: number; // Home loan interest
  section80E: number; // Education loan interest
  section80TTA: number; // Savings account interest
  professionalTax: number;
}

export interface TaxBreakdown {
  grossSalary: number;
  hraExemption: number;
  standardDeduction: number;
  professionalTax: number;
  incomeFromSalary: number;
  otherIncome: number;
  grossTotalIncome: number;

  // Deductions
  pf80C: number;
  additional80C: number;
  total80C: number;
  section80CCD1B: number;
  section80CCD2: number;
  section80DSelf: number;
  section80DParents: number;
  total80D: number;
  section24b: number;
  section80E: number;
  section80TTA: number;
  totalDeductions: number;

  taxableIncome: number;

  // Tax computation
  taxBeforeRebate: number;
  rebate87A: number;
  taxAfterRebate: number;
  surcharge: number;
  cess: number;
  totalTax: number;

  effectiveRate: number;
  monthlyTax: number;
  monthlyTakeHome: number;
}

// ---------------------------------------------------------------------------
// Tax Slabs
// ---------------------------------------------------------------------------

const OLD_REGIME_SLABS_BELOW_60 = [
  { min: 0, max: 250000, rate: 0 },
  { min: 250000, max: 500000, rate: 0.05 },
  { min: 500000, max: 1000000, rate: 0.20 },
  { min: 1000000, max: Infinity, rate: 0.30 },
];

const OLD_REGIME_SLABS_60_TO_80 = [
  { min: 0, max: 300000, rate: 0 },
  { min: 300000, max: 500000, rate: 0.05 },
  { min: 500000, max: 1000000, rate: 0.20 },
  { min: 1000000, max: Infinity, rate: 0.30 },
];

const OLD_REGIME_SLABS_ABOVE_80 = [
  { min: 0, max: 500000, rate: 0 },
  { min: 500000, max: 1000000, rate: 0.20 },
  { min: 1000000, max: Infinity, rate: 0.30 },
];

const NEW_REGIME_SLABS = [
  { min: 0, max: 400000, rate: 0 },
  { min: 400000, max: 800000, rate: 0.05 },
  { min: 800000, max: 1200000, rate: 0.10 },
  { min: 1200000, max: 1600000, rate: 0.15 },
  { min: 1600000, max: 2000000, rate: 0.20 },
  { min: 2000000, max: 2400000, rate: 0.25 },
  { min: 2400000, max: Infinity, rate: 0.30 },
];

// ---------------------------------------------------------------------------
// Helper Calculations
// ---------------------------------------------------------------------------

function calculateSlabTax(
  income: number,
  slabs: { min: number; max: number; rate: number }[]
): number {
  let tax = 0;
  for (const slab of slabs) {
    if (income <= slab.min) break;
    const taxableInSlab = Math.min(income, slab.max) - slab.min;
    tax += taxableInSlab * slab.rate;
  }
  return Math.round(tax);
}

function getOldRegimeSlabs(ageCategory: string) {
  switch (ageCategory) {
    case "60to80":
      return OLD_REGIME_SLABS_60_TO_80;
    case "above80":
      return OLD_REGIME_SLABS_ABOVE_80;
    default:
      return OLD_REGIME_SLABS_BELOW_60;
  }
}

function calculateSurcharge(
  tax: number,
  income: number,
  isNewRegime: boolean
): number {
  let rate = 0;
  if (income > 50000000 && !isNewRegime) rate = 0.37;
  else if (income > 20000000) rate = 0.25;
  else if (income > 10000000) rate = 0.15;
  else if (income > 5000000) rate = 0.10;
  else return 0;

  const surcharge = Math.round(tax * rate);

  // Marginal relief: surcharge should not exceed income above threshold
  const thresholds = [
    { limit: 50000000, rate: isNewRegime ? 0.25 : 0.37 },
    { limit: 20000000, rate: 0.25 },
    { limit: 10000000, rate: 0.15 },
    { limit: 5000000, rate: 0.10 },
  ];

  for (const t of thresholds) {
    if (income > t.limit) {
      const taxAtThreshold = calculateSlabTax(
        t.limit,
        isNewRegime ? NEW_REGIME_SLABS : getOldRegimeSlabs("below60")
      );
      const surchargeAtThreshold =
        t.limit > 5000000
          ? calculateSurcharge(taxAtThreshold, t.limit, isNewRegime)
          : 0;
      const totalAtThreshold = taxAtThreshold + surchargeAtThreshold;
      const excess = income - t.limit;
      if (tax + surcharge - totalAtThreshold > excess) {
        return Math.max(0, Math.round(totalAtThreshold + excess - tax));
      }
      break;
    }
  }

  return surcharge;
}

function calculateHRAExemption(
  basicDA: number,
  hraReceived: number,
  annualRent: number,
  isMetro: boolean
): number {
  if (annualRent <= 0 || hraReceived <= 0) return 0;
  const metroPercent = isMetro ? 0.5 : 0.4;
  const component1 = hraReceived;
  const component2 = metroPercent * basicDA;
  const component3 = annualRent - 0.1 * basicDA;
  return Math.max(0, Math.round(Math.min(component1, component2, component3)));
}

function resolveAmount(
  mode: "percentage" | "absolute",
  value: number,
  base: number
): number {
  if (mode === "percentage") {
    return Math.round((value / 100) * base);
  }
  return value;
}

// ---------------------------------------------------------------------------
// Main Calculation
// ---------------------------------------------------------------------------

export function calculateNewRegime(input: SalaryInput): TaxBreakdown {
  const pfAmount = resolveAmount(input.pfMode, input.pfValue, input.basicAnnual);
  const npsEmployer = resolveAmount(
    input.npsEmployerMode,
    input.npsEmployerValue,
    input.basicAnnual
  );

  const grossSalary =
    input.basicAnnual +
    input.hraAnnual +
    input.specialAllowanceAnnual +
    input.otherAllowancesAnnual +
    input.bonusAnnual;

  const standardDeduction = 75000;

  // NPS employer: exempt under both regimes (80CCD(2)), up to 10%/14% of basic
  const npsEmployerLimit = input.basicAnnual * 0.14; // use 14% as max
  const section80CCD2 = Math.min(npsEmployer, npsEmployerLimit);

  const incomeFromSalary = Math.max(
    0,
    grossSalary - standardDeduction
  );

  const grossTotalIncome = incomeFromSalary;
  const totalDeductions = section80CCD2;
  const taxableIncome = Math.max(0, grossTotalIncome - totalDeductions);

  const taxBeforeRebate = calculateSlabTax(taxableIncome, NEW_REGIME_SLABS);

  // Section 87A rebate: if taxable income <= 12L, rebate up to 60K
  const rebate87A =
    taxableIncome <= 1200000 ? Math.min(taxBeforeRebate, 60000) : 0;

  const taxAfterRebate = Math.max(0, taxBeforeRebate - rebate87A);
  const surcharge = calculateSurcharge(taxAfterRebate, taxableIncome, true);
  const cess = Math.round((taxAfterRebate + surcharge) * 0.04);
  const totalTax = taxAfterRebate + surcharge + cess;

  const effectiveRate = grossSalary > 0 ? (totalTax / grossSalary) * 100 : 0;
  const monthlyTax = Math.round(totalTax / 12);
  const monthlyGross = Math.round(grossSalary / 12);
  const monthlyPF = Math.round(pfAmount / 12);

  return {
    grossSalary,
    hraExemption: 0,
    standardDeduction,
    professionalTax: 0,
    incomeFromSalary,
    otherIncome: 0,
    grossTotalIncome,
    pf80C: 0,
    additional80C: 0,
    total80C: 0,
    section80CCD1B: 0,
    section80CCD2: section80CCD2,
    section80DSelf: 0,
    section80DParents: 0,
    total80D: 0,
    section24b: 0,
    section80E: 0,
    section80TTA: 0,
    totalDeductions,
    taxableIncome,
    taxBeforeRebate,
    rebate87A,
    taxAfterRebate,
    surcharge,
    cess,
    totalTax,
    effectiveRate,
    monthlyTax,
    monthlyTakeHome: monthlyGross - monthlyPF - monthlyTax,
  };
}

export function calculateOldRegime(input: SalaryInput): TaxBreakdown {
  const pfAmount = resolveAmount(input.pfMode, input.pfValue, input.basicAnnual);
  const npsEmployer = resolveAmount(
    input.npsEmployerMode,
    input.npsEmployerValue,
    input.basicAnnual
  );

  const grossSalary =
    input.basicAnnual +
    input.hraAnnual +
    input.specialAllowanceAnnual +
    input.otherAllowancesAnnual +
    input.bonusAnnual;

  // HRA Exemption
  const annualRent = input.monthlyRent * 12;
  const hraExemption = calculateHRAExemption(
    input.basicAnnual,
    input.hraAnnual,
    annualRent,
    input.isMetro
  );

  const standardDeduction = 50000;
  const professionalTax = Math.min(input.professionalTax, 2500);

  const incomeFromSalary = Math.max(
    0,
    grossSalary - hraExemption - standardDeduction - professionalTax
  );

  const grossTotalIncome = incomeFromSalary;

  // Section 80C: PF + additional (capped at 1.5L)
  const pf80C = pfAmount;
  const total80CRaw = pf80C + input.additionalSection80C;
  const total80C = Math.min(total80CRaw, 150000);

  // Section 80CCD(1B): Additional NPS employee contribution
  const section80CCD1B = Math.min(input.section80CCD1B, 50000);

  // Section 80CCD(2): Employer NPS (no limit within salary%)
  const npsEmployerLimit = input.basicAnnual * 0.14;
  const section80CCD2 = Math.min(npsEmployer, npsEmployerLimit);

  // Section 80D: Health insurance
  const maxSelf = input.isSelfSenior ? 50000 : 25000;
  const maxParent = input.isParentSenior ? 50000 : 25000;
  const section80DSelf = Math.min(input.section80DSelf, maxSelf);
  const section80DParents = Math.min(input.section80DParents, maxParent);
  const total80D = section80DSelf + section80DParents;

  // Section 24(b): Home loan interest
  const section24b = Math.min(input.section24b, 200000);

  // Section 80E: Education loan interest (no cap)
  const section80E = input.section80E;

  // Section 80TTA: Savings interest
  const section80TTA = Math.min(input.section80TTA, 10000);

  const totalDeductions =
    total80C +
    section80CCD1B +
    section80CCD2 +
    total80D +
    section24b +
    section80E +
    section80TTA;

  const taxableIncome = Math.max(0, grossTotalIncome - totalDeductions);

  const slabs = getOldRegimeSlabs(input.ageCategory);
  const taxBeforeRebate = calculateSlabTax(taxableIncome, slabs);

  // Section 87A: if taxable income <= 5L, rebate up to 12,500
  const rebate87A =
    taxableIncome <= 500000 ? Math.min(taxBeforeRebate, 12500) : 0;

  const taxAfterRebate = Math.max(0, taxBeforeRebate - rebate87A);
  const surcharge = calculateSurcharge(taxAfterRebate, taxableIncome, false);
  const cess = Math.round((taxAfterRebate + surcharge) * 0.04);
  const totalTax = taxAfterRebate + surcharge + cess;

  const effectiveRate = grossSalary > 0 ? (totalTax / grossSalary) * 100 : 0;
  const monthlyTax = Math.round(totalTax / 12);
  const monthlyGross = Math.round(grossSalary / 12);
  const monthlyPF = Math.round(pfAmount / 12);

  return {
    grossSalary,
    hraExemption,
    standardDeduction,
    professionalTax,
    incomeFromSalary,
    otherIncome: 0,
    grossTotalIncome,
    pf80C,
    additional80C: input.additionalSection80C,
    total80C,
    section80CCD1B,
    section80CCD2,
    section80DSelf,
    section80DParents,
    total80D,
    section24b,
    section80E,
    section80TTA,
    totalDeductions,
    taxableIncome,
    taxBeforeRebate,
    rebate87A,
    taxAfterRebate,
    surcharge,
    cess,
    totalTax,
    effectiveRate,
    monthlyTax,
    monthlyTakeHome: monthlyGross - monthlyPF - monthlyTax,
  };
}

// ---------------------------------------------------------------------------
// Formatter helpers
// ---------------------------------------------------------------------------

export function formatINR(amount: number): string {
  const abs = Math.abs(Math.round(amount));
  const str = abs.toString();
  let result = "";

  if (str.length <= 3) {
    result = str;
  } else {
    result = str.slice(-3);
    let remaining = str.slice(0, -3);
    while (remaining.length > 2) {
      result = remaining.slice(-2) + "," + result;
      remaining = remaining.slice(0, -2);
    }
    if (remaining.length > 0) {
      result = remaining + "," + result;
    }
  }

  return (amount < 0 ? "-" : "") + result;
}

// ---------------------------------------------------------------------------
// Recommendations engine
// ---------------------------------------------------------------------------

export interface Recommendation {
  /** Short label e.g. "Pay Rent" */
  label: string;
  /** Which section / deduction */
  section: string;
  /** What the user should do */
  action: string;
  /** How much deduction they'd gain */
  deductionAmount: number;
  /** How much tax they'd save by doing this */
  taxSaved: number;
  /** Priority — higher means show first */
  priority: number;
}

export interface RegimeAdvice {
  /** Which regime this advice helps beat */
  targetRegime: "old" | "new";
  /** Current tax gap — positive means target is cheaper */
  currentGap: number;
  /** Recommendations sorted by tax impact */
  recommendations: Recommendation[];
  /** Total possible savings if all recommendations are followed */
  totalPotentialSavings: number;
  /** Can the regime be beaten with these recommendations? */
  canBeat: boolean;
}

/**
 * Generate advice on how to make Old Regime beat New Regime.
 * Simulates each untapped deduction and calculates real tax savings.
 */
export function getOldRegimeAdvice(
  input: SalaryInput,
  newTax: number,
  oldTax: number
): RegimeAdvice {
  const gap = oldTax - newTax; // positive = old is more expensive
  const recommendations: Recommendation[] = [];

  const pfAmount = resolveAmount(input.pfMode, input.pfValue, input.basicAnnual);

  // 1. HRA — suggest rent if not paying or paying less than optimal
  if (input.hraAnnual > 0) {
    const metroPercent = input.isMetro ? 0.5 : 0.4;
    // Optimal rent: where all 3 HRA components are balanced
    // Max useful rent ≈ min(HRA, metro% * basic) + 10% of basic
    const maxHraExempt = Math.min(
      input.hraAnnual,
      metroPercent * input.basicAnnual
    );
    const optimalMonthlyRent = Math.ceil(
      (maxHraExempt + 0.1 * input.basicAnnual) / 12
    );

    if (input.monthlyRent < optimalMonthlyRent) {
      const suggestedRent = Math.min(optimalMonthlyRent, Math.round(input.hraAnnual / 12));
      const currentHRA = calculateHRAExemption(
        input.basicAnnual,
        input.hraAnnual,
        input.monthlyRent * 12,
        input.isMetro
      );
      const potentialHRA = calculateHRAExemption(
        input.basicAnnual,
        input.hraAnnual,
        suggestedRent * 12,
        input.isMetro
      );
      const additionalExemption = potentialHRA - currentHRA;

      if (additionalExemption > 0) {
        // Simulate the tax savings
        const tweaked = { ...input, monthlyRent: suggestedRent };
        const tweakedTax = calculateOldRegime(tweaked).totalTax;
        const saved = oldTax - tweakedTax;

        if (saved > 0) {
          recommendations.push({
            label: input.monthlyRent === 0 ? "Pay Rent" : "Increase Rent",
            section: "Sec 10(13A)",
            action:
              input.monthlyRent === 0
                ? `Pay rent of ₹${formatINR(suggestedRent)}/month to claim HRA exemption of ₹${formatINR(potentialHRA)}/yr`
                : `Increase rent to ₹${formatINR(suggestedRent)}/month for additional ₹${formatINR(additionalExemption)}/yr HRA exemption`,
            deductionAmount: additionalExemption,
            taxSaved: saved,
            priority: 100,
          });
        }
      }
    }
  }

  // 2. 80C — room left?
  const current80C = Math.min(pfAmount + input.additionalSection80C, 150000);
  if (current80C < 150000) {
    const room = 150000 - current80C;
    const tweaked = { ...input, additionalSection80C: input.additionalSection80C + room };
    const saved = oldTax - calculateOldRegime(tweaked).totalTax;
    if (saved > 0) {
      recommendations.push({
        label: "Max 80C",
        section: "Sec 80C",
        action: `Invest ₹${formatINR(room)} more in PPF/ELSS/LIC to max out 80C limit`,
        deductionAmount: room,
        taxSaved: saved,
        priority: 90,
      });
    }
  }

  // 3. 80CCD(1B) — NPS employee
  if (input.section80CCD1B < 50000) {
    const room = 50000 - input.section80CCD1B;
    const tweaked = { ...input, section80CCD1B: 50000 };
    const saved = oldTax - calculateOldRegime(tweaked).totalTax;
    if (saved > 0) {
      recommendations.push({
        label: "NPS Investment",
        section: "Sec 80CCD(1B)",
        action: `Invest ₹${formatINR(room)} in NPS for additional ₹${formatINR(room)} deduction`,
        deductionAmount: room,
        taxSaved: saved,
        priority: 80,
      });
    }
  }

  // 4. 80D — health insurance
  const maxSelf = input.isSelfSenior ? 50000 : 25000;
  const maxParent = input.isParentSenior ? 50000 : 25000;

  if (input.section80DSelf < maxSelf) {
    const room = maxSelf - input.section80DSelf;
    const tweaked = { ...input, section80DSelf: maxSelf };
    const saved = oldTax - calculateOldRegime(tweaked).totalTax;
    if (saved > 0) {
      recommendations.push({
        label: "Health Insurance (Self)",
        section: "Sec 80D",
        action: `Buy health insurance — ₹${formatINR(room)} premium gets you ₹${formatINR(room)} deduction`,
        deductionAmount: room,
        taxSaved: saved,
        priority: 70,
      });
    }
  }

  if (input.section80DParents < maxParent) {
    const room = maxParent - input.section80DParents;
    const tweaked = { ...input, section80DParents: maxParent };
    const saved = oldTax - calculateOldRegime(tweaked).totalTax;
    if (saved > 0) {
      recommendations.push({
        label: "Health Insurance (Parents)",
        section: "Sec 80D",
        action: `Buy parents' health cover — ₹${formatINR(room)} premium saves ₹${formatINR(saved)} in tax`,
        deductionAmount: room,
        taxSaved: saved,
        priority: 65,
      });
    }
  }

  // 5. 24(b) — home loan interest
  if (input.section24b < 200000) {
    const room = 200000 - input.section24b;
    const tweaked = { ...input, section24b: 200000 };
    const saved = oldTax - calculateOldRegime(tweaked).totalTax;
    if (saved > 0) {
      recommendations.push({
        label: input.section24b === 0 ? "Home Loan" : "Increase Loan Deduction",
        section: "Sec 24(b)",
        action:
          input.section24b === 0
            ? `Home loan interest up to ₹2,00,000/yr is deductible — saves ₹${formatINR(saved)}`
            : `You can claim ₹${formatINR(room)} more in home loan interest`,
        deductionAmount: room,
        taxSaved: saved,
        priority: 60,
      });
    }
  }

  // 6. 80TTA
  if (input.section80TTA < 10000) {
    const room = 10000 - input.section80TTA;
    const tweaked = { ...input, section80TTA: 10000 };
    const saved = oldTax - calculateOldRegime(tweaked).totalTax;
    if (saved > 0) {
      recommendations.push({
        label: "Savings Interest",
        section: "Sec 80TTA",
        action: `Claim ₹${formatINR(room)} savings account interest deduction`,
        deductionAmount: room,
        taxSaved: saved,
        priority: 20,
      });
    }
  }

  // 7. Professional tax
  if (input.professionalTax < 2500) {
    const room = 2500 - input.professionalTax;
    const tweaked = { ...input, professionalTax: 2500 };
    const saved = oldTax - calculateOldRegime(tweaked).totalTax;
    if (saved > 0) {
      recommendations.push({
        label: "Professional Tax",
        section: "Sec 16(iii)",
        action: `Claim ₹${formatINR(room)} professional tax deduction`,
        deductionAmount: room,
        taxSaved: saved,
        priority: 10,
      });
    }
  }

  // Sort by tax saved descending
  recommendations.sort((a, b) => b.taxSaved - a.taxSaved);

  // Calculate cumulative: apply ALL recommendations together
  const maxedInput: SalaryInput = {
    ...input,
    monthlyRent: recommendations.find((r) => r.section === "Sec 10(13A)")
      ? Math.max(input.monthlyRent, Math.round(input.hraAnnual / 12))
      : input.monthlyRent,
    additionalSection80C: Math.max(input.additionalSection80C, 150000 - pfAmount),
    section80CCD1B: 50000,
    section80DSelf: maxSelf,
    section80DParents: maxParent,
    section24b: 200000,
    section80TTA: 10000,
    professionalTax: 2500,
  };
  const bestOldTax = calculateOldRegime(maxedInput).totalTax;
  const totalPotentialSavings = oldTax - bestOldTax;

  return {
    targetRegime: "old",
    currentGap: gap,
    recommendations,
    totalPotentialSavings,
    canBeat: bestOldTax < newTax,
  };
}

/**
 * Generate advice on how to optimize New Regime.
 * New regime has very few levers — mainly employer NPS.
 */
export function getNewRegimeAdvice(
  input: SalaryInput,
  newTax: number,
  oldTax: number
): RegimeAdvice {
  const gap = newTax - oldTax; // positive = new is more expensive
  const recommendations: Recommendation[] = [];

  // 1. Employer NPS — available in both regimes but often missed
  const currentNPS = resolveAmount(
    input.npsEmployerMode,
    input.npsEmployerValue,
    input.basicAnnual
  );
  const maxNPS = input.basicAnnual * 0.10; // 10% for private sector

  if (currentNPS < maxNPS && maxNPS > 0) {
    const room = maxNPS - currentNPS;
    const tweaked = {
      ...input,
      npsEmployerMode: "absolute" as const,
      npsEmployerValue: maxNPS,
    };
    const saved = newTax - calculateNewRegime(tweaked).totalTax;
    if (saved > 0) {
      recommendations.push({
        label: "Employer NPS",
        section: "Sec 80CCD(2)",
        action: `Ask employer to contribute ₹${formatINR(Math.round(room))}/yr to NPS — saves ₹${formatINR(saved)} (works in both regimes)`,
        deductionAmount: Math.round(room),
        taxSaved: saved,
        priority: 100,
      });
    }
  }

  // 2. Standard deduction is automatic — nothing to suggest

  // Calculate total potential
  const maxedInput: SalaryInput = {
    ...input,
    npsEmployerMode: "absolute",
    npsEmployerValue: maxNPS,
  };
  const bestNewTax = calculateNewRegime(maxedInput).totalTax;
  const totalPotentialSavings = newTax - bestNewTax;

  return {
    targetRegime: "new",
    currentGap: gap,
    recommendations,
    totalPotentialSavings,
    canBeat: bestNewTax < oldTax,
  };
}

export function getDefaultInput(): SalaryInput {
  return {
    basicAnnual: 0,
    hraAnnual: 0,
    specialAllowanceAnnual: 0,
    otherAllowancesAnnual: 0,
    bonusAnnual: 0,
    pfMode: "percentage",
    pfValue: 12,
    npsEmployerMode: "percentage",
    npsEmployerValue: 0,
    isMetro: true,
    monthlyRent: 0,
    ageCategory: "below60",
    additionalSection80C: 50000,
    section80CCD1B: 50000,
    section80DSelf: 25000,
    section80DParents: 25000,
    isSelfSenior: false,
    isParentSenior: false,
    section24b: 0,
    section80E: 0,
    section80TTA: 10000,
    professionalTax: 2500,
  };
}
