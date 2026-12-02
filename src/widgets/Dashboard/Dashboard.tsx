import { Flex, Grid } from '@chakra-ui/react';

import { displayNumber, initialBalanceStorage } from '@/shared/lib';
import { ProgressBar } from '@/shared/ui/ProgressBar';

import { BudgetBalance } from './ui/BudgetBalance';
import { CashStatus } from './ui/CashStatus';

type DashboardProps = {
  income: number;
  expense: number;
};

export const Dashboard = ({ income, expense }: DashboardProps) => {
  const budget = initialBalanceStorage.get();
  // TODO: переделать рассчет процентов расходов после добавления лимитов
  const expenseLimitPercent = budget ? (expense * 100) / budget : null;
  return (
    <Flex>
      <Grid templateColumns={{ base: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' }} w="full" gap="5">
        <BudgetBalance />
        <CashStatus label="Доходы" amount={displayNumber(income ?? 0)} indicator="income.solid" />
        <CashStatus
          label="Расходы"
          amount={displayNumber(expense ?? 0)}
          indicator="expense.solid"
          footer={
            budget && (
              <ProgressBar
                value={expense}
                bgTrack="surface.muted"
                bgRange="expense.solid"
                meta={budget ? `Месяц пройден на ${expenseLimitPercent}%` : undefined}
                maxValue={budget}
              />
            )
          }
        />
      </Grid>
    </Flex>
  );
};
