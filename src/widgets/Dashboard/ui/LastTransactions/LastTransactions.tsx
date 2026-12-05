import { Text } from '@chakra-ui/react';

import type { Transaction } from '@/entities/transaction/model/types';
import { Card } from '@/shared/ui/Card';
import { TransactionItem } from '@/widgets/Transactions/ui/TransactionsList';

export const LastTransactions = ({ transactions }: { transactions: Transaction[] }) => {
  const data = transactions.slice(-5).reverse();
  return (
    <Card
      header={<Text>Последние операции</Text>}
      body={data.map((transaction) => (
        <TransactionItem
          title={transaction.title}
          category={transaction.category}
          amount={transaction.amount}
          type={transaction.type}
          key={transaction.id}
        />
      ))}
    />
  );
};
