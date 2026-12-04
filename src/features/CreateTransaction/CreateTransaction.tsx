import { useBreakpointValue } from '@chakra-ui/react';
import { useRef, useState } from 'react';
import { FormProvider, useWatch } from 'react-hook-form';

import { selectCreateDrawerOpen, setCreateDrawerOpen } from '@/entities/transaction';
import { AmountForm } from '@/shared/ui/AmountForm';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

import { transactionTabs } from './config';
import { useCreateTransactionForm } from './model/useCreateTransactionForm';
import { MobileCategoryPicker } from './ui/MobileCategoryPicker';
import { TransactionCategoryField } from './ui/TransactionCategoryField';
import { TransactionTitleField } from './ui/TransactionTitleField';
import { TransactionTypeTabs } from './ui/TransactionTypeTabs';

export const CreateTransaction = () => {
  const { form, amountField, onSubmit } = useCreateTransactionForm();
  const { errors, isSubmitting } = form.formState;
  const type = useWatch({ control: form.control, name: 'type' });
  const open = useAppSelector(selectCreateDrawerOpen);
  const dispatch = useAppDispatch();
  const [pickerOpen, setPickerOpen] = useState(false);
  const mobile = useBreakpointValue({ base: true, md: false });
  const trigger = useRef<HTMLButtonElement>(null);
  const closePicker = () => {
    setPickerOpen(false);
    requestAnimationFrame(() => trigger.current?.focus());
  };
  const date = new Date().toLocaleDateString('ru');

  return (
    <FormProvider {...form}>
      <AmountForm
        title="Новая операция"
        subtitle={date}
        open={open}
        onOpenChange={(open) => {
          if (!open) setPickerOpen(false);
          dispatch(setCreateDrawerOpen(open));
        }}
        onSubmit={onSubmit}
        submitError={errors.root?.save?.message}
        isSubmitting={isSubmitting}
        amountField={{
          ...amountField,
          'aria-label': 'Сумма операции',
          color: transactionTabs.find((tab) => tab.value === type)?.color,
        }}
        beforeAmount={<TransactionTypeTabs />}
        onPickerBack={closePicker}
        mobilePicker={
          mobile && pickerOpen ? <MobileCategoryPicker onClose={closePicker} /> : undefined
        }
      >
        {!mobile && <TransactionTitleField />}
        <TransactionCategoryField triggerRef={trigger} onOpenPicker={() => setPickerOpen(true)} />
        {mobile && <TransactionTitleField />}
      </AmountForm>
    </FormProvider>
  );
};
