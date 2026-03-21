import { describe, it, expect } from "vitest";
import {
  calculateNewRegime,
  calculateOldRegime,
  formatINR,
  getDefaultInput,
  type SalaryInput,
} from "./tax-calculator";

// Helper: build input from partial overrides on top of defaults
function input(overrides: Partial<SalaryInput>): SalaryInput {
  return { ...getDefaultInput(), ...overrides };
}

// ==========================================================================
// formatINR
// ==========================================================================
describe("formatINR", () => {
  it("formats small numbers", () => {
    expect(formatINR(0)).toBe("0");
    expect(formatINR(999)).toBe("999");
  });

  it("formats thousands with Indian grouping", () => {
    expect(formatINR(1000)).toBe("1,000");
    expect(formatINR(10000)).toBe("10,000");
    expect(formatINR(100000)).toBe("1,00,000");
    expect(formatINR(150000)).toBe("1,50,000");
  });

  it("formats lakhs and crores", () => {
    expect(formatINR(1200000)).toBe("12,00,000");
    expect(formatINR(21064320)).toBe("2,10,64,320");
    expect(formatINR(10000000)).toBe("1,00,00,000");
  });

  it("handles negative numbers", () => {
    expect(formatINR(-50000)).toBe("-50,000");
  });

  it("rounds to nearest integer", () => {
    expect(formatINR(1234.56)).toBe("1,235");
    expect(formatINR(1234.49)).toBe("1,234");
  });
});

