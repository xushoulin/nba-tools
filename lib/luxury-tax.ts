import { LEAGUE } from "./salary-data";

/**
 * Simplified luxury-tax model used by the calculator and the team tracker.
 * The real CBA adds more brackets and adjustments; this keeps the published
 * 2026-27 line and the headline first-timer/repeater rates.
 */
export type TaxBracket = { upTo: number; rate: number; repeat: number };

export const TAX_BRACKETS: TaxBracket[] = [
  { upTo: 5, rate: 1.5, repeat: 2.0 },
  { upTo: 10, rate: 1.75, repeat: 2.25 },
  { upTo: 15, rate: 2.5, repeat: 3.0 },
  { upTo: 20, rate: 3.25, repeat: 3.75 },
  { upTo: Infinity, rate: 3.75, repeat: 4.25 },
];

/** `over` is the amount above the tax line in $M. Returns the bill in $M. */
export function computeLuxuryTax(over: number, repeat = false): number {
  let tax = 0;
  let lower = 0;
  for (const bracket of TAX_BRACKETS) {
    if (over <= lower) break;
    const upper = Math.min(over, bracket.upTo);
    const width = upper - lower;
    tax += width * (repeat ? bracket.repeat : bracket.rate);
    lower = bracket.upTo;
  }
  return tax;
}

/** Convenience wrapper for a payroll figure; returns 0 below the tax line. */
export function luxuryTaxForPayroll(payroll: number, repeat = false): number {
  return computeLuxuryTax(Math.max(0, payroll - LEAGUE.luxuryTax), repeat);
}
