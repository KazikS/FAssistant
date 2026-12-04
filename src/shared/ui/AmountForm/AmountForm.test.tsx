import { ChakraProvider } from '@chakra-ui/react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';

import { system } from '@/shared/theme/theme';

import { AmountForm } from './AmountForm';

it('отправляет сумму из базовой формы без дополнительных полей', async () => {
  const user = userEvent.setup();
  const save = vi.fn();
  render(
    <ChakraProvider value={system}>
      <AmountForm
        title="Лимит бюджета"
        open
        onOpenChange={() => {}}
        onSubmit={(event) => {
          event.preventDefault();
          save(new FormData(event.currentTarget).get('amount'));
        }}
      />
    </ChakraProvider>
  );

  expect(screen.getByRole('dialog', { name: 'Лимит бюджета' })).toBeInTheDocument();
  const input = screen.getByRole('textbox', { name: 'Сумма' });
  await user.type(input, '12.');
  await user.click(screen.getByRole('button', { name: '5' }));
  expect(input).toHaveValue('12,5');
  expect(save).not.toHaveBeenCalled();
  await user.click(screen.getByRole('button', { name: 'Сохранить' }));
  expect(save).toHaveBeenCalledExactlyOnceWith('12,5');
});
