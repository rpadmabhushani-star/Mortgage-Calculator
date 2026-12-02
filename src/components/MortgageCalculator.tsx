import type { FormEvent } from 'react';
import { formatCurrency } from '../features/mortgage/calculate';
import { cleared, submitted } from '../features/mortgage/mortgageSlice';
import { useAppDispatch, useAppSelector } from '../store';

export default function MortgageCalculator() {
  const dispatch = useAppDispatch();
  const { result, error } = useAppSelector((state) => state.mortgage);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    dispatch(
      submitted({
        principal: String(data.get('principal') ?? ''),
        annualRate: String(data.get('annualRate') ?? ''),
        years: String(data.get('years') ?? ''),
      }),
    );
  };

  const interestShare = result
    ? Math.min(100, Math.max(0, (result.totalInterest / result.totalPaid) * 100))
    : 0;

  return (
    <main className="calculator">
      <header className="calculator__header">
        <p className="calculator__eyebrow">Home loan</p>
        <h1>Mortgage Calculator</h1>
        <p className="calculator__lede">
          Estimate your monthly payment, what you&apos;ll repay in total, and how much of
          that is interest.
        </p>
      </header>

      <div className="calculator__body">
        <form className="form" onSubmit={handleSubmit} onReset={() => dispatch(cleared())} noValidate>
          <label className="field">
            <span className="field__label">Loan amount</span>
            <span className="field__control">
              <span className="field__affix" aria-hidden="true">Rs</span>
              <input
                name="principal"
                type="number"
                inputMode="decimal"
                min="0"
                step="any"
                defaultValue="300000"
                required
              />
            </span>
          </label>

          <label className="field">
            <span className="field__label">Annual interest rate</span>
            <span className="field__control">
              <input
                name="annualRate"
                type="number"
                inputMode="decimal"
                min="0"
                step="any"
                defaultValue="6.5"
                required
              />
              <span className="field__affix field__affix--end" aria-hidden="true">%</span>
            </span>
          </label>

          <label className="field">
            <span className="field__label">Loan term</span>
            <span className="field__control">
              <input
                name="years"
                type="number"
                inputMode="decimal"
                min="0"
                step="any"
                defaultValue="30"
                required
              />
              <span className="field__affix field__affix--end" aria-hidden="true">years</span>
            </span>
          </label>

          <div className="form__actions">
            <button type="submit" className="button button--primary">
              Calculate
            </button>
            <button type="reset" className="button button--ghost">
              Reset
            </button>
          </div>
        </form>

        <section className="results" aria-live="polite" aria-label="Results">
          {error && (
            <p className="results__error" role="alert">
              {error}
            </p>
          )}

          {!error && !result && (
            <p className="results__placeholder">
              Enter your loan details and press <strong>Calculate</strong>.
            </p>
          )}

          {result && (
            <>
              <div className="results__hero">
                <span className="results__label">Monthly payment</span>
                <span className="results__payment">{formatCurrency(result.payment)}</span>
              </div>

              <div
                className="split"
                role="img"
                aria-label={`${interestShare.toFixed(0)}% of total paid is interest`}
              >
                <div className="split__interest" style={{ width: `${interestShare}%` }} />
              </div>
              <div className="split__legend">
                <span><i className="dot dot--principal" /> Principal</span>
                <span><i className="dot dot--interest" /> Interest ({interestShare.toFixed(0)}%)</span>
              </div>

              <dl className="results__list">
                <div>
                  <dt>Total paid</dt>
                  <dd>{formatCurrency(result.totalPaid)}</dd>
                </div>
                <div>
                  <dt>Total interest</dt>
                  <dd>{formatCurrency(result.totalInterest)}</dd>
                </div>
              </dl>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
