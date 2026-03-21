"use client";

import { useMemo } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  type SalaryInput,
  type TaxBreakdown,
  type Recommendation,
  calculateNewRegime,
  calculateOldRegime,
  getOldRegimeAdvice,
  getNewRegimeAdvice,
  formatINR,
} from "@/lib/tax-calculator";
import { useTaxStore } from "@/lib/store";
import ThemeToggle from "@/components/theme-toggle";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

// ---------------------------------------------------------------------------
// Reusable sub-components
// ---------------------------------------------------------------------------

function CurrencyInput({
  label,
  value,
  onChange,
  placeholder,
  helpText,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  placeholder?: string;
  helpText?: string;
}) {
  return (
    <div className="space-y-1.5">
      <Label className="text-sm font-medium">{label}</Label>
      <div className="relative">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
          ₹
        </span>
        <Input
          type="number"
          min={0}
          value={value || ""}
          onChange={(e) => onChange(Number(e.target.value) || 0)}
          placeholder={placeholder || "0"}
          className="pl-7 font-mono"
        />
      </div>
      {helpText && (
        <p className="text-xs text-muted-foreground">{helpText}</p>
      )}
    </div>
  );
}

function AnnualMonthlyInput({
  label,
  fieldKey,
  annualValue,
  onAnnualChange,
  helpText,
}: {
  label: string;
  fieldKey: string;
  annualValue: number;
  onAnnualChange: (v: number) => void;
  helpText?: string;
}) {
  const mode = useTaxStore(
    (s) => s.ui.salaryInputModes[fieldKey] ?? "annual"
  );
  const setMode = useTaxStore((s) => s.setSalaryInputMode);

  const displayValue =
    mode === "annual" ? annualValue : annualValue ? Math.round(annualValue / 12) : 0;

  const handleChange = (raw: number) => {
    onAnnualChange(mode === "monthly" ? raw * 12 : raw);
  };

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <Label className="text-sm font-medium">{label}</Label>
        <div className="flex items-center rounded-md border bg-muted p-0.5 text-xs">
          <button
            type="button"
            onClick={() => setMode(fieldKey, "annual")}
            className={`rounded px-2 py-0.5 transition-colors ${
              mode === "annual"
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Yearly
          </button>
          <button
            type="button"
            onClick={() => setMode(fieldKey, "monthly")}
            className={`rounded px-2 py-0.5 transition-colors ${
              mode === "monthly"
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Monthly
          </button>
        </div>
      </div>
      <div className="relative">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
          ₹
        </span>
        <Input
          type="number"
          min={0}
          value={displayValue || ""}
          onChange={(e) => handleChange(Number(e.target.value) || 0)}
          placeholder="0"
          className="pl-7 font-mono"
        />
      </div>
      {(annualValue > 0 || helpText) && (
        <p className="text-xs text-muted-foreground">
          {annualValue > 0
            ? mode === "monthly"
              ? `Annual: ₹${formatINR(annualValue)}`
              : `Monthly: ₹${formatINR(Math.round(annualValue / 12))}`
            : helpText}
        </p>
      )}
    </div>
  );
}

function PercentAbsoluteInput({
  label,
  mode,
  value,
  onModeChange,
  onValueChange,
  helpText,
}: {
  label: string;
  mode: "percentage" | "absolute";
  value: number;
  onModeChange: (m: "percentage" | "absolute") => void;
  onValueChange: (v: number) => void;
  helpText?: string;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <Label className="text-sm font-medium">{label}</Label>
        <div className="flex items-center rounded-md border bg-muted p-0.5 text-xs">
          <button
            type="button"
            onClick={() => onModeChange("percentage")}
            className={`rounded px-2.5 py-1 transition-colors ${
              mode === "percentage"
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            %
          </button>
          <button
            type="button"
            onClick={() => onModeChange("absolute")}
            className={`rounded px-2.5 py-1 transition-colors ${
              mode === "absolute"
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            ₹
          </button>
        </div>
      </div>
      <div className="relative">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
          {mode === "percentage" ? "%" : "₹"}
        </span>
        <Input
          type="number"
          min={0}
          max={mode === "percentage" ? 100 : undefined}
          step={mode === "percentage" ? 1 : 1000}
          value={value || ""}
          onChange={(e) => onValueChange(Number(e.target.value) || 0)}
          placeholder={mode === "percentage" ? "12" : "0"}
          className="pl-7 font-mono"
        />
      </div>
      {helpText && (
        <p className="text-xs text-muted-foreground">{helpText}</p>
      )}
    </div>
  );
}

function ToggleButton({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="space-y-1.5">
      <Label className="text-sm font-medium">{label}</Label>
      <div className="flex rounded-md border bg-muted p-0.5">
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={`flex-1 rounded px-3 py-2 text-sm transition-colors ${
              value === opt.value
                ? "bg-background text-foreground shadow-sm font-medium"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Breakdown display
// ---------------------------------------------------------------------------

function BreakdownRow({
  label,
  amount,
  isSubtract,
  isBold,
  isHighlight,
}: {
  label: string;
  amount: number;
  isSubtract?: boolean;
  isBold?: boolean;
  isHighlight?: boolean;
}) {
  return (
    <div
      className={`flex items-center justify-between py-1.5 ${
        isBold ? "font-semibold" : ""
      } ${isHighlight ? "text-primary" : ""}`}
    >
      <span className="text-sm">{label}</span>
      <span className={`font-mono text-sm ${isSubtract ? "text-red-600" : ""}`}>
        {isSubtract && amount > 0 ? "- " : ""}₹{formatINR(amount)}
      </span>
    </div>
  );
}

function RegimeBreakdown({
  title,
  regime,
  result,
  accentColor,
}: {
  title: string;
  regime: "new" | "old";
  result: TaxBreakdown;
  accentColor: string;
}) {
  return (
    <Card className="flex-1">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <div className={`h-3 w-3 rounded-full ${accentColor}`} />
          <CardTitle className="text-lg">{title}</CardTitle>
        </div>
        <CardDescription>
          {regime === "new" ? "FY 2025-26 (Default)" : "FY 2025-26 (Opt-in)"}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-1">
        <BreakdownRow label="Gross Salary" amount={result.grossSalary} isBold />
        <Separator className="my-2" />

        {/* Exemptions */}
        {regime === "old" && result.hraExemption > 0 && (
          <BreakdownRow
            label="HRA Exemption"
            amount={result.hraExemption}
            isSubtract
          />
        )}
        <BreakdownRow
          label="Standard Deduction"
          amount={result.standardDeduction}
          isSubtract
        />
        {regime === "old" && result.professionalTax > 0 && (
          <BreakdownRow
            label="Professional Tax"
            amount={result.professionalTax}
            isSubtract
          />
        )}

        <Separator className="my-2" />
        <BreakdownRow
          label="Income from Salary"
          amount={result.incomeFromSalary}
          isBold
        />

        {/* Deductions */}
        {result.totalDeductions > 0 && (
          <>
            <Separator className="my-2" />
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider pt-1">
              Deductions
            </p>
            {regime === "old" && result.total80C > 0 && (
              <BreakdownRow
                label={`80C (PF ₹${formatINR(result.pf80C)} + Others ₹${formatINR(result.additional80C)})`}
                amount={result.total80C}
                isSubtract
              />
            )}
            {result.section80CCD1B > 0 && (
              <BreakdownRow
                label="80CCD(1B) - NPS"
                amount={result.section80CCD1B}
                isSubtract
              />
            )}
            {result.section80CCD2 > 0 && (
              <BreakdownRow
                label="80CCD(2) - Employer NPS"
                amount={result.section80CCD2}
                isSubtract
              />
            )}
            {result.total80D > 0 && (
              <BreakdownRow
                label={`80D - Health Insurance`}
                amount={result.total80D}
                isSubtract
              />
            )}
            {result.section24b > 0 && (
              <BreakdownRow
                label="24(b) - Home Loan Interest"
                amount={result.section24b}
                isSubtract
              />
            )}
            {result.section80E > 0 && (
              <BreakdownRow
                label="80E - Education Loan"
                amount={result.section80E}
                isSubtract
              />
            )}
            {result.section80TTA > 0 && (
              <BreakdownRow
                label="80TTA - Savings Interest"
                amount={result.section80TTA}
                isSubtract
              />
            )}
            <BreakdownRow
              label="Total Deductions"
              amount={result.totalDeductions}
              isBold
              isSubtract
            />
          </>
        )}

        <Separator className="my-2" />
        <BreakdownRow
          label="Taxable Income"
          amount={result.taxableIncome}
          isBold
          isHighlight
        />

        {/* Tax */}
        <Separator className="my-2" />
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider pt-1">
          Tax Computation
        </p>
        <BreakdownRow label="Tax (on slabs)" amount={result.taxBeforeRebate} />
        {result.rebate87A > 0 && (
          <BreakdownRow
            label="Rebate u/s 87A"
            amount={result.rebate87A}
            isSubtract
          />
        )}
        {result.surcharge > 0 && (
          <BreakdownRow label="Surcharge" amount={result.surcharge} />
        )}
        <BreakdownRow label="Cess (4%)" amount={result.cess} />

        <Separator className="my-2" />
        <div className="flex items-center justify-between rounded-md bg-muted px-3 py-2.5">
          <span className="text-base font-bold">Total Tax</span>
          <span className="font-mono text-base font-bold">
            ₹{formatINR(result.totalTax)}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-3">
          <div className="rounded-md border px-3 py-2 text-center">
            <p className="text-xs text-muted-foreground">Monthly Tax</p>
            <p className="font-mono text-sm font-semibold">
              ₹{formatINR(result.monthlyTax)}
            </p>
          </div>
          <div className="rounded-md border px-3 py-2 text-center">
            <p className="text-xs text-muted-foreground">Effective Rate</p>
            <p className="font-mono text-sm font-semibold">
              {result.effectiveRate.toFixed(1)}%
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// ---------------------------------------------------------------------------
// Recommendation row
// ---------------------------------------------------------------------------

function RecommendationRow({ rec }: { rec: Recommendation }) {
  return (
    <div className="flex items-start gap-3 rounded-md border px-3 py-2.5">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm font-medium">{rec.label}</span>
          <span className="rounded bg-muted px-1.5 py-0.5 text-[11px] text-muted-foreground font-mono">
            {rec.section}
          </span>
        </div>
        <p className="text-sm text-muted-foreground mt-0.5">{rec.action}</p>
      </div>
      <div className="text-right shrink-0">
        <p className="font-mono text-sm font-semibold text-emerald-600 dark:text-emerald-400">
          -₹{formatINR(rec.taxSaved)}
        </p>
        <p className="text-[11px] text-muted-foreground">tax saved</p>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main Component
// ---------------------------------------------------------------------------

export default function TaxCalculator() {
  const input = useTaxStore((s) => s.input);
  const update = useTaxStore((s) => s.updateInput);
  const resetInput = useTaxStore((s) => s.resetInput);

  const newResult = useMemo(() => calculateNewRegime(input), [input]);
  const oldResult = useMemo(() => calculateOldRegime(input), [input]);

  const savings = newResult.totalTax - oldResult.totalTax;
  const betterRegime = savings > 0 ? "old" : savings < 0 ? "new" : "same";

  const oldAdvice = useMemo(
    () => getOldRegimeAdvice(input, newResult.totalTax, oldResult.totalTax),
    [input, newResult.totalTax, oldResult.totalTax]
  );
  const newAdvice = useMemo(
    () => getNewRegimeAdvice(input, newResult.totalTax, oldResult.totalTax),
    [input, newResult.totalTax, oldResult.totalTax]
  );

  const hasInput = input.basicAnnual > 0;

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 p-4 sm:p-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            India Tax Calculator
          </h1>
          <p className="text-muted-foreground">
            FY 2025-26 &middot; Compare Old vs New Regime &middot; Find which
            saves you more
          </p>
        </div>
        <TooltipProvider delayDuration={300}>
          <div className="flex items-center gap-2">
            {/* Reset */}
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  onClick={() => {
                    if (window.confirm("Reset all fields to defaults?")) {
                      resetInput();
                    }
                  }}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-input bg-background text-muted-foreground shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground print:hidden"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                    <path d="M3 3v5h5" />
                  </svg>
                </button>
              </TooltipTrigger>
              <TooltipContent>Reset all fields</TooltipContent>
            </Tooltip>



            {/* Export PDF */}
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  onClick={async () => {
                    const { exportTaxPDF } = await import("@/lib/export-pdf");
                    exportTaxPDF(input, oldResult, newResult);
                  }}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-input bg-background text-muted-foreground shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground print:hidden"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                </button>
              </TooltipTrigger>
              <TooltipContent>Export PDF</TooltipContent>
            </Tooltip>

            {/* Theme Toggle */}
            <Tooltip>
              <TooltipTrigger asChild>
                <div>
                  <ThemeToggle />
                </div>
              </TooltipTrigger>
              <TooltipContent>Toggle theme</TooltipContent>
            </Tooltip>
          </div>
        </TooltipProvider>
      </div>

      {/* Salary Inputs */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="text-base">Salary Details</CardTitle>
          <CardDescription>
            Enter salary components — toggle Yearly/Monthly per field
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <AnnualMonthlyInput
              label="Basic Salary"
              fieldKey="basicAnnual"
              annualValue={input.basicAnnual}
              onAnnualChange={(v) => update({ basicAnnual: v })}
              helpText="Base for PF, HRA, Gratuity calculations"
            />
            <AnnualMonthlyInput
              label="HRA"
              fieldKey="hraAnnual"
              annualValue={input.hraAnnual}
              onAnnualChange={(v) => update({ hraAnnual: v })}
              helpText="House Rent Allowance received"
            />
            <AnnualMonthlyInput
              label="Special Allowance"
              fieldKey="specialAllowanceAnnual"
              annualValue={input.specialAllowanceAnnual}
              onAnnualChange={(v) => update({ specialAllowanceAnnual: v })}
            />
            <AnnualMonthlyInput
              label="Other Allowances"
              fieldKey="otherAllowancesAnnual"
              annualValue={input.otherAllowancesAnnual}
              onAnnualChange={(v) => update({ otherAllowancesAnnual: v })}
              helpText="Meal, conveyance, etc."
            />
            <AnnualMonthlyInput
              label="Bonus / Variable Pay"
              fieldKey="bonusAnnual"
              annualValue={input.bonusAnnual}
              onAnnualChange={(v) => update({ bonusAnnual: v })}
            />
          </div>
        </CardContent>
      </Card>

      {/* Contributions */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="text-base">Contributions</CardTitle>
          <CardDescription>
            PF and NPS — toggle between % of basic or absolute amount
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <PercentAbsoluteInput
              label="Employee PF"
              mode={input.pfMode}
              value={input.pfValue}
              onModeChange={(m) => update({ pfMode: m })}
              onValueChange={(v) => update({ pfValue: v })}
              helpText={
                input.pfMode === "percentage"
                  ? `12% of Basic = ₹${formatINR(Math.round(input.basicAnnual * input.pfValue / 100))}/yr`
                  : "Annual PF contribution"
              }
            />
            <PercentAbsoluteInput
              label="Employer NPS"
              mode={input.npsEmployerMode}
              value={input.npsEmployerValue}
              onModeChange={(m) => update({ npsEmployerMode: m })}
              onValueChange={(v) => update({ npsEmployerValue: v })}
              helpText={
                input.npsEmployerMode === "percentage"
                  ? `10% for private, 14% for govt = ₹${formatINR(Math.round(input.basicAnnual * input.npsEmployerValue / 100))}/yr`
                  : "Annual employer NPS contribution"
              }
            />
          </div>
        </CardContent>
      </Card>

      {/* Personal Details */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="text-base">Personal Details</CardTitle>
          <CardDescription>
            City type affects HRA; rent is needed for old regime HRA exemption
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <ToggleButton
              label="City Type"
              options={[
                { value: "true", label: "Metro" },
                { value: "false", label: "Non-Metro" },
              ]}
              value={String(input.isMetro)}
              onChange={(v) => update({ isMetro: v === "true" })}
            />
            <CurrencyInput
              label="Monthly Rent Paid"
              value={input.monthlyRent}
              onChange={(v) => update({ monthlyRent: v })}
              placeholder="30000"
              helpText={
                input.monthlyRent > 0
                  ? `Annual: ₹${formatINR(input.monthlyRent * 12)}`
                  : "For HRA exemption (old regime)"
              }
            />
            <ToggleButton
              label="Age Category"
              options={[
                { value: "below60", label: "Below 60" },
                { value: "60to80", label: "60-80" },
                { value: "above80", label: "80+" },
              ]}
              value={input.ageCategory}
              onChange={(v) =>
                update({
                  ageCategory: v as SalaryInput["ageCategory"],
                  isSelfSenior: v !== "below60",
                })
              }
            />
          </div>
        </CardContent>
      </Card>

      {/* Old Regime Deductions */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="text-base">
            Old Regime Deductions
          </CardTitle>
          <CardDescription>
            Pre-filled with common defaults. Adjust based on your actual
            investments. These only apply to old regime calculation.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <CurrencyInput
              label="80C - Investments (beyond PF)"
              value={input.additionalSection80C}
              onChange={(v) => update({ additionalSection80C: v })}
              placeholder="50000"
              helpText={`PF: ₹${formatINR(
                input.pfMode === "percentage"
                  ? Math.round((input.pfValue / 100) * input.basicAnnual)
                  : input.pfValue
              )} + This = Total 80C (max ₹1,50,000)`}
            />
            <CurrencyInput
              label="80CCD(1B) - NPS (Employee)"
              value={input.section80CCD1B}
              onChange={(v) => update({ section80CCD1B: v })}
              placeholder="50000"
              helpText="Additional NPS deduction (max ₹50,000)"
            />
            <CurrencyInput
              label="80D - Health Insurance (Self)"
              value={input.section80DSelf}
              onChange={(v) => update({ section80DSelf: v })}
              helpText={`Max ₹${input.isSelfSenior ? "50,000" : "25,000"} (self + family)`}
            />
            <div className="space-y-3">
              <CurrencyInput
                label="80D - Health Insurance (Parents)"
                value={input.section80DParents}
                onChange={(v) => update({ section80DParents: v })}
                helpText={`Max ₹${input.isParentSenior ? "50,000" : "25,000"}`}
              />
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={input.isParentSenior}
                  onChange={(e) =>
                    update({
                      isParentSenior: e.target.checked,
                      section80DParents: e.target.checked ? 50000 : 25000,
                    })
                  }
                  className="rounded"
                />
                Parent is senior citizen (60+)
              </label>
            </div>
            <CurrencyInput
              label="24(b) - Home Loan Interest"
              value={input.section24b}
              onChange={(v) => update({ section24b: v })}
              placeholder="0"
              helpText="Max ₹2,00,000 for self-occupied"
            />
            <CurrencyInput
              label="80E - Education Loan Interest"
              value={input.section80E}
              onChange={(v) => update({ section80E: v })}
              placeholder="0"
              helpText="No upper limit"
            />
            <CurrencyInput
              label="80TTA - Savings Interest"
              value={input.section80TTA}
              onChange={(v) => update({ section80TTA: v })}
              helpText="Max ₹10,000"
            />
            <CurrencyInput
              label="Professional Tax"
              value={input.professionalTax}
              onChange={(v) => update({ professionalTax: v })}
              helpText="Max ₹2,500/year (varies by state)"
            />
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      {hasInput && (
        <>
          {/* Savings Banner */}
          <div
            className={`rounded-lg border-2 px-4 py-4 text-center sm:px-6 ${
              betterRegime === "old"
                ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40"
                : betterRegime === "new"
                  ? "border-blue-500 bg-blue-50 dark:bg-blue-950/40"
                  : "border-border bg-muted"
            }`}
          >
            {betterRegime === "same" ? (
              <p className="text-lg font-semibold">
                Both regimes result in the same tax
              </p>
            ) : (
              <>
                <p className="text-lg font-semibold">
                  {betterRegime === "old" ? "Old Regime" : "New Regime"} saves
                  you{" "}
                  <span className="font-mono text-xl">
                    ₹{formatINR(Math.abs(savings))}
                  </span>{" "}
                  per year
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  That&apos;s ₹{formatINR(Math.round(Math.abs(savings) / 12))}/month
                  more in your pocket with{" "}
                  {betterRegime === "old" ? "Old" : "New"} Regime
                </p>
              </>
            )}
          </div>

          {/* Advisory Cards */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {/* How to beat New Regime (Old Regime tips) */}
            {oldAdvice.recommendations.length > 0 && (
              <Card
                className={`border-l-4 ${
                  betterRegime === "new"
                    ? "border-l-amber-500"
                    : "border-l-emerald-500"
                }`}
              >
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <span className="text-lg">
                      {betterRegime === "new" ? "💡" : "✅"}
                    </span>
                    {betterRegime === "new"
                      ? "How to beat New Regime"
                      : "Why Old Regime is winning"}
                  </CardTitle>
                  <CardDescription>
                    {betterRegime === "new"
                      ? oldAdvice.canBeat
                        ? `Old Regime can save you ₹${formatINR(oldAdvice.totalPotentialSavings)} more with these steps`
                        : `These deductions reduce the gap of ₹${formatINR(oldAdvice.currentGap)} but may not fully close it`
                      : `Your deductions are saving you ₹${formatINR(Math.abs(savings))}/yr — here's how to save even more`}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {oldAdvice.recommendations.map((rec, i) => (
                    <RecommendationRow key={i} rec={rec} />
                  ))}
                  {oldAdvice.totalPotentialSavings > 0 && (
                    <div className="mt-3 rounded-md bg-muted px-3 py-2 text-sm">
                      <span className="font-medium">
                        Total potential savings:
                      </span>{" "}
                      <span className="font-mono font-semibold">
                        ₹{formatINR(oldAdvice.totalPotentialSavings)}
                      </span>
                      /yr by maxing all old regime deductions
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* New Regime tips */}
            {newAdvice.recommendations.length > 0 && (
              <Card
                className={`border-l-4 ${
                  betterRegime === "old"
                    ? "border-l-amber-500"
                    : "border-l-blue-500"
                }`}
              >
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <span className="text-lg">
                      {betterRegime === "old" ? "💡" : "✅"}
                    </span>
                    {betterRegime === "old"
                      ? "How to optimize New Regime"
                      : "New Regime optimizations"}
                  </CardTitle>
                  <CardDescription>
                    New regime has limited levers — employer NPS is the main one
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {newAdvice.recommendations.map((rec, i) => (
                    <RecommendationRow key={i} rec={rec} />
                  ))}
                  {newAdvice.totalPotentialSavings > 0 && (
                    <div className="mt-3 rounded-md bg-muted px-3 py-2 text-sm">
                      <span className="font-medium">
                        Total potential savings:
                      </span>{" "}
                      <span className="font-mono font-semibold">
                        ₹{formatINR(newAdvice.totalPotentialSavings)}
                      </span>
                      /yr with employer NPS
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* If new regime has no tips, show a note */}
            {newAdvice.recommendations.length === 0 && oldAdvice.recommendations.length > 0 && (
              <Card className="border-l-4 border-l-blue-500">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <span className="text-lg">✅</span>
                    New Regime — Fully Optimized
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    New regime has no further deductions available beyond the ₹75,000
                    standard deduction
                    {newResult.section80CCD2 > 0
                      ? ` and ₹${formatINR(newResult.section80CCD2)} employer NPS`
                      : ""}
                    . What you see is the best it gets.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Side-by-side comparison */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <RegimeBreakdown
              title="New Regime"
              regime="new"
              result={newResult}
              accentColor={
                betterRegime === "new" ? "bg-blue-500" : "bg-muted-foreground"
              }
            />
            <RegimeBreakdown
              title="Old Regime"
              regime="old"
              result={oldResult}
              accentColor={
                betterRegime === "old"
                  ? "bg-emerald-500"
                  : "bg-muted-foreground"
              }
            />
          </div>

          {/* Quick comparison table */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Quick Comparison</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b text-muted-foreground">
                      <th className="pb-2 text-left font-medium">Metric</th>
                      <th className="pb-2 text-right font-medium">
                        New Regime
                      </th>
                      <th className="pb-2 text-right font-medium">
                        Old Regime
                      </th>
                      <th className="pb-2 text-right font-medium">
                        Difference
                      </th>
                    </tr>
                  </thead>
                  <tbody className="font-mono">
                    <tr className="border-b">
                      <td className="py-2 font-sans">Taxable Income</td>
                      <td className="py-2 text-right">
                        ₹{formatINR(newResult.taxableIncome)}
                      </td>
                      <td className="py-2 text-right">
                        ₹{formatINR(oldResult.taxableIncome)}
                      </td>
                      <td className="py-2 text-right">
                        ₹
                        {formatINR(
                          newResult.taxableIncome - oldResult.taxableIncome
                        )}
                      </td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2 font-sans">Total Deductions</td>
                      <td className="py-2 text-right">
                        ₹{formatINR(newResult.totalDeductions)}
                      </td>
                      <td className="py-2 text-right">
                        ₹{formatINR(oldResult.totalDeductions)}
                      </td>
                      <td className="py-2 text-right">
                        ₹
                        {formatINR(
                          newResult.totalDeductions - oldResult.totalDeductions
                        )}
                      </td>
                    </tr>
                    <tr className="border-b font-semibold">
                      <td className="py-2 font-sans">Total Tax</td>
                      <td className="py-2 text-right">
                        ₹{formatINR(newResult.totalTax)}
                      </td>
                      <td className="py-2 text-right">
                        ₹{formatINR(oldResult.totalTax)}
                      </td>
                      <td
                        className={`py-2 text-right ${
                          savings > 0
                            ? "text-emerald-600"
                            : savings < 0
                              ? "text-blue-600"
                              : ""
                        }`}
                      >
                        ₹{formatINR(Math.abs(savings))}
                        {savings !== 0 && (
                          <span className="font-sans text-xs ml-1">
                            ({betterRegime === "old" ? "Old" : "New"} wins)
                          </span>
                        )}
                      </td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2 font-sans">Monthly Tax</td>
                      <td className="py-2 text-right">
                        ₹{formatINR(newResult.monthlyTax)}
                      </td>
                      <td className="py-2 text-right">
                        ₹{formatINR(oldResult.monthlyTax)}
                      </td>
                      <td className="py-2 text-right">
                        ₹
                        {formatINR(
                          Math.abs(newResult.monthlyTax - oldResult.monthlyTax)
                        )}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 font-sans">Effective Tax Rate</td>
                      <td className="py-2 text-right">
                        {newResult.effectiveRate.toFixed(1)}%
                      </td>
                      <td className="py-2 text-right">
                        {oldResult.effectiveRate.toFixed(1)}%
                      </td>
                      <td className="py-2 text-right">
                        {Math.abs(
                          newResult.effectiveRate - oldResult.effectiveRate
                        ).toFixed(1)}
                        %
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </>
      )}

      {/* Footer */}
      <p className="text-center text-xs text-muted-foreground pb-4">
        Based on Union Budget 2025 proposals. For reference only — verify with
        a qualified CA before filing. Calculations apply to Resident Individuals
        only.
      </p>
    </div>
  );
}
