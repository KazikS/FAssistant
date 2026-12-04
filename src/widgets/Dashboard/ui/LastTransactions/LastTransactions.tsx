import { Card, Text } from '@chakra-ui/react';

import type { Transaction } from '@/entities/transaction/model/types';
import { TransactionItem } from '@/widgets/Transactions/ui/TransactionsList';

export const LastTransactions = ({ transactions }: { transactions: Transaction[] }) => {
  const data = transactions.slice(-5).reverse();
  return (
    <Card.Root bgColor="surface.primary" rounded="3xl">
      <Card.Header>
        <Text>Последние операции</Text>
      </Card.Header>
      <Card.Body>
        {data.map((transaction) => (
          <TransactionItem
            title={transaction.title}
            category={transaction.category}
            amount={transaction.amount}
            type={transaction.type}
            key={transaction.id}
          />
        ))}
      </Card.Body>
    </Card.Root>
  );
};
