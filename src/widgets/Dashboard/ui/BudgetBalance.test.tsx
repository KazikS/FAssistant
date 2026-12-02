import { ChakraProvider } from '@chakra-ui/react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';

import { system } from '@/shared/theme/theme';

import { BudgetBalance } from './BudgetBalance';

const renderBalance = () =>
  render(
    <ChakraProvider value={system}>
      <BudgetBalance />
    </ChakraProvider>
  );

beforeEach(() => {
  const values = new Map<string, string>();
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: vi.fn((key: string, value: string) => values.set(key, value)),
  });
});

afterEach(() => vi.unstubAllGlobals());

it('сохраняет бюджет числом, обновляет карточку и восстанавливает её при новом открытии', async () => {
  const user = userEvent.setup();
  const view = renderBalance();
  await user.click(screen.getByRole('button', { name: 'Установить бюджет' }));
  const form = within(screen.getByRole('dialog', { name: 'Установить бюджет' }));
  await user.type(form.getByRole('textbox', { name: 'Сумма' }), '350,75');
  await user.click(form.getByRole('button', { name: 'Сохранить' }));

  expect(localStorage.getItem('budget')).toBe('350.75');
  expect(screen.getByText('350,75')).toBeVisible();
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

  view.unmount();
  renderBalance();
  expect(screen.getByText('350,75')).toBeVisible();
  expect(screen.queryByRole('button', { name: 'Установить бюджет' })).not.toBeInTheDocument();
});

it('отклоняет ноль и позволяет повторить сохранение после ошибки записи', async () => {
  const user = userEvent.setup();
  renderBalance();
  await user.click(screen.getByRole('button', { name: 'Установить бюджет' }));
  const form = within(screen.getByRole('dialog'));
  const input = form.getByRole('textbox', { name: 'Сумма' });
  const submit = form.getByRole('button', { name: 'Сохранить' });
  await user.type(input, '0');
  await user.click(submit);
  expect(form.getByRole('alert')).toHaveTextContent('Бюджет должен быть больше нуля');
  expect(localStorage.setItem).not.toHaveBeenCalled();

  await user.clear(input);
  await user.type(input, '150');
  vi.mocked(localStorage.setItem).mockImplementationOnce(() => {
    throw new Error('Storage full');
  });
  await user.click(submit);
  expect(form.getByRole('alert')).toHaveTextContent('Не удалось сохранить бюджет');
  expect(input).toHaveValue('150');
  expect(localStorage.getItem('budget')).toBeNull();

  await user.click(submit);
  expect(localStorage.getItem('budget')).toBe('150');
  expect(screen.getByText('150')).toBeVisible();
});
