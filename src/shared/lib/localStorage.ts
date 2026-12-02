import type { Transaction } from '@/entities/transaction/model/types';

const keys = {
  transaction: 'transaction',
  initialBalance: 'initialBalance',
} as const;

export const transactionStorage = {
  get: (): Transaction[] => {
    const transactions = localStorage.getItem(keys.transaction);
    if (!transactions) return [];
    const parsed: Transaction[] = JSON.parse(transactions);
    return parsed;
  },
  set: (item: Transaction[]): void => {
    localStorage.setItem(keys.transaction, JSON.stringify(item));
  },
};

export const initialBalanceStorage = {
  get: (): number => {
    const balance = localStorage.getItem(keys.initialBalance);
    if (!balance) return 0;
    return JSON.parse(balance);
  },
  set: (item: number) => {
    localStorage.setItem(keys.initialBalance, JSON.stringify(item));
  },
};
