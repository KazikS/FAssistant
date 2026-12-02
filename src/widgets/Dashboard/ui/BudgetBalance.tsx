import { Button } from '@chakra-ui/react';
import { useState, type SubmitEvent } from 'react';

import { displayNumber, initialBalanceStorage } from '@/shared/lib';
import { AmountForm } from '@/shared/ui/AmountForm';

import { CashStatus } from './CashStatus';

export const BudgetBalance = () => {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState('');

  const saveBudget = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const raw = new FormData(event.currentTarget).get('amount');
    if (typeof raw !== 'string' || !/^\d+(,\d{0,2})?$/.test(raw)) {
      setError('Введи сумму в рублях, до двух знаков после запятой.');
      return;
    }
    const amount = Number(raw.replace(',', '.'));
    initialBalanceStorage.set(amount);
    console.log('added', amount);
    setOpen(false);
  };

  const budget = initialBalanceStorage.get();

  return (
    <>
      <CashStatus
        label="Баланс на счете"
        labelTextColor="text.onBrandMuted"
        bodyTextColor="text.onBrand"
        amount={displayNumber(budget)}
        bgColor="brand.solid"
        bgImage="radial-gradient(circle at 86% 20%, var(--chakra-colors-brand-glow) 0%, transparent 28%)"
        gridColumn={{ base: 'span 2', md: 'span 1' }}
        footer={
          !budget && (
            <Button
              color="text.onAccent"
              bgColor="accent.primary"
              textWrap="wrap"
              flexWrap="wrap"
              rounded="3xl"
              onClick={() => {
                setError('');
                setOpen(true);
              }}
            >
              Установить бюджет
            </Button>
          )
        }
      />
      <AmountForm
        title="Установить бюджет"
        open={open}
        onOpenChange={setOpen}
        onSubmit={(e) => saveBudget(e)}
        amountField={{ onChange: () => setError('') }}
        submitError={error}
      />
    </>
  );
};
