import { Field, Input, InputGroup } from '@chakra-ui/react';
import type { ComponentProps } from 'react';

import { symbols } from '@/shared/lib';

export type AmountFieldProps = Pick<
  ComponentProps<typeof Input>,
  'aria-label' | 'color' | 'name' | 'onBlur' | 'ref'
> & {
  value: string;
  onChange: (value: string) => void;
  error?: string;
};

export const AmountField = ({ value, onChange, error, ...inputProps }: AmountFieldProps) => {
  return (
    <Field.Root invalid={Boolean(error)} gap="0">
      <Field.Label display={{ base: 'none', md: 'block' }} fontSize="14px" mt="5" fontWeight="bold">
        Сумма
      </Field.Label>
      <InputGroup
        endElement={symbols.ruble}
        w="fit"
        maxW="full"
        mx="auto"
        display="flex"
        endElementProps={{
          fontSize: '24px',
          color: 'text.subtle',
        }}
        mt="1"
      >
        <Input
          aria-label="Сумма"
          name="amount"
          {...inputProps}
          value={value}
          onChange={(event) => {
            const value = event.target.value.replaceAll('.', ',');
            if (/^\d*(,\d*)?$/.test(value)) onChange(value);
          }}
          inputMode="decimal"
          placeholder="0"
          _placeholder={{ color: 'inherit', opacity: 1 }}
          py="6"
          rounded="xl"
          lineHeight="1"
          fontSize="36px"
          fontWeight={{ md: 'bold' }}
          variant="subtle"
          bg={{ base: 'transparent', md: 'surface.muted' }}
          focusVisibleRing="none"
          textAlign={{ base: 'center', md: 'start' }}
          w={{ base: 'auto', md: 'full' }}
          maxW="full"
          css={{ base: { fieldSizing: 'content' }, md: { fieldSizing: 'fixed' } }}
        />
      </InputGroup>
      <Field.ErrorText role="alert" alignSelf="center" fontSize="xs">
        {error}
      </Field.ErrorText>
    </Field.Root>
  );
};
