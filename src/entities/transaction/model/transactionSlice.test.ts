import { describe, it, expect, vi } from 'vitest';

import {
  setCategory,
  setPeriod,
  setType,
  transactionReducer,
  type TransactionSliceState,
} from './transactionSlice';

vi.mock('./storage', () => ({
  transactionStorage: { get: () => [] },
  balanceStorage: { get: () => 0 },
}));

describe('transactions reducers', () => {
  const testState: TransactionSliceState = {
    filters: {
      type: null,
      category: 'beauty',
      period: null,
    },
    items: [],
    balance: 0,
    ui: {
      isCreateDrawerOpen: false,
    },
  };
  it('установка категории', () => {
    const store = transactionReducer(testState, setCategory('cafe'));
    expect(store.filters.category).toBe('cafe');
  });

  it('установка типа транзакци, сброс противоречащей категории', () => {
    const store = transactionReducer(testState, setType('income'));
    expect(store.filters.category).toBe(null);
    expect(store.filters.type).toBe('income');
  });

  it('сохраняет совместимую категорию при смене типа', () => {
    const state: TransactionSliceState = {
      ...testState,
      filters: { ...testState.filters, type: 'income', category: 'savings' },
    };
    const store = transactionReducer(state, setType('expense'));
    expect(store.filters.type).toBe('expense');
    expect(store.filters.category).toBe('savings');
  });

  it('сбрасывает категорию отдельно от типа', () => {
    const state: TransactionSliceState = {
      ...testState,
      filters: { ...testState.filters, type: 'expense' },
    };
    const store = transactionReducer(state, setCategory(null));
    expect(store.filters.category).toBe(null);
    expect(store.filters.type).toBe('expense');
  });

  it('установка периода', () => {
    const state: TransactionSliceState = {
      ...testState,
      filters: { ...testState.filters, type: 'income', category: null },
    };
    const store = transactionReducer(state, setPeriod('2026-09'));
    expect(store.filters.period).toBe('2026-09');
    expect(store.filters.type).toBe('income');
  });

  it('выбор категории из состояния "Все категории"', () => {
    const state: TransactionSliceState = {
      ...testState,
      filters: { ...testState.filters, type: 'expense', category: null },
    };
    const store = transactionReducer(state, setCategory('groceries'));
    expect(store.filters.category).toBe('groceries');
  });
});
