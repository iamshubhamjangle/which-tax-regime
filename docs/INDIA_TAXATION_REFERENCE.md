# India Income Tax Reference Guide for Salaried Employees

**Applicable for: FY 2025-26 (AY 2026-27)**
**Based on: Union Budget 2025 (announced Feb 1, 2025)**

> **Disclaimer**: Based on Budget 2025 proposals and enacted provisions up to early 2025. Verify final numbers from the Income Tax Department (incometaxindia.gov.in) or a qualified CA before production use.

---

## Table of Contents

1. [Salary Structure & Components](#1-salary-structure--components)
2. [Old Regime - Tax Slabs & Rates](#2-old-regime---tax-slabs--rates)
3. [New Regime - Tax Slabs & Rates (Section 115BAC)](#3-new-regime---tax-slabs--rates-section-115bac)
4. [Standard Deduction](#4-standard-deduction)
5. [Deductions Under Old Regime (Chapter VI-A)](#5-deductions-under-old-regime-chapter-vi-a)
6. [Exemptions Under Old Regime](#6-exemptions-under-old-regime)
7. [Deductions Allowed Under New Regime](#7-deductions-allowed-under-new-regime)
8. [Deductions NOT Allowed Under New Regime](#8-deductions-not-allowed-under-new-regime)
9. [Rebate Under Section 87A](#9-rebate-under-section-87a)
10. [Surcharge & Cess](#10-surcharge--cess)
11. [EPF Rules & Tax Treatment](#11-epf-rules--tax-treatment)
12. [Gratuity Tax Rules](#12-gratuity-tax-rules)
13. [Leave Encashment Tax Rules](#13-leave-encashment-tax-rules)
14. [Professional Tax by State](#14-professional-tax-by-state)
15. [Step-by-Step Tax Calculation](#15-step-by-step-tax-calculation)
16. [Old vs New Regime Comparison](#16-old-vs-new-regime-comparison)
17. [Key Formulas for Tool Implementation](#17-key-formulas-for-tool-implementation)

---

## 1. Salary Structure & Components

### Typical CTC Breakdown

| Component | Typical % of CTC | Tax Treatment |
|-----------|------------------|---------------|
| **Basic Salary** | 40-50% | Fully taxable |
| **Dearness Allowance (DA)** | Varies | Fully taxable |
| **HRA** | 40-50% of Basic | Exempt (Old) / Taxable (New) |
| **Special Allowance** | Varies | Fully taxable (both regimes) |
| **Conveyance Allowance** | Varies | Taxable (fixed); Exempt if for duties |
| **Medical Allowance** | Varies | Fully taxable (both regimes) |
| **LTA** | Varies | Exempt (Old) / Taxable (New) |
| **Employer EPF** | 12% of Basic+DA | Exempt up to Rs 7.5L aggregate |
| **Employer NPS** | Up to 10-14% of Basic+DA | Exempt (both regimes) |
| **Bonus / Performance Pay** | Varies | Fully taxable |
| **Gratuity (notional)** | 4.81% of Basic | Exempt on retirement (limits apply) |

### Key Notes
- **Basic Salary**: Forms the base for PF, gratuity, HRA calculations. Fully taxable.
- **DA**: Added to Basic for PF/gratuity when it forms part of retirement benefit terms. Fully taxable.
- **HRA**: Only exempt under old regime with conditions (see Section 6).
- **Special Allowance**: No exemption available under either regime.
- **Medical Allowance**: The old Rs 15,000 medical reimbursement exemption was abolished from FY 2018-19.

---

## 2. Old Regime - Tax Slabs & Rates

### Individuals (Below 60 years)

| Taxable Income Slab | Tax Rate |
|---------------------|----------|
| Up to Rs 2,50,000 | Nil |
| Rs 2,50,001 - Rs 5,00,000 | 5% |
| Rs 5,00,001 - Rs 10,00,000 | 20% |
| Above Rs 10,00,000 | 30% |

### Senior Citizens (60 to 80 years)

| Taxable Income Slab | Tax Rate |
|---------------------|----------|
| Up to Rs 3,00,000 | Nil |
| Rs 3,00,001 - Rs 5,00,000 | 5% |
| Rs 5,00,001 - Rs 10,00,000 | 20% |
| Above Rs 10,00,000 | 30% |

### Super Senior Citizens (80+ years)

| Taxable Income Slab | Tax Rate |
|---------------------|----------|
| Up to Rs 5,00,000 | Nil |
| Rs 5,00,001 - Rs 10,00,000 | 20% |
| Above Rs 10,00,000 | 30% |

---

## 3. New Regime - Tax Slabs & Rates (Section 115BAC)

### FY 2025-26 (Budget 2025 - Revised Slabs)

| Taxable Income Slab | Tax Rate |
|---------------------|----------|
| Up to Rs 4,00,000 | Nil |
| Rs 4,00,001 - Rs 8,00,000 | 5% |
| Rs 8,00,001 - Rs 12,00,000 | 10% |
| Rs 12,00,001 - Rs 16,00,000 | 15% |
| Rs 16,00,001 - Rs 20,00,000 | 20% |
| Rs 20,00,001 - Rs 24,00,000 | 25% |
| Above Rs 24,00,000 | 30% |

### Previous Year (FY 2024-25) for Reference

| Taxable Income Slab | Tax Rate |
|---------------------|----------|
| Up to Rs 3,00,000 | Nil |
| Rs 3,00,001 - Rs 7,00,000 | 5% |
| Rs 7,00,001 - Rs 10,00,000 | 10% |
| Rs 10,00,001 - Rs 12,00,000 | 15% |
| Rs 12,00,001 - Rs 15,00,000 | 20% |
| Above Rs 15,00,000 | 30% |

### Key Changes in Budget 2025
- Nil slab raised: Rs 3L → Rs 4L
- 7 slabs instead of 6 (more granular)
- Section 87A rebate: Rs 7L → Rs 12L
- Max rebate: Rs 25,000 → Rs 60,000
- Effective zero tax up to Rs 12,75,000 (for salaried with Rs 75K standard deduction)

---

## 4. Standard Deduction

| Regime | Amount | Applicable To |
|--------|--------|---------------|
| **Old Regime** | Rs 50,000 | Salaried employees & pensioners |
| **New Regime** | Rs 75,000 | Salaried employees & pensioners |

- Flat deduction from salary/pension income
- No bills/proofs required
- Replaced the earlier transport allowance (Rs 19,200) and medical reimbursement (Rs 15,000) from FY 2018-19

---

## 5. Deductions Under Old Regime (Chapter VI-A)

### Section 80C - Aggregate Limit: Rs 1,50,000

| Investment/Expenditure | Details |
|----------------------|---------|
| **PPF** | Public Provident Fund - up to Rs 1,50,000/year deposit |
| **ELSS** | Equity Linked Savings Scheme - 3-year lock-in |
| **EPF** | Employee's own contribution (12% of Basic+DA) |
| **LIC Premium** | Life insurance premiums paid |
| **NSC** | National Savings Certificates |
| **SCSS** | Senior Citizens Savings Scheme |
| **Sukanya Samriddhi** | Girl child savings scheme |
| **5-Year Tax Saver FD** | Fixed deposit with 5-year lock-in |
| **Tuition Fees** | For up to 2 children (full-time education in India) |
| **Home Loan Principal** | Principal repayment of housing loan |
| **Stamp Duty/Registration** | On house property purchase (year of payment only) |
| **ULIP** | Unit Linked Insurance Plan premiums |

**Combined cap across ALL 80C instruments: Rs 1,50,000**

### Section 80CCC - Pension Fund
- Contribution to pension fund (e.g., LIC Jeevan Suraksha)
- **Included within the 80C limit** of Rs 1,50,000

### Section 80CCD(1) - Employee NPS Contribution
- **Included within the 80C limit** of Rs 1,50,000
- Capped at 10% of salary (Basic + DA) for salaried employees

### Section 80CCD(1B) - Additional NPS Deduction
- **Rs 50,000** additional deduction OVER AND ABOVE the 80C limit
- NPS Tier I account contributions only

### Section 80CCD(2) - Employer NPS Contribution
- Up to **14% of Basic+DA** for Central Government employees
- Up to **10% of Basic+DA** for all others
- **Over and above** 80C and 80CCD(1B) limits
- **Available in BOTH old and new regimes**

### Section 80D - Health Insurance Premiums

| Category | Below 60 Years | 60+ Years (Senior) |
|----------|----------------|---------------------|
| Self + Spouse + Children | Rs 25,000 | Rs 50,000 |
| Parents | Rs 25,000 | Rs 50,000 |
| **Maximum Combined** | **Rs 50,000** | **Rs 1,00,000** |

- **Preventive health check-up**: Rs 5,000 (included within above limits, not additional)
- **No insurance (super senior 80+)**: Medical expenditure up to Rs 50,000

### Section 80E - Education Loan Interest
- **No upper limit** on deduction amount
- Interest on loan for higher education (self, spouse, children, or legal ward)
- Available for **8 consecutive assessment years** from year of first repayment
- Loan must be from a financial institution or approved charitable institution

### Section 80G - Donations
| Type | Deduction |
|------|-----------|
| PM National Relief Fund, National Defence Fund | 100% without limit |
| Certain approved funds | 100% with limit (10% of adjusted GTI) |
| Certain government funds | 50% without limit |
| Most charitable institutions | 50% with limit (10% of adjusted GTI) |

- Cash donations above Rs 2,000 are NOT eligible (must use cheque/digital)

### Section 80TTA - Savings Account Interest (Non-senior citizens)
- Deduction up to **Rs 10,000** on savings account interest
- Banks, co-operative societies, post office
- Does NOT cover FD/RD interest

### Section 80TTB - Interest Income (Senior Citizens 60+)
- Deduction up to **Rs 50,000** on ALL interest (savings, FD, RD)
- Banks, co-operative societies, post office
- **Mutually exclusive** with 80TTA

### Section 80EEA - Affordable Housing Loan Interest
- Additional deduction up to **Rs 1,50,000** on home loan interest
- **Conditions**: Loan sanctioned between 1 Apr 2019 - 31 Mar 2022; property stamp value ≤ Rs 45 lakh; no other house owned
- **Expired** for new loans (only existing eligible loans can claim)

### Section 80EEB - Electric Vehicle Loan Interest
- Deduction up to **Rs 1,50,000** on EV loan interest
- Loan sanctioned between 1 Apr 2019 - 31 Mar 2023
- **Expired** for new loans

### Section 24(b) - Home Loan Interest (Under House Property Head)

| Property Type | Limit |
|--------------|-------|
| **Self-occupied** | Rs 2,00,000/year |
| **Let-out** | No upper limit (but net loss set-off capped at Rs 2L) |
| **Construction not completed within 5 years** | Rs 30,000 |

- Pre-construction interest: Deductible in 5 equal installments from year of completion

### Section 80DD - Disabled Dependent
- **Rs 75,000** (40%+ disability)
- **Rs 1,25,000** (80%+ severe disability)

### Section 80DDB - Medical Treatment (Specified Diseases)
- Up to **Rs 40,000** (below 60 years)
- Up to **Rs 1,00,000** (60+ years)

### Section 80U - Person with Disability (Self)
- **Rs 75,000** (40%+ disability)
- **Rs 1,25,000** (80%+ severe disability)

### Section 80GG - Rent Paid (No HRA from Employer)
- Least of: Rs 5,000/month, 25% of total income, or rent paid minus 10% of total income
- Applicable only if no HRA is received

---

## 6. Exemptions Under Old Regime

### HRA Exemption (Section 10(13A))

**Exempt amount = Minimum of:**
1. Actual HRA received from employer
2. 50% of (Basic + DA) if **metro city** (Delhi, Mumbai, Kolkata, Chennai); 40% if **non-metro**
3. Actual rent paid **minus** 10% of (Basic + DA)

```
HRA_Exempt = min(
    actual_hra_received,
    (0.50 or 0.40) × (basic + da),
    rent_paid - 0.10 × (basic + da)
)
Taxable HRA = Actual HRA - HRA_Exempt
```

**Notes:**
- "Salary" for HRA = Basic + DA (only DA forming part of retirement benefits)
- If rent paid < 10% of salary, component 3 becomes zero/negative → minimal exemption
- Must actually be paying rent; PAN of landlord required if rent > Rs 1,00,000/year

### LTA Exemption (Section 10(5))

- Actual travel expenses for domestic travel within India
- Covers employee + family (spouse, 2 children born after 1 Oct 1998, dependent parents/siblings)
- **Claimable twice in a block of 4 years**
  - Current block: 2022-2025
  - Next block: 2026-2029
- Only economy class air / AC first-class rail fare (shortest route) is eligible
- Accommodation, food, sightseeing NOT covered
- One unclaimed journey can carry forward to first year of next block

### Professional Tax Deduction (Section 16(iii))
- Actual professional tax paid (deducted by employer)
- Maximum: **Rs 2,500/year** (constitutional cap)
- Fully deductible from salary income under old regime

### Entertainment Allowance (Section 16(ii))
- Only for **government employees**
- Least of: Rs 5,000, 20% of salary, or actual allowance received

---

## 7. Deductions Allowed Under New Regime

The new regime allows **very limited** deductions:

| Deduction | Details |
|-----------|---------|
| **Standard Deduction** | Rs 75,000 (FY 2025-26) |
| **Section 80CCD(2)** | Employer NPS contribution (10% of Basic+DA; 14% for CG employees) |
| **Section 80CCH** | Agniveer Corpus Fund |
| **Section 80JJAA** | Deduction for new employees (employer-level) |
| **Transport allowance (disabled)** | For commuting to work |
| **Conveyance for duties** | Actual expenditure on official travel |
| **VRS exemption (Sec 10(10C))** | Up to Rs 5 lakh |
| **Gratuity exemption (Sec 10(10))** | Subject to limits (see Section 12) |
| **Leave encashment (Sec 10(10AA))** | On retirement, subject to limits (see Section 13) |
| **Employer EPF/NPS/Super** | Exempt up to Rs 7.5L aggregate (Sec 10(13)) |
| **Family pension deduction** | Rs 15,000 or 1/3rd of pension (Sec 57(iia)) |
| **Loss from house property** | Up to Rs 2L set-off (for let-out property) |
| **Retrenchment compensation** | Up to Rs 5L (Sec 10(10B)) |

---

## 8. Deductions NOT Allowed Under New Regime

| Section | Deduction | Limit in Old Regime |
|---------|-----------|-------------------|
| **80C** | PPF, ELSS, LIC, EPF, Tuition, Home loan principal | Rs 1,50,000 |
| **80CCD(1B)** | Additional NPS (employee) | Rs 50,000 |
| **80D** | Health insurance premium | Rs 25K-1L |
| **80E** | Education loan interest | No limit |
| **80G** | Donations | Varies |
| **80TTA/80TTB** | Savings/interest income | Rs 10K/50K |
| **80DD** | Disabled dependent | Rs 75K/1.25L |
| **80DDB** | Specified diseases | Rs 40K/1L |
| **80U** | Person with disability | Rs 75K/1.25L |
| **80GG** | Rent (no HRA) | Varies |
| **80EEA/80EEB** | Home/EV loan interest | Rs 1.5L |
| **10(13A)** | HRA Exemption | Varies |
| **10(5)** | LTA Exemption | Varies |
| **24(b)** | Home loan interest (self-occupied) | Rs 2,00,000 |
| **16(iii)** | Professional Tax | Rs 2,500 |
| **16(ii)** | Entertainment Allowance | Rs 5,000 |
| **10(14)** | Most special allowances (children edu, hostel) | Varies |

---

## 9. Rebate Under Section 87A

| Parameter | Old Regime | New Regime (FY 2025-26) |
|-----------|-----------|------------------------|
| **Income Threshold** | Rs 5,00,000 | Rs 12,00,000 |
| **Max Rebate Amount** | Rs 12,500 | Rs 60,000 |
| **Effective Zero-Tax Income** | Rs 5,00,000 | Rs 12,00,000 |
| **Effective Zero-Tax (Salaried)** | Rs 5,50,000 (with Rs 50K SD) | Rs 12,75,000 (with Rs 75K SD) |

- Available to **resident individuals only**
- Rebate is applied on tax BEFORE cess
- Marginal relief applies at the threshold boundary

### New Regime 87A Illustration
On Rs 12L taxable income:
- 0-4L = Rs 0
- 4-8L = 5% × 4L = Rs 20,000
- 8-12L = 10% × 4L = Rs 40,000
- **Total tax = Rs 60,000**
- **Rebate = Rs 60,000**
- **Net tax = NIL**

---

## 10. Surcharge & Cess

### Surcharge Rates

| Total Income | Old Regime | New Regime |
|-------------|-----------|-----------|
| Up to Rs 50 lakh | Nil | Nil |
| Rs 50L - Rs 1 crore | 10% | 10% |
| Rs 1Cr - Rs 2 crore | 15% | 15% |
| Rs 2Cr - Rs 5 crore | 25% | 25% |
| Above Rs 5 crore | **37%** | **25%** (capped) |

**Key difference**: New regime caps surcharge at 25% (old regime goes up to 37%).

### Health & Education Cess
- **4%** on (Income Tax + Surcharge)
- Applied universally after tax + surcharge computation

### Marginal Relief
Surcharge is subject to marginal relief at each threshold — total tax + surcharge at the boundary should not exceed the income above the threshold plus the tax at the threshold.

### Total Tax Formula
```
Total Tax = (Income Tax + Surcharge) × 1.04
         = (Income Tax + Surcharge) + 4% Cess
```

---

## 11. EPF Rules & Tax Treatment

### Contribution Rates

| Component | Rate | Base |
|-----------|------|------|
| **Employee EPF** | 12% | Basic + DA |
| **Employer EPF** | 3.67% | Basic + DA |
| **Employer EPS** | 8.33% | Basic + DA (capped at Rs 15,000/month) |
| **EPS cap** | Rs 1,250/month | 8.33% × Rs 15,000 |

Total employer contribution = 12% of (Basic + DA), split between EPF and EPS.

### PF Wage Ceiling
- Mandatory PF applicable when Basic + DA ≤ Rs 15,000/month
- Employers can (and usually do) opt for PF on full Basic + DA even above ceiling

### Tax Treatment

| Aspect | Old Regime | New Regime |
|--------|-----------|-----------|
| Employee contribution | Deductible under 80C (within Rs 1.5L) | No deduction |
| Employer contribution | Exempt up to Rs 7.5L aggregate | Exempt up to Rs 7.5L aggregate |
| Interest on EPF | Tax-free up to 9.5% rate | Tax-free up to 9.5% rate |
| Employee PF > Rs 2.5L/year | Interest on excess is taxable | Interest on excess is taxable |
| Withdrawal (after 5 yrs) | Tax-free | Tax-free |
| Withdrawal (before 5 yrs) | Taxable | Taxable |

### EPF Interest on Excess Contribution (from FY 2021-22)
- Employee contribution > Rs 2,50,000/year (Rs 5L if no employer contribution): interest on excess is taxable
- Two PF accounts maintained: taxable and non-taxable

---

## 12. Gratuity Tax Rules (Section 10(10))

### Eligibility
- 5 years of continuous service (relaxed for death/disability)

### Exemption Calculation

**Government Employees**: Entire gratuity is exempt.

**Private (Covered under Payment of Gratuity Act):**
Exempt = Minimum of:
1. Actual gratuity received
2. **Rs 25,00,000** (ceiling)
3. 15 days wages × years of service (wages = last drawn Basic + DA)

```
Gratuity = (Last_Basic + DA) × 15 × Years_of_Service / 26
```

**Private (NOT covered under Gratuity Act):**
Exempt = Minimum of:
1. Actual gratuity received
2. **Rs 25,00,000** (ceiling)
3. Half month's average salary × years of service

```
Gratuity = Average_Salary_Last_10_Months × Years_of_Service / 2
```

**Available under BOTH old and new regimes.**

---

## 13. Leave Encashment Tax Rules (Section 10(10AA))

### On Retirement/Superannuation

**Government Employees**: Fully exempt.

**Private Sector:**
Exempt = Minimum of:
1. Actual leave encashment received
2. **Rs 25,00,000** (ceiling, updated from Rs 3L effective FY 2023-24)
3. 10 months' average salary (Basic + DA of last 10 months)
4. Cash equivalent of leave balance (max 30 days per year of service)

### During Employment
- **Fully taxable** under both regimes

**Available under BOTH old and new regimes.**

---

## 14. Professional Tax by State

| State | Max Annual | Monthly Slabs (Highest Bracket) |
|-------|-----------|-------------------------------|
| **Maharashtra** | Rs 2,500 | >Rs 10K: Rs 200/month (Rs 300 in Feb) |
| **Karnataka** | Rs 2,400 | >Rs 25K: Rs 200/month |
| **West Bengal** | Rs 2,500 | Graduated; max Rs 200/month (Rs 300 in Feb) |
| **Andhra Pradesh** | Rs 2,500 | >Rs 20K: Rs 200/month (Rs 300 in Feb) |
| **Telangana** | Rs 2,500 | Similar to AP |
| **Tamil Nadu** | Rs 2,500 | Half-yearly slabs; max Rs 1,250/half-year |
| **Gujarat** | Rs 2,500 | >Rs 12K: Rs 200/month (Rs 300 in Feb) |
| **Madhya Pradesh** | Rs 2,500 | >Rs 25K: Rs 208/month |
| **Kerala** | Rs 2,500 | Graduated; max Rs 250/month |
| **Odisha** | Rs 2,500 | >Rs 25K: Rs 200/month (Rs 300 in Feb) |
| **Assam** | Rs 2,500 | Graduated slabs |
| **Delhi** | **Nil** | Not levied |
| **Rajasthan** | **Nil** | Not levied |
| **Uttarakhand** | **Nil** | Not levied |

- Constitutional cap: Rs 2,500/year
- **Old regime**: Deductible under Section 16(iii)
- **New regime**: NOT separately deductible (subsumed in standard deduction)

---

## 15. Step-by-Step Tax Calculation

### Old Regime Calculation Flow

```
Step 1:  Gross Salary
         = Basic + DA + HRA + Special Allowance + LTA + Bonus + Other Allowances

Step 2:  Less: Exempt Allowances
         - HRA Exemption (Section 10(13A)) = min(actual HRA, 50%/40% of Basic+DA, Rent-10% of Basic+DA)
         - LTA Exemption (Section 10(5)) = actual travel cost (if claimed)

Step 3:  Gross Taxable Salary = Step 1 - Step 2

Step 4:  Less: Standard Deduction = Rs 50,000
         Less: Professional Tax = actual (max Rs 2,500)
         Less: Entertainment Allowance (govt employees only)

Step 5:  Net Salary Income = Step 3 - Step 4

Step 6:  Add: Income from Other Sources
         - House Property income (rental - 30% standard deduction - interest)
         - Interest income, capital gains, other income

Step 7:  Gross Total Income (GTI) = Step 5 + Step 6

Step 8:  Less: Chapter VI-A Deductions
         - 80C: up to Rs 1,50,000
         - 80CCD(1B): up to Rs 50,000
         - 80CCD(2): employer NPS (no cap within salary limits)
         - 80D: up to Rs 1,00,000
         - 80E: education loan interest (no limit)
         - 80G: donations
         - 80TTA/80TTB: Rs 10,000/50,000
         - 24(b): home loan interest up to Rs 2,00,000

Step 9:  Total Taxable Income = Step 7 - Step 8

Step 10: Apply tax slabs (based on age category)
Step 11: Less: Rebate u/s 87A (if taxable income ≤ Rs 5L)
Step 12: Add: Surcharge (if applicable)
Step 13: Add: 4% Health & Education Cess
Step 14: Less: TDS already deducted / Advance tax paid
Step 15: Final Tax Payable / Refund
```

### New Regime Calculation Flow

```
Step 1:  Gross Salary
         = Basic + DA + HRA + Special Allowance + LTA + Bonus + Other Allowances
         (ALL allowances are taxable - no HRA/LTA exemption)

Step 2:  Less: Limited Exemptions
         - Transport allowance for disabled (if applicable)
         - Conveyance for official duties (actual)

Step 3:  Gross Taxable Salary = Step 1 - Step 2

Step 4:  Less: Standard Deduction = Rs 75,000

Step 5:  Less: Employer NPS Contribution u/s 80CCD(2)
         = Lower of actual or 10% of Basic+DA (14% for CG employees)

Step 6:  Net Salary Income = Step 3 - Step 4 - Step 5

Step 7:  Add: Income from Other Sources

Step 8:  Less: Loss from House Property (max Rs 2L set-off)

Step 9:  Net Taxable Income

Step 10: Apply new regime tax slabs (same for all ages)
Step 11: Less: Rebate u/s 87A (if taxable income ≤ Rs 12L)
Step 12: Add: Surcharge (if applicable)
Step 13: Add: 4% Health & Education Cess
Step 14: Final Tax Liability
```

---

## 16. Old vs New Regime Comparison

### Quick Decision Matrix

| Factor | Favors Old Regime | Favors New Regime |
|--------|------------------|-------------------|
| HRA exemption | High rent in metro | Low/no rent |
| Section 80C investments | Maxed out (Rs 1.5L) | Not investing |
| Home loan | Both principal + interest | No home loan |
| Health insurance (80D) | Family + parents premiums | Minimal insurance |
| NPS (80CCD(1B)) | Additional Rs 50K NPS | No NPS |
| Total deductions | > Rs 3.75L+ | < Rs 3.75L |
| Income level | Moderate (8-15L) | High (>20L) or Low (<12.75L) |

### Breakeven Analysis (Approximate)

For income **up to Rs 12.75L** (gross salary for salaried): **New regime is almost always better** (zero tax with Rs 75K standard deduction + Rs 60K rebate).

For income **above Rs 15L**: Compare total deductions:
- If total deductions (80C + 80D + HRA + 24b + 80CCD(1B) + others) exceed approximately **Rs 3.75 - 4.5 lakh**, old regime MAY be better
- The exact breakeven varies with income level due to different slab rates

### Regime Selection Rules
- **New regime is DEFAULT** since FY 2023-24
- **Salaried (no business income)**: Can switch every year; final choice at ITR filing
- **Business income**: Opt out of new → can return only ONCE
- Form 10-IE/10-IEA for individuals with business income

---

## 17. Key Formulas for Tool Implementation

### Tax Calculation - Old Regime (Below 60)

```typescript
function calculateOldRegimeTax(taxableIncome: number): number {
  if (taxableIncome <= 250000) return 0;
  if (taxableIncome <= 500000) return (taxableIncome - 250000) * 0.05;
  if (taxableIncome <= 1000000) return 12500 + (taxableIncome - 500000) * 0.20;
  return 112500 + (taxableIncome - 1000000) * 0.30;
}
```

### Tax Calculation - New Regime (FY 2025-26)

```typescript
function calculateNewRegimeTax(taxableIncome: number): number {
  if (taxableIncome <= 400000) return 0;
  if (taxableIncome <= 800000) return (taxableIncome - 400000) * 0.05;
  if (taxableIncome <= 1200000) return 20000 + (taxableIncome - 800000) * 0.10;
  if (taxableIncome <= 1600000) return 60000 + (taxableIncome - 1200000) * 0.15;
  if (taxableIncome <= 2000000) return 120000 + (taxableIncome - 1600000) * 0.20;
  if (taxableIncome <= 2400000) return 200000 + (taxableIncome - 2000000) * 0.25;
  return 300000 + (taxableIncome - 2400000) * 0.30;
}
```

### HRA Exemption

```typescript
function calculateHRAExemption(
  basicDA: number,         // Annual Basic + DA
  actualHRA: number,       // Annual HRA received
  rentPaid: number,        // Annual rent paid
  isMetro: boolean         // Delhi, Mumbai, Kolkata, Chennai
): number {
  const percentOfBasic = isMetro ? 0.50 : 0.40;
  return Math.max(0, Math.min(
    actualHRA,
    percentOfBasic * basicDA,
    rentPaid - 0.10 * basicDA
  ));
}
```

### Surcharge Calculation

```typescript
function calculateSurcharge(tax: number, income: number, isNewRegime: boolean): number {
  if (income <= 5000000) return 0;
  if (income <= 10000000) return tax * 0.10;
  if (income <= 20000000) return tax * 0.15;
  if (isNewRegime || income <= 50000000) return tax * 0.25;
  return tax * 0.37; // Only old regime, > 5Cr
}
// Note: Marginal relief must be applied at each threshold
```

### Section 87A Rebate

```typescript
function calculateRebate(tax: number, taxableIncome: number, isNewRegime: boolean): number {
  if (isNewRegime) {
    return taxableIncome <= 1200000 ? Math.min(tax, 60000) : 0;
  } else {
    return taxableIncome <= 500000 ? Math.min(tax, 12500) : 0;
  }
}
```

### EPF Calculation

```typescript
function calculateEPF(basicDA: number) {
  const monthlyBasicDA = basicDA / 12;
  const employeeContribution = basicDA * 0.12;
  const epsMonthly = Math.min(monthlyBasicDA, 15000) * 0.0833;
  const epsAnnual = epsMonthly * 12;
  const employerEPF = basicDA * 0.12 - epsAnnual;
  return { employeeContribution, employerEPF, epsAnnual };
}
```

### Gratuity (Under Gratuity Act)

```typescript
function calculateGratuity(lastBasicDA: number, yearsOfService: number): number {
  return (lastBasicDA / 12) * 15 * yearsOfService / 26;
}
```

### Final Tax

```typescript
function calculateFinalTax(
  tax: number,
  surcharge: number,
  rebate: number
): number {
  const taxAfterRebate = Math.max(0, tax - rebate);
  const totalBeforeCess = taxAfterRebate + surcharge;
  const cess = totalBeforeCess * 0.04;
  return totalBeforeCess + cess;
}
```

---

## 18. Maximum Deduction Potential Summary (Old Regime)

| Deduction | Max Amount |
|-----------|-----------|
| Standard Deduction | Rs 50,000 |
| Professional Tax | Rs 2,500 |
| Section 80C | Rs 1,50,000 |
| Section 80CCD(1B) - NPS | Rs 50,000 |
| Section 80CCD(2) - Employer NPS | 10-14% of Basic+DA |
| Section 80D (self+parents, all senior) | Rs 1,00,000 |
| Section 24(b) - Home loan interest | Rs 2,00,000 |
| Section 80TTA | Rs 10,000 |
| Section 80E - Education loan interest | No limit |
| HRA Exemption | Varies |
| LTA Exemption | Varies |
| **Total (excl. variable items)** | **~Rs 6,12,500+** |

---

## 19. Tool Input Fields (Recommended for UI)

For the tax comparison tool, collect these inputs from the user:

### Salary Details
- [ ] Annual CTC / Gross Salary
- [ ] Basic Salary (annual)
- [ ] DA (annual)
- [ ] HRA (annual)
- [ ] Special Allowance (annual)
- [ ] LTA (annual)
- [ ] Bonus / Variable Pay (annual)
- [ ] Other Allowances (annual)

### Personal Details
- [ ] Age category (Below 60 / 60-80 / 80+)
- [ ] City (Metro / Non-metro) — for HRA calculation
- [ ] Monthly rent paid
- [ ] State — for professional tax

### Investments & Deductions (Old Regime)
- [ ] 80C investments total (PPF, ELSS, LIC, EPF employee, etc.)
- [ ] 80CCD(1B) - NPS additional
- [ ] 80CCD(2) - Employer NPS contribution
- [ ] 80D - Health insurance (self + parents, with age indicators)
- [ ] 80E - Education loan interest paid
- [ ] 80G - Donations
- [ ] 80TTA/80TTB - Savings account interest
- [ ] Section 24(b) - Home loan interest paid
- [ ] Other deductions (80DD, 80DDB, 80U, 80GG)

### Other Income
- [ ] Rental income (if any)
- [ ] Interest income (FD, savings, etc.)
- [ ] Capital gains (if any)

### Output
- Old regime tax calculation (step by step)
- New regime tax calculation (step by step)
- Side-by-side comparison with savings amount
- Recommendation on which regime to choose
- Monthly take-home estimate under each regime
