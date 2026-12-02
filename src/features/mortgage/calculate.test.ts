// import { describe, expect, it } from 'vitest';
// import { calculateMortgage, formatCurrency, toNumber } from './calculate';

// describe('calculateMortgage', () => {
//   it('computes a standard 30-year loan', () => {
//     const outcome = calculateMortgage({
//       principal: 200000,
//       annualRate: 6,
//       years: 30,
//     });
//     expect(outcome.ok).toBe(true);
//     if (!outcome.ok) return;
//     expect(formatCurrency(outcome.result.payment)).toBe('$1,199.10');
//     expect(formatCurrency(outcome.result.totalPaid)).toBe('$431,676.38');
//     expect(formatCurrency(outcome.result.totalInterest)).toBe('$231,676.38');
//   });

//   it.each([
//     [{ principal: 0, annualRate: 5, years: 30 }],
//     [{ principal: -1, annualRate: 5, years: 30 }],
//     [{ principal: 100000, annualRate: 0, years: 30 }],
//     [{ principal: 100000, annualRate: 5, years: 0 }],
//     [{ principal: NaN, annualRate: 5, years: 30 }],
//     [{ principal: 100000, annualRate: Infinity, years: 30 }],
//   ])('rejects invalid input %j', (input) => {
//     expect(calculateMortgage(input).ok).toBe(false);
//   });

//   it('rejects results that overflow to a non-finite number', () => {
//     const outcome = calculateMortgage({
//       principal: 1e305,
//       annualRate: 1000,
//       years: 1e6,
//     });
//     expect(outcome.ok).toBe(false);
//   });
// });

// describe('toNumber', () => {
//   it('treats blank strings as NaN', () => {
//     expect(toNumber('')).toBeNaN();
//     expect(toNumber('   ')).toBeNaN();
//     expect(toNumber('12.5')).toBe(12.5);
//   });
// });
