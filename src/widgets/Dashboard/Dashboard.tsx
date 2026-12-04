import { Flex, Grid } from '@chakra-ui/react';

import { balanceStorage } from '@/entities/transaction';
import type { Transaction } from '@/entities/transaction/model/types';
import { displayNumber } from '@/shared/lib';
import { ProgressBar } from '@/shared/ui/ProgressBar';

import { BudgetBalance } from './ui/BudgetBalance';
import { CashStatus } from './ui/CashStatus';
import { ExpensesPie } from './ui/ExpensesPie';
import { LastTransactions } from './ui/LastTransactions';

type DashboardProps = {
  income: number;
  expense: number;
  transactions: Transaction[];
};

export const Dashboard = ({ income, expense, transactions }: DashboardProps) => {
  const balance = balanceStorage.get();
  // TODO: переделать рассчет процентов расходов после добавления лимитов
  const expenseLimitPercent = balance ? (expense * 100) / balance : null;
  return (
    <Flex flexDirection="column" gap="10">
      <Grid templateColumns={{ base: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' }} w="full" gap="5">
        <BudgetBalance />
        <CashStatus label="Доходы" amount={displayNumber(income ?? 0)} indicator="income.solid" />
        <CashStatus
          label="Расходы"
          amount={displayNumber(expense ?? 0)}
          indicator="expense.solid"
          footer={
            expenseLimitPercent !== null &&
            expenseLimitPercent > 0 && (
              <ProgressBar
                value={expense}
                bgTrack="surface.muted"
                bgRange="expense.solid"
                meta={`Месяц пройден на ${expenseLimitPercent.toFixed(2)}%`}
                maxValue={balance}
              />
            )
          }
        />
      </Grid>
      <Grid templateColumns={{ base: 'minmax(0, 1fr)', xl: 'repeat(2, minmax(0, 1fr))' }} gap="5">
        {expense > 0 && <ExpensesPie transactions={transactions} expense={expense} />}
        <LastTransactions transactions={transactions} />
      </Grid>
    </Flex>
  );
};