// ==========================================================================
// New Regime — Tax Slab Accuracy
// ==========================================================================
describe("New Regime — slab calculations", () => {
  // FY 2025-26 slabs:
  // 0-4L: 0%, 4-8L: 5%, 8-12L: 10%, 12-16L: 15%, 16-20L: 20%, 20-24L: 25%, 24L+: 30%

  it("zero income = zero tax", () => {
    const r = calculateNewRegime(input({ basicAnnual: 0 }));
    expect(r.totalTax).toBe(0);
  });

  it("income within nil slab (under 4L taxable)", () => {
    // Gross 4.75L - 75K SD = 4L taxable → 0 tax (nil slab)
    const r = calculateNewRegime(
      input({
        basicAnnual: 475000,
        hraAnnual: 0,
        specialAllowanceAnnual: 0,
        otherAllowancesAnnual: 0,
        bonusAnnual: 0,
        pfValue: 0,
        additionalSection80C: 0,
        section80CCD1B: 0,
        section80DSelf: 0,
        section80DParents: 0,
        section80TTA: 0,
        professionalTax: 0,
      })
    );
    expect(r.taxableIncome).toBe(400000);
    expect(r.totalTax).toBe(0);
  });

  it("87A rebate — income exactly 12L taxable = zero tax", () => {
    // Gross 12.75L - 75K SD = 12L taxable
    // Tax: 0 + 20000 + 40000 = 60000, rebate = 60000 → net 0
    const r = calculateNewRegime(
      input({
        basicAnnual: 1275000,
        hraAnnual: 0,
        specialAllowanceAnnual: 0,
        otherAllowancesAnnual: 0,
        bonusAnnual: 0,
        pfValue: 0,
        additionalSection80C: 0,
        section80CCD1B: 0,
        section80DSelf: 0,
        section80DParents: 0,
        section80TTA: 0,
        professionalTax: 0,
      })
    );
    expect(r.taxableIncome).toBe(1200000);
    expect(r.taxBeforeRebate).toBe(60000);
    expect(r.rebate87A).toBe(60000);
    expect(r.totalTax).toBe(0);
  });

  it("87A rebate — income 12L + 1 = no rebate", () => {
    // Gross 12.75L + 1 - 75K = 12,00,001
    const r = calculateNewRegime(
      input({
        basicAnnual: 1275001,
        hraAnnual: 0,
        specialAllowanceAnnual: 0,
        otherAllowancesAnnual: 0,
        bonusAnnual: 0,
        pfValue: 0,
        additionalSection80C: 0,
        section80CCD1B: 0,
        section80DSelf: 0,
        section80DParents: 0,
        section80TTA: 0,
        professionalTax: 0,
      })
    );
    expect(r.taxableIncome).toBe(1200001);
    expect(r.rebate87A).toBe(0);
    expect(r.totalTax).toBeGreaterThan(0);
  });

  it("matches real tax statement — 21,06,432 gross", () => {
    // From user's actual tax statement (FY 2025-26, new regime)
    // Gross: 21,06,432 | Taxable: 20,31,432 | Tax: 2,07,858 | Cess: 8,314 | Total: 2,16,172
    const r = calculateNewRegime(
      input({
        basicAnnual: 1119719,
        hraAnnual: 559864,
        specialAllowanceAnnual: 403258,
        otherAllowancesAnnual: 22240,
        bonusAnnual: 1351,
        pfMode: "absolute",
        pfValue: 134367,
        npsEmployerValue: 0,
        isMetro: false,
        monthlyRent: 0,
        additionalSection80C: 0,
        section80CCD1B: 0,
        section80DSelf: 0,
        section80DParents: 0,
        section80TTA: 0,
        professionalTax: 0,
      })
    );
    expect(r.grossSalary).toBe(2106432);
    expect(r.standardDeduction).toBe(75000);
    expect(r.taxableIncome).toBe(2031432);
    expect(r.taxBeforeRebate).toBe(207858);
    expect(r.rebate87A).toBe(0);
    expect(r.surcharge).toBe(0);
    expect(r.cess).toBe(8314);
    expect(r.totalTax).toBe(216172);
  });

  it("15L gross — manual verification", () => {
    // Gross 15L - 75K SD = 14,25,000 taxable
    // 0-4L: 0, 4-8L: 20000, 8-12L: 40000, 12-14.25L: 15% * 2.25L = 33750
    // Total: 93750, cess: 3750, total: 97500
    const r = calculateNewRegime(
      input({
        basicAnnual: 1500000,
        hraAnnual: 0,
        specialAllowanceAnnual: 0,
        otherAllowancesAnnual: 0,
        bonusAnnual: 0,
        pfValue: 0,
        additionalSection80C: 0,
        section80CCD1B: 0,
        section80DSelf: 0,
        section80DParents: 0,
        section80TTA: 0,
        professionalTax: 0,
      })
    );
    expect(r.taxableIncome).toBe(1425000);
    expect(r.taxBeforeRebate).toBe(93750);
    expect(r.cess).toBe(3750);
    expect(r.totalTax).toBe(97500);
  });

  it("30L gross — hits 25% slab", () => {
    // Gross 30L - 75K = 29,25,000 taxable
    // 0-4L: 0, 4-8L: 20000, 8-12L: 40000, 12-16L: 60000, 16-20L: 80000,
    // 20-24L: 100000, 24-29.25L: 30% * 5.25L = 157500
    // Total: 457500, cess: 18300, total: 475800
    const r = calculateNewRegime(
      input({
        basicAnnual: 3000000,
        hraAnnual: 0,
        specialAllowanceAnnual: 0,
        otherAllowancesAnnual: 0,
        bonusAnnual: 0,
        pfValue: 0,
        additionalSection80C: 0,
        section80CCD1B: 0,
        section80DSelf: 0,
        section80DParents: 0,
        section80TTA: 0,
        professionalTax: 0,
      })
    );
    expect(r.taxableIncome).toBe(2925000);
    expect(r.taxBeforeRebate).toBe(457500);
    expect(r.cess).toBe(18300);
    expect(r.totalTax).toBe(475800);
  });

  it("employer NPS deduction works in new regime", () => {
    // 12L basic, employer NPS 10% = 1.2L deduction
    // Gross 12L - 75K SD = 11.25L, then - 1.2L NPS = 10.05L taxable
    const r = calculateNewRegime(
      input({
        basicAnnual: 1200000,
        hraAnnual: 0,
        specialAllowanceAnnual: 0,
        otherAllowancesAnnual: 0,
        bonusAnnual: 0,
        pfValue: 0,
        npsEmployerMode: "percentage",
        npsEmployerValue: 10,
        additionalSection80C: 0,
        section80CCD1B: 0,
        section80DSelf: 0,
        section80DParents: 0,
        section80TTA: 0,
        professionalTax: 0,
      })
    );
    expect(r.section80CCD2).toBe(120000);
    expect(r.taxableIncome).toBe(1005000);
  });
});

