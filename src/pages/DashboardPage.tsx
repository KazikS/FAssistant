import { Button, Flex, Text } from '@chakra-ui/react';
import { useState } from 'react';

import {
  getTransactionMonths,
  selectCreateDrawerOpen,
  setCreateDrawerOpen,
  transactionStorage,
} from '@/entities/transaction';
import type { Transaction, TransactionType } from '@/entities/transaction/model/types';
import { usePageTitle } from '@/shared/hooks';
import { PageHeader } from '@/shared/ui/PageHeader';
import { PeriodSelector } from '@/shared/ui/PeriodSelector';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { Dashboard } from '@/widgets/Dashboard/Dashboard';

const countTransactionsAmount = (array: Transaction[], type: TransactionType) => {
  return array
    .filter((item) => item.type === type)
    .reduce((acc, transaction) => acc + transaction.amount, 0);
};

export default function DashboardPage() {
  const title = usePageTitle();

  const today = new Date();
  const currentMonth = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;
  const [selectedMonth, setSelectedMonth] = useState(currentMonth);
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector(selectCreateDrawerOpen);

  const transactions = transactionStorage.get();
  const monthlyTransactions = transactions.filter((tr) => tr.date.slice(0, 7) === selectedMonth);

  const income = countTransactionsAmount(monthlyTransactions, 'income');
  const expense = countTransactionsAmount(monthlyTransactions, 'expense');

  const onClickAction = () => {
    dispatch(setCreateDrawerOpen(!isOpen));
  };

  let months: string[];
  try {
    months = getTransactionMonths(transactions, currentMonth);
  } catch {
    return (
      <>
        <PageHeader title={title} subtitle="Как дела с деньгами прямо сейчас" />
        <Text role="alert" color="fg.error">
          Не удалось прочитать операции. Сохранённые данные не изменены.
        </Text>
      </>
    );
  }

  return (
    <>
      <PageHeader
        title={title}
        subtitle="Как дела с деньгами прямо сейчас"
        endContent={
          <Flex gap="4">
            <PeriodSelector
              months={months}
              value={months.includes(selectedMonth) ? selectedMonth : currentMonth}
              onChange={setSelectedMonth}
            />
            <Button
              onClick={() => onClickAction()}
              bgColor="accent.primary"
              color="text.onAccent"
              rounded="2xl"
              display={{ base: 'none', md: 'flex' }}
            >
              + Операция
            </Button>
          </Flex>
        }
      />
      <Dashboard income={income} expense={expense} transactions={monthlyTransactions} />
    </>
  );
}
