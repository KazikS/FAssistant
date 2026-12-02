import { useController, useForm } from 'react-hook-form';

import { setCreateDrawerOpen, setTransaction } from '@/entities/transaction';
import type { Transaction } from '@/entities/transaction/model/types';
import { transactionStorage } from '@/shared/lib';
import { useAppDispatch } from '@/store/hooks';

import type { CreateTransactionFormValues } from './types';

const defaultValues: CreateTransactionFormValues = {
  type: 'income',
  amount: '',
  title: '',
  category: null,
};

export const useCreateTransactionForm = () => {
  const form = useForm<CreateTransactionFormValues>({ defaultValues });
  const { reset, setError, clearErrors } = form;
  const { field: amountField, fieldState: amountState } = useController({
    control: form.control,
    name: 'amount',
    rules: {
      required: 'Укажи сумму',
      validate: {
        format: (value) => /^\d+(,\d{0,2})?$/.test(value) || 'Не больше двух знаков после запятой',
        positive: (value) => {
          const amount = Number(value.replace(',', '.'));
          return (Number.isFinite(amount) && amount > 0) || 'Сумма должна быть больше нуля';
        },
      },
    },
  });
  const dispatch = useAppDispatch();

  const onSubmit = (values: CreateTransactionFormValues) => {
    if (values.category === null) return;
    const currentDate = new Date();
    const transaction: Transaction = {
      id: crypto.randomUUID(),
      date: [
        currentDate.getFullYear(),
        String(currentDate.getMonth() + 1).padStart(2, '0'),
        String(currentDate.getDate()).padStart(2, '0'),
      ].join('-'),
      type: values.type,
      category: values.category,
      amount: Number(values.amount.replace(',', '.')),
      title: values.title.trim(),
    };

    clearErrors('root');
    try {
      const saved = transactionStorage.get() ?? [];
      transactionStorage.set([...saved, transaction]);
      dispatch(setTransaction(transaction));
    } catch {
      setError('root.save', {
        type: 'storage',
        message: 'Не удалось сохранить операцию. Попробуй ещё раз.',
      });
      return;
    }
    reset();
    dispatch(setCreateDrawerOpen(false));
  };
  return {
    form,
    amountField: { ...amountField, error: amountState.error?.message },
    onSubmit: form.handleSubmit(onSubmit),
  };
};