// ==========================================================================
// Old Regime — Tax Slab Accuracy
// ==========================================================================
describe("Old Regime — slab calculations", () => {
  // Slabs (below 60): 0-2.5L: 0%, 2.5-5L: 5%, 5-10L: 20%, 10L+: 30%

  it("zero income = zero tax", () => {
    const r = calculateOldRegime(input({ basicAnnual: 0 }));
    expect(r.totalTax).toBe(0);
  });

  it("87A rebate — taxable income exactly 5L", () => {
    // 5L taxable → tax = 5% * 2.5L = 12500, rebate = 12500 → 0
    const r = calculateOldRegime(
      input({
        basicAnnual: 500000,
        hraAnnual: 50000,
        specialAllowanceAnnual: 0,
        otherAllowancesAnnual: 2500,
        bonusAnnual: 0,
        pfValue: 0,
        monthlyRent: 0,
        additionalSection80C: 0,
        section80CCD1B: 0,
        section80DSelf: 0,
        section80DParents: 0,
        section80TTA: 0,
        professionalTax: 2500,
      })
    );
    // Gross: 5,52,500 - 50K SD - 2500 PT = 5,00,000
    expect(r.taxableIncome).toBe(500000);
    expect(r.taxBeforeRebate).toBe(12500);
    expect(r.rebate87A).toBe(12500);
    expect(r.totalTax).toBe(0);
  });

  it("10L taxable — manual verification", () => {
    // Gross 10,52,500 - 50K SD - 2500 PT = 10L taxable (no deductions)
    // Tax: 0 + 12500 + 100000 = 112500, cess: 4500, total: 117000
    const r = calculateOldRegime(
      input({
        basicAnnual: 1052500,
        hraAnnual: 0,
        specialAllowanceAnnual: 0,
        otherAllowancesAnnual: 0,
        bonusAnnual: 0,
        pfValue: 0,
        monthlyRent: 0,
        additionalSection80C: 0,
        section80CCD1B: 0,
        section80DSelf: 0,
        section80DParents: 0,
        section80TTA: 0,
        professionalTax: 2500,
      })
    );
    expect(r.taxableIncome).toBe(1000000);
    expect(r.taxBeforeRebate).toBe(112500);
    expect(r.cess).toBe(4500);
    expect(r.totalTax).toBe(117000);
  });

  it("20L taxable — 30% slab", () => {
    // 20L taxable
    // Tax: 0 + 12500 + 100000 + 30% * 10L = 412500, cess: 16500, total: 429000
    const r = calculateOldRegime(
      input({
        basicAnnual: 2052500,
        hraAnnual: 0,
        specialAllowanceAnnual: 0,
        otherAllowancesAnnual: 0,
        bonusAnnual: 0,
        pfValue: 0,
        monthlyRent: 0,
        additionalSection80C: 0,
        section80CCD1B: 0,
        section80DSelf: 0,
        section80DParents: 0,
        section80TTA: 0,
        professionalTax: 2500,
      })
    );
    expect(r.taxableIncome).toBe(2000000);
    expect(r.taxBeforeRebate).toBe(412500);
    expect(r.cess).toBe(16500);
    expect(r.totalTax).toBe(429000);
  });
});

