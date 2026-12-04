import { Box, Button, Text } from '@chakra-ui/react';
import { useMemo, useState } from 'react';

import {
  getTransactionMonths,
  selectCategory,
  selectCreateDrawerOpen,
  selectPeriod,
  selectType,
  setCategory,
  setCreateDrawerOpen,
  setPeriod,
  setType,
  transactionStorage,
  type CategoryKey,
} from '@/entities/transaction';
import type { PeriodKey, Transaction, TransactionType } from '@/entities/transaction/model/types';
import { usePageTitle } from '@/shared/hooks';
import { debounce } from '@/shared/lib';
import { PageHeader } from '@/shared/ui/PageHeader';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { Transactions } from '@/widgets/Transactions';

export default function TransactionsPage() {
  const [searchValue, setSearchValue] = useState<string>('');
  const activeCategory = useAppSelector(selectCategory);
  const activeType = useAppSelector(selectType);
  const activePeriod = useAppSelector(selectPeriod);
  const isOpen = useAppSelector(selectCreateDrawerOpen);
  const dispatch = useAppDispatch();
  let allTransactions: Transaction[] = [];
  let storageError = false;
  try {
    allTransactions = transactionStorage.get();
  } catch {
    storageError = true;
  }

  const transactions = allTransactions.filter(
    (transaction) =>
      (!activeType || transaction.type === activeType) &&
      (!activeCategory || transaction.category === activeCategory) &&
      (!activePeriod || transaction.date.slice(0, 7) === activePeriod) &&
      transaction.title.toLowerCase().includes(searchValue)
  );

  const title = usePageTitle();
  const months = getTransactionMonths(allTransactions);

  const handleSetType = (value: TransactionType | null) => {
    dispatch(setType(value));
  };

  const handleSetCategory = (value: CategoryKey | null) => {
    dispatch(setCategory(value));
  };

  const handleSetPeriod = (value: PeriodKey | null) => {
    dispatch(setPeriod(value));
  };

  const debouncedSearch = useMemo(
    () => debounce(100, (value: string) => setSearchValue(value.toLowerCase())),
    []
  );

  const onClickAction = () => {
    dispatch(setCreateDrawerOpen(!isOpen));
  };

  return (
    <Box>
      <PageHeader
        title={title}
        subtitle={storageError ? undefined : `Найдено ${transactions.length} записей`}
        endContent={
          <Button
            onClick={() => onClickAction()}
            bgColor="accent.primary"
            color="text.onAccent"
            rounded="2xl"
          >
            + Операция
          </Button>
        }
      />
      {storageError ? (
        <Text role="alert" color="fg.error">
          Не удалось прочитать операции. Сохранённые данные не изменены.
        </Text>
      ) : (
        <Transactions
          activeCategory={activeCategory}
          activeType={activeType}
          transactions={transactions}
          months={months}
          onSetCategory={handleSetCategory}
          onSetType={handleSetType}
          onSetPeriod={handleSetPeriod}
          activePeriod={activePeriod}
          onTextChanged={debouncedSearch}
        />
      )}
    </Box>
  );
}
