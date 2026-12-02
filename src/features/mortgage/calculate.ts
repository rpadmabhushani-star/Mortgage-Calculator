export interface MortgageInput {
  principal: number;
  annualRate: number; // percent, e.g. 6.5
  years: number;
}

export interface MortgageResult {
  payment: number;
  totalPaid: number;
  totalInterest: number;
}

export type CalcOutcome =
  | { ok: true; result: MortgageResult }
  | { ok: false; error: string };

const isPositiveFinite = (value: number): boolean =>
  Number.isFinite(value) && value > 0;

/** Convert a raw form value to a number; anything blank or non-text becomes NaN. */
export function toNumber(raw: string): number {
  return raw.trim() === '' ? NaN : Number(raw);
}

export function calculateMortgage(input: MortgageInput): CalcOutcome {
  const { principal, annualRate, years } = input;

  if (!isPositiveFinite(principal)) {
    return { ok: false, error: 'Loan amount must be a positive number.' };
  }
  if (!isPositiveFinite(annualRate)) {
    return { ok: false, error: 'Interest rate must be a positive number.' };
  }
  if (!isPositiveFinite(years)) {
    return { ok: false, error: 'Loan term must be a positive number of years.' };
  }

  const r = annualRate / 100 / 12; // monthly rate
  const n = years * 12; // number of payments

  const payment = (principal * r) / (1 - 1 / (1 + r) ** n);
  const totalPaid = payment * n;
  const totalInterest = totalPaid - principal;

  if (![payment, totalPaid, totalInterest].every(Number.isFinite)) {
    return {
      ok: false,
      error: 'Those values produce a result that is too large to calculate.',
    };
  }

  return { ok: true, result: { payment, totalPaid, totalInterest } };
}

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export const formatCurrency = (value: number): string => currency.format(value);