// ==========================================================================
// Old Regime — Deduction accuracy
// ==========================================================================
describe("Old Regime — deductions", () => {
  it("80C capped at 1.5L even when PF + additional exceeds it", () => {
    // PF 12% of 15L = 1.8L, additional 50K → raw = 2.3L, capped to 1.5L
    const r = calculateOldRegime(
      input({
        basicAnnual: 1500000,
        hraAnnual: 0,
        specialAllowanceAnnual: 0,
        otherAllowancesAnnual: 0,
        bonusAnnual: 0,
        pfMode: "percentage",
        pfValue: 12,
        monthlyRent: 0,
        additionalSection80C: 50000,
        section80CCD1B: 0,
        section80DSelf: 0,
        section80DParents: 0,
        section80TTA: 0,
        professionalTax: 0,
      })
    );
    expect(r.total80C).toBe(150000);
  });

  it("80CCD(1B) capped at 50K", () => {
    const r = calculateOldRegime(input({ section80CCD1B: 75000 }));
    expect(r.section80CCD1B).toBe(50000);
  });

  it("80D limits — non-senior self 25K, senior parent 50K", () => {
    const r = calculateOldRegime(
      input({
        basicAnnual: 1000000,
        section80DSelf: 30000,
        section80DParents: 60000,
        isSelfSenior: false,
        isParentSenior: true,
      })
    );
    expect(r.section80DSelf).toBe(25000);
    expect(r.section80DParents).toBe(50000);
    expect(r.total80D).toBe(75000);
  });

  it("80D limits — senior self 50K, non-senior parent 25K", () => {
    const r = calculateOldRegime(
      input({
        basicAnnual: 1000000,
        section80DSelf: 60000,
        section80DParents: 30000,
        isSelfSenior: true,
        isParentSenior: false,
      })
    );
    expect(r.section80DSelf).toBe(50000);
    expect(r.section80DParents).toBe(25000);
    expect(r.total80D).toBe(75000);
  });

  it("24(b) capped at 2L", () => {
    const r = calculateOldRegime(input({ section24b: 300000 }));
    expect(r.section24b).toBe(200000);
  });

  it("80TTA capped at 10K", () => {
    const r = calculateOldRegime(input({ section80TTA: 25000 }));
    expect(r.section80TTA).toBe(10000);
  });

  it("professional tax capped at 2500", () => {
    const r = calculateOldRegime(input({ professionalTax: 5000 }));
    expect(r.professionalTax).toBe(2500);
  });
});

// ==========================================================================
// HRA Exemption
// ==========================================================================
describe("Old Regime — HRA exemption", () => {
  it("zero rent = zero HRA exemption", () => {
    const r = calculateOldRegime(
      input({
        basicAnnual: 1200000,
        hraAnnual: 600000,
        monthlyRent: 0,
        isMetro: true,
      })
    );
    expect(r.hraExemption).toBe(0);
  });

  it("metro — min of 3 components", () => {
    // Basic 12L, HRA 6L, Rent 40K/month = 4.8L/yr, Metro
    // Component 1: HRA = 6,00,000
    // Component 2: 50% of 12L = 6,00,000
    // Component 3: 4,80,000 - 10% of 12L = 4,80,000 - 1,20,000 = 3,60,000
    // Min = 3,60,000
    const r = calculateOldRegime(
      input({
        basicAnnual: 1200000,
        hraAnnual: 600000,
        monthlyRent: 40000,
        isMetro: true,
        additionalSection80C: 0,
        section80CCD1B: 0,
        section80DSelf: 0,
        section80DParents: 0,
        section80TTA: 0,
        professionalTax: 0,
      })
    );
    expect(r.hraExemption).toBe(360000);
  });

  it("non-metro — 40% factor", () => {
    // Basic 12L, HRA 6L, Rent 40K/month = 4.8L/yr, Non-metro
    // Component 1: HRA = 6,00,000
    // Component 2: 40% of 12L = 4,80,000
    // Component 3: 4,80,000 - 1,20,000 = 3,60,000
    // Min = 3,60,000
    const r = calculateOldRegime(
      input({
        basicAnnual: 1200000,
        hraAnnual: 600000,
        monthlyRent: 40000,
        isMetro: false,
        additionalSection80C: 0,
        section80CCD1B: 0,
        section80DSelf: 0,
        section80DParents: 0,
        section80TTA: 0,
        professionalTax: 0,
      })
    );
    expect(r.hraExemption).toBe(360000);
  });

  it("low rent — component 3 is limiting", () => {
    // Basic 12L, HRA 6L, Rent 15K/month = 1.8L/yr, Metro
    // Component 1: 6L
    // Component 2: 6L
    // Component 3: 1,80,000 - 1,20,000 = 60,000
    // Min = 60,000
    const r = calculateOldRegime(
      input({
        basicAnnual: 1200000,
        hraAnnual: 600000,
        monthlyRent: 15000,
        isMetro: true,
        additionalSection80C: 0,
        section80CCD1B: 0,
        section80DSelf: 0,
        section80DParents: 0,
        section80TTA: 0,
        professionalTax: 0,
      })
    );
    expect(r.hraExemption).toBe(60000);
  });

  it("rent below 10% of basic = zero exemption", () => {
    // Basic 12L, rent 8K/month = 96K/yr
    // Component 3: 96000 - 120000 = -24000 → 0
    // Min(HRA, 50% basic, 0) = 0
    const r = calculateOldRegime(
      input({
        basicAnnual: 1200000,
        hraAnnual: 600000,
        monthlyRent: 8000,
        isMetro: true,
      })
    );
    expect(r.hraExemption).toBe(0);
  });

  it("HRA component is limiting", () => {
    // Basic 12L, HRA only 1L, Rent 60K/month, Metro
    // Component 1: 1,00,000
    // Component 2: 6,00,000
    // Component 3: 7,20,000 - 1,20,000 = 6,00,000
    // Min = 1,00,000
    const r = calculateOldRegime(
      input({
        basicAnnual: 1200000,
        hraAnnual: 100000,
        monthlyRent: 60000,
        isMetro: true,
        additionalSection80C: 0,
        section80CCD1B: 0,
        section80DSelf: 0,
        section80DParents: 0,
        section80TTA: 0,
        professionalTax: 0,
      })
    );
    expect(r.hraExemption).toBe(100000);
  });
});

