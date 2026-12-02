import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import {
  calculateMortgage,
  toNumber,
  type MortgageResult,
} from './calculate';

/** Raw string values as read from the form with FormData. */
export interface MortgageFormValues {
  principal: string;
  annualRate: string;
  years: string;
}

interface MortgageState {
  result: MortgageResult | null;
  error: string | null;
}

const initialState: MortgageState = {
  result: null,
  error: null,
};

const mortgageSlice = createSlice({
  name: 'mortgage',
  initialState,
  reducers: {
    submitted(state, action: PayloadAction<MortgageFormValues>) {
      const outcome = calculateMortgage({
        principal: toNumber(action.payload.principal),
        annualRate: toNumber(action.payload.annualRate),
        years: toNumber(action.payload.years),
      });

      if (outcome.ok) {
        state.result = outcome.result;
        state.error = null;
      } else {
        state.result = null;
        state.error = outcome.error;
      }
    },
    cleared(state) {
      state.result = null;
      state.error = null;
    },
  },
});

export const { submitted, cleared } = mortgageSlice.actions;
export default mortgageSlice.reducer;
