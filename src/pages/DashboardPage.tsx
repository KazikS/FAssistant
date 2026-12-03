import { Button, Flex, Text } from '@chakra-ui/react';
import { useState } from 'react';

import {
  CATEGORIES,
  getTransactionMonths,
  selectCreateDrawerOpen,
  selectExpenseSum,
  selectIncomeSum,
  setCreateDrawerOpen,
} from '@/entities/transaction';
import { usePageTitle } from '@/shared/hooks';
import { transactionStorage } from '@/shared/lib';
import { PageHeader } from '@/shared/ui/PageHeader';
import { PeriodSelector } from '@/shared/ui/PeriodSelector';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { Dashboard } from '@/widgets/Dashboard/Dashboard';
import type { ChartDataProps } from '@/widgets/Dashboard/ui/ExpensesPie';

export default function DashboardPage() {
  const title = usePageTitle();

  const today = new Date();
  const currentMonth = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;
  const [selectedMonth, setSelectedMonth] = useState(currentMonth);
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector(selectCreateDrawerOpen);

  const income = useAppSelector(selectIncomeSum);
  const expense = useAppSelector(selectExpenseSum);

  const transactions = transactionStorage.get();
  const charData: ChartDataProps[] = transactions
    .filter((transaction) => transaction.type === 'expense')
    .map((transaction) => {
      return {
        name: CATEGORIES[transaction.category].label,
        value: transaction.amount,
        color: `category.${transaction.category}.solid`,
      };
    });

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
      <Dashboard income={income} expense={expense} chartData={charData} />
    </>
  );
}
