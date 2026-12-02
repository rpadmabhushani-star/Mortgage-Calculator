# Mortgage Calculator

React + Redux Toolkit + TypeScript + SCSS (Vite).

```bash
npm install
npm run dev      # start dev server
npm test         # unit tests for the calculation
npm run build    # type-check + production build
```

## How it works

- `MortgageCalculator.tsx` reads the form with `FormData` on submit and dispatches the raw values.
- `mortgageSlice.ts` runs `calculateMortgage` in a reducer and stores either a result or an error.
- `calculate.ts` validates finite, positive values, then computes:
  - `r = annualRate / 100 / 12`, `n = years * 12`
  - `payment = P * r / (1 - 1 / (1 + r) ** n)`
  - `totalPaid = payment * n`, `totalInterest = totalPaid - P`
  - non-finite results are rejected; amounts are formatted as USD to two decimals.
