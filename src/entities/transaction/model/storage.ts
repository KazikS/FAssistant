import { keys } from '@/shared/lib';

import { isTransaction } from './guards';
import type { Transaction } from './types';

export const transactionStorage = {
  get: (): Transaction[] => {
    try {
      const transactions = localStorage.getItem(keys.transaction);
      if (!transactions) return [];
      const parsed: Transaction[] = JSON.parse(transactions);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(isTransaction);
    } catch (e) {
      throw new Error('error loading transactions from local storage', { cause: e });
    }
  },
  set: (item: Transaction[]): void => {
    localStorage.setItem(keys.transaction, JSON.stringify(item));
    const transaction = item.at(-1);
    if (transaction === undefined) return;
    const delta = transaction.type === 'income' ? transaction.amount : -transaction.amount;
    const currentBalance = balanceStorage.get();
    const nextBalance = currentBalance + delta;
    balanceStorage.set(nextBalance);
  },
};

export const balanceStorage = {
  get: (): number => {
    try {
      const balance = localStorage.getItem(keys.balance);
      if (!balance) return 0;
      return JSON.parse(balance);
    } catch (e) {
      throw new Error('error loading balance from local storage', { cause: e });
    }
  },
  set: (item: number) => {
    localStorage.setItem(keys.balance, JSON.stringify(item));
  },
};
