import { Text } from '@chakra-ui/react';
import { FormProvider, useWatch } from 'react-hook-form';

import { CATEGORIES, selectCreateDrawerOpen, setCreateDrawerOpen } from '@/entities/transaction';
import { AmountForm } from '@/shared/ui/AmountForm';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

import { transactionTabs } from './config';
import { useCreateTransactionForm } from './model/useCreateTransactionForm';
import { TransactionCategoryField } from './ui/TransactionCategoryField';
import { TransactionTitleField } from './ui/TransactionTitleField';
import { TransactionTypeTabs } from './ui/TransactionTypeTabs';

export const CreateTransaction = () => {
  const { form, amountField, onSubmit } = useCreateTransactionForm();
  const { errors, isSubmitting } = form.formState;
  const [type, category] = useWatch({ control: form.control, name: ['type', 'category'] });
  const open = useAppSelector(selectCreateDrawerOpen);
  const dispatch = useAppDispatch();
  const date = new Date().toLocaleDateString('ru');

  return (
    <FormProvider {...form}>
      <AmountForm
        title="Новая операция"
        subtitle={date}
        open={open}
        onOpenChange={(open) => dispatch(setCreateDrawerOpen(open))}
        onSubmit={onSubmit}
        submitError={errors.root?.save?.message}
        isSubmitting={isSubmitting}
        amountField={{
          ...amountField,
          'aria-label': 'Сумма операции',
          color: transactionTabs.find((tab) => tab.value === type)?.color,
        }}
        beforeAmount={<TransactionTypeTabs />}
      >
        <Text color="text.subtle" fontSize="xs" textAlign="center" display={{ md: 'none' }}>
          {category ? CATEGORIES[category].label : 'Категория'} · {date}
        </Text>
        <TransactionTitleField />
        <TransactionCategoryField />
      </AmountForm>
    </FormProvider>
  );
};
