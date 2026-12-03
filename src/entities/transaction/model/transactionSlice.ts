import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { transactionStorage } from '@/shared/lib';

import { CATEGORIES, type CategoryKey } from './categories';
import type { PeriodKey, Transaction, TransactionFilters, TransactionType } from './types';

export type TransactionSliceState = {
  filters: TransactionFilters;
  items: Transaction[];
  ui: {
    isCreateDrawerOpen: boolean;
  };
  initialBalance: number | null;
};

const transactions = transactionStorage.get();

const initialState: TransactionSliceState = {
  filters: {
    type: null,
    category: null,
    period: null,
  },
  items: transactions,
  ui: {
    isCreateDrawerOpen: false,
  },
  initialBalance: null,
};

export const transactionsSlice = createSlice({
  name: 'transactions',
  initialState: initialState,
  reducers: {
    setCategory: (state, action: PayloadAction<CategoryKey | null>) => {
      state.filters.category = action.payload;
    },
    setType: (state, action: PayloadAction<TransactionType | null>) => {
      const type = action.payload;
      state.filters.type = type;
      const category = state.filters.category;
      if (type === null) {
        state.filters.category = null;
        return;
      }
      if (category === null) {
        return;
      }
      const allowed: TransactionType[] = CATEGORIES[category].types;
      if (!allowed.includes(type)) state.filters.category = null;
    },
    setPeriod: (state, action: PayloadAction<PeriodKey | null>) => {
      state.filters.period = action.payload;
    },
    setCreateDrawerOpen: (state, action: PayloadAction<boolean>) => {
      state.ui.isCreateDrawerOpen = action.payload;
    },
    setTransaction: (state, action: PayloadAction<Transaction>) => {
      state.items?.push(action.payload);
    },
  },
  selectors: {
    selectCategory: (state) => state.filters.category,
    selectType: (state) => state.filters.type,
    selectPeriod: (state) => state.filters.period,
    selectCreateDrawerOpen: (state) => state.ui.isCreateDrawerOpen,
    selectIncomeSum: (state) =>
      state.items?.reduce((sum, item) => sum + (item.type === 'income' ? item.amount : 0), 0) ?? 0,
    selectExpenseSum: (state) =>
      state.items?.reduce((sum, item) => sum + (item.type === 'expense' ? item.amount : 0), 0) ?? 0,
  },
});

export const { setCategory, setPeriod, setType, setCreateDrawerOpen, setTransaction } =
  transactionsSlice.actions;
export const {
  selectCategory,
  selectPeriod,
  selectType,
  selectCreateDrawerOpen,
  selectIncomeSum,
  selectExpenseSum,
} = transactionsSlice.selectors;
export const transactionReducer = transactionsSlice.reducer;