// ==========================================================================
// PF % vs Absolute mode
// ==========================================================================
describe("PF mode — percentage vs absolute", () => {
  it("percentage mode: 12% of basic", () => {
    const r = calculateOldRegime(
      input({
        basicAnnual: 1000000,
        pfMode: "percentage",
        pfValue: 12,
        additionalSection80C: 0,
      })
    );
    // PF = 1,20,000 → 80C = min(120000, 150000) = 120000
    expect(r.pf80C).toBe(120000);
    expect(r.total80C).toBe(120000);
  });

  it("absolute mode: exact amount", () => {
    const r = calculateOldRegime(
      input({
        basicAnnual: 1000000,
        pfMode: "absolute",
        pfValue: 134367,
        additionalSection80C: 0,
      })
    );
    expect(r.pf80C).toBe(134367);
    expect(r.total80C).toBe(134367);
  });
});

// ==========================================================================
// Cess calculation
// ==========================================================================
describe("Cess — 4% Health & Education", () => {
  it("cess is 4% of tax after rebate", () => {
    // 15L gross, new regime → taxable 14.25L
    // Tax = 93750, no surcharge, cess = 3750
    const r = calculateNewRegime(
      input({
        basicAnnual: 1500000,
        hraAnnual: 0,
        specialAllowanceAnnual: 0,
        otherAllowancesAnnual: 0,
        bonusAnnual: 0,
        pfValue: 0,
        additionalSection80C: 0,
        section80CCD1B: 0,
        section80DSelf: 0,
        section80DParents: 0,
        section80TTA: 0,
        professionalTax: 0,
      })
    );
    expect(r.cess).toBe(Math.round(r.taxAfterRebate * 0.04));
  });

  it("zero tax = zero cess", () => {
    const r = calculateNewRegime(input({ basicAnnual: 400000 }));
    expect(r.cess).toBe(0);
  });
});

// ==========================================================================
// Surcharge
// ==========================================================================
describe("Surcharge", () => {
  it("no surcharge below 50L taxable", () => {
    const r = calculateNewRegime(
      input({
        basicAnnual: 5000000,
        hraAnnual: 0,
        specialAllowanceAnnual: 0,
        otherAllowancesAnnual: 0,
        bonusAnnual: 0,
        pfValue: 0,
        additionalSection80C: 0,
        section80CCD1B: 0,
        section80DSelf: 0,
        section80DParents: 0,
        section80TTA: 0,
        professionalTax: 0,
      })
    );
    // Taxable: 50L - 75K = 49,25,000 → no surcharge
    expect(r.surcharge).toBe(0);
  });

  it("10% surcharge for 50L-1Cr old regime", () => {
    // Taxable = 60L → tax = 0 + 12500 + 100000 + 30% * 50L = 16,12,500
    // Surcharge = 10% * 16,12,500 = 1,61,250
    const r = calculateOldRegime(
      input({
        basicAnnual: 6052500,
        hraAnnual: 0,
        specialAllowanceAnnual: 0,
        otherAllowancesAnnual: 0,
        bonusAnnual: 0,
        pfValue: 0,
        monthlyRent: 0,
        additionalSection80C: 0,
        section80CCD1B: 0,
        section80DSelf: 0,
        section80DParents: 0,
        section80TTA: 0,
        professionalTax: 2500,
      })
    );
    expect(r.taxableIncome).toBe(6000000);
    expect(r.taxBeforeRebate).toBe(1612500);
    expect(r.surcharge).toBe(161250);
  });
});

