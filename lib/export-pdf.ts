import { type TaxBreakdown, type SalaryInput, formatINR } from "./tax-calculator";

// ---------------------------------------------------------------------------
// Export tax comparison as PDF using a print window — zero external deps
// ---------------------------------------------------------------------------

function breakdownRows(label: string, result: TaxBreakdown): string {
  const row = (name: string, val: number, bold = false) =>
    `<tr><td>${name}</td><td class="${bold ? "bold" : ""}">${formatINR(val)}</td></tr>`;

  const sectionHeader = (name: string) =>
    `<tr><td colspan="2" class="section-header">${name}</td></tr>`;

  let html = `<h3>${label}</h3><table>`;
  html += row("Gross Salary", result.grossSalary);
  html += row("(-) HRA Exemption", result.hraExemption);
  html += row("(-) Standard Deduction", result.standardDeduction);
  html += row("(-) Professional Tax", result.professionalTax);
  html += row("Income from Salary", result.incomeFromSalary, true);

  if (result.totalDeductions > 0) {
    html += sectionHeader("Deductions");
    html += row("80C (PF + others)", result.total80C);
    html += row("80CCD(1B) NPS", result.section80CCD1B);
    html += row("80CCD(2) Employer NPS", result.section80CCD2);
    html += row("80D Health Insurance", result.total80D);
    html += row("24(b) Home Loan Interest", result.section24b);
    html += row("80E Education Loan", result.section80E);
    html += row("80TTA Savings Interest", result.section80TTA);
    html += row("Total Deductions", result.totalDeductions, true);
  }

  html += sectionHeader("Tax Computation");
  html += row("Taxable Income", result.taxableIncome, true);
  html += row("Tax (before rebate)", result.taxBeforeRebate);
  html += row("(-) Rebate 87A", result.rebate87A);
  html += row("Tax (after rebate)", result.taxAfterRebate);
  html += row("(+) Surcharge", result.surcharge);
  html += row("(+) Cess (4%)", result.cess);

  html += `</table>`;
  html += `<div class="total">Total Tax: <span>${formatINR(result.totalTax)}</span></div>`;
  html += `<div class="meta">Effective Rate: ${result.effectiveRate.toFixed(2)}% &middot; Monthly Tax: ${formatINR(result.monthlyTax)} &middot; Take-Home: ${formatINR(result.monthlyTakeHome)}/mo</div>`;
  return html;
}

export function exportTaxPDF(
  input: SalaryInput,
  oldResult: TaxBreakdown,
  newResult: TaxBreakdown
) {
  const savings = newResult.totalTax - oldResult.totalTax;
  const betterRegime = savings > 0 ? "Old" : savings < 0 ? "New" : "Same";
  const absSavings = Math.abs(savings);
  const savingsText =
    savings !== 0
      ? `${betterRegime} Regime saves you ${formatINR(absSavings)} (${formatINR(Math.round(absSavings / 12))}/month)`
      : "Both regimes result in the same tax.";

  const dateStr = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const inputRows = [
    ["Basic", formatINR(input.basicAnnual)],
    ["HRA", formatINR(input.hraAnnual)],
    ["Special Allowance", formatINR(input.specialAllowanceAnnual)],
    ["Other Allowances", formatINR(input.otherAllowancesAnnual)],
    ["Bonus", formatINR(input.bonusAnnual)],
    ["Monthly Rent", formatINR(input.monthlyRent)],
    ["Metro City", input.isMetro ? "Yes" : "No"],
  ]
    .map(([l, v]) => `<tr><td>${l}</td><td class="bold">${v}</td></tr>`)
    .join("");

  const html = `<!DOCTYPE html>
<html><head>
<meta charset="utf-8"/>
<title>Tax Comparison FY 2025-26</title>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #1a1a1a; padding: 32px; font-size: 13px; }
  h1 { font-size: 20px; margin-bottom: 2px; }
  .subtitle { color: #666; font-size: 12px; margin-bottom: 4px; }
  .date { color: #999; font-size: 11px; margin-bottom: 16px; }
  hr { border: none; border-top: 1px solid #ddd; margin: 16px 0; }
  h2 { font-size: 14px; margin-bottom: 8px; }
  h3 { font-size: 13px; margin-bottom: 6px; color: #333; border-bottom: 1px solid #eee; padding-bottom: 4px; }
  table { width: 100%; border-collapse: collapse; margin-bottom: 12px; }
  td { padding: 3px 0; font-size: 12px; }
  td:last-child { text-align: right; font-variant-numeric: tabular-nums; }
  .bold { font-weight: 600; }
  .section-header { font-weight: 600; color: #555; padding-top: 8px; font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px; }
  .columns { display: flex; gap: 24px; }
  .column { flex: 1; }
  .total { font-size: 14px; font-weight: 700; border-top: 2px solid #333; padding-top: 6px; margin-top: 4px; }
  .total span { float: right; color: #16a34a; }
  .meta { font-size: 11px; color: #888; margin-top: 4px; margin-bottom: 8px; }
  .savings { background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 6px; padding: 12px 16px; font-weight: 600; font-size: 14px; color: #166534; margin: 16px 0; }
  .footer { color: #aaa; font-size: 10px; margin-top: 24px; }
  @media print {
    body { padding: 16px; }
    .no-print { display: none; }
  }
</style>
</head><body>
  <h1>India Tax Calculator &mdash; FY 2025-26</h1>
  <div class="subtitle">Old Regime vs New Regime Comparison</div>
  <div class="date">Generated: ${dateStr}</div>
  <hr/>

  <h2>Salary Details</h2>
  <table style="max-width:360px">${inputRows}</table>
  <hr/>

  <div class="columns">
    <div class="column">${breakdownRows("Old Regime", oldResult)}</div>
    <div class="column">${breakdownRows("New Regime", newResult)}</div>
  </div>

  <div class="savings">${savingsText}</div>
  <div class="footer">This is an estimate for informational purposes. Consult a CA for exact filing.</div>

  <div class="no-print" style="margin-top:24px; text-align:center;">
    <button onclick="window.print()" style="padding:10px 32px; font-size:14px; cursor:pointer; border:1px solid #ccc; border-radius:6px; background:#fff;">
      Save as PDF / Print
    </button>
  </div>
</body></html>`;

  const w = window.open("", "_blank");
  if (w) {
    w.document.write(html);
    w.document.close();
  }
}