// ==========================================================================
// End-to-end: full scenario with all deductions
// ==========================================================================
describe("End-to-end — full deduction scenario", () => {
  it("22L gross, all deductions maxed, 40K rent metro", () => {
    const i = input({
      basicAnnual: 1200000,
      hraAnnual: 600000,
      specialAllowanceAnnual: 376000,
      otherAllowancesAnnual: 24000,
      bonusAnnual: 0,
      pfMode: "percentage",
      pfValue: 12,
      npsEmployerMode: "percentage",
      npsEmployerValue: 0,
      isMetro: true,
      monthlyRent: 40000,
      ageCategory: "below60",
      additionalSection80C: 30000, // PF=144000, so 144K+30K=174K → capped 150K
      section80CCD1B: 50000,
      section80DSelf: 25000,
      section80DParents: 25000,
      isSelfSenior: false,
      isParentSenior: false,
      section24b: 200000,
      section80E: 0,
      section80TTA: 10000,
      professionalTax: 2500,
    });

    const newR = calculateNewRegime(i);
    const oldR = calculateOldRegime(i);

    // New: Gross 22L - 75K = 21,25,000 taxable
    expect(newR.grossSalary).toBe(2200000);
    expect(newR.taxableIncome).toBe(2125000);

    // Old: Gross 22L
    expect(oldR.grossSalary).toBe(2200000);

    // HRA: min(6L, 50%*12L=6L, 4.8L-1.2L=3.6L) = 3.6L
    expect(oldR.hraExemption).toBe(360000);

    // 80C: PF=144000, additional=30000, raw=174000, capped=150000
    expect(oldR.pf80C).toBe(144000);
    expect(oldR.total80C).toBe(150000);

    // Deductions: 150K + 50K + 50K + 200K + 10K = 460000
    expect(oldR.totalDeductions).toBe(460000);

    // Old regime should produce lower tax than new here (rent + deductions)
    expect(oldR.totalTax).toBeLessThan(newR.totalTax);
  });
});

// ==========================================================================
// Standard deduction difference between regimes
// ==========================================================================
describe("Standard deduction", () => {
  it("new regime: 75K", () => {
    const r = calculateNewRegime(input({ basicAnnual: 1000000 }));
    expect(r.standardDeduction).toBe(75000);
  });

  it("old regime: 50K", () => {
    const r = calculateOldRegime(input({ basicAnnual: 1000000 }));
    expect(r.standardDeduction).toBe(50000);
  });
});

// ==========================================================================
// Effective rate & monthly calculations
// ==========================================================================
describe("Derived values", () => {
  it("effective rate = totalTax / grossSalary * 100", () => {
    const r = calculateNewRegime(
      input({
        basicAnnual: 2000000,
        hraAnnual: 0,
        specialAllowanceAnnual: 0,
        otherAllowancesAnnual: 0,
        bonusAnnual: 0,
        pfValue: 0,
        additionalSection80C: 0,
        section80CCD1B: 0,
        section80DSelf: 0,
        section80DParents: 0,
        section80TTA: 0,
        professionalTax: 0,
      })
    );
    const expected = (r.totalTax / r.grossSalary) * 100;
    expect(r.effectiveRate).toBeCloseTo(expected, 2);
  });

  it("monthly tax = totalTax / 12 (rounded)", () => {
    const r = calculateNewRegime(
      input({
        basicAnnual: 1500000,
        hraAnnual: 0,
        specialAllowanceAnnual: 0,
        otherAllowancesAnnual: 0,
        bonusAnnual: 0,
        pfValue: 0,
        additionalSection80C: 0,
        section80CCD1B: 0,
        section80DSelf: 0,
        section80DParents: 0,
        section80TTA: 0,
        professionalTax: 0,
      })
    );
    expect(r.monthlyTax).toBe(Math.round(r.totalTax / 12));
  });
});
