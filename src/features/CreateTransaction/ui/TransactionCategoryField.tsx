import { Button, Field, Flex, Icon, Text } from '@chakra-ui/react';
import type { Ref } from 'react';
import { Controller, useFormContext, useWatch } from 'react-hook-form';
import { LuChevronRight, LuTag } from 'react-icons/lu';

import { CATEGORIES } from '@/entities/transaction';
import { isCategoryKey } from '@/entities/transaction/model/guards';
import type { CreateTransactionFormValues } from '@/features/CreateTransaction/model/types';
import { GridSelect } from '@/shared/ui/CustomSelect';

export const TransactionCategoryField = ({
  onOpenPicker,
  triggerRef,
}: {
  onOpenPicker: () => void;
  triggerRef: Ref<HTMLButtonElement>;
}) => {
  const { control, getValues } = useFormContext<CreateTransactionFormValues>();
  const activeType = useWatch({ control, name: 'type' });
  const chipItems = Object.keys(CATEGORIES)
    .filter(isCategoryKey)
    .filter((category) => CATEGORIES[category].types.some((type) => type === activeType))
    .map((category) => ({
      value: category,
      label: CATEGORIES[category].label,
      icon: CATEGORIES[category].icon,
    }));
  return (
    <Controller
      name="category"
      control={control}
      rules={{
        required: 'Выбери категорию',
        validate: (value) =>
          (value !== null && CATEGORIES[value].types.some((type) => type === getValues('type'))) ||
          'Категория не подходит для этого типа операции',
      }}
      render={({ field, fieldState }) => (
        <Field.Root mt={{ base: '1', md: '5' }} gap="1" invalid={Boolean(fieldState.error)}>
          <Button
            type="button"
            ref={triggerRef}
            onClick={onOpenPicker}
            onBlur={field.onBlur}
            aria-label={
              field.value
                ? `Изменить категорию: ${CATEGORIES[field.value].label}`
                : 'Выбрать категорию'
            }
            display={{ base: 'inline-flex', md: 'none' }}
            alignSelf="center"
            h="11"
            px="2"
            gap="2"
            rounded="xl"
            bg="surface.subtle"
            color="text.primary"
            _hover={{ bg: 'surface.muted' }}
          >
            <Flex
              boxSize="8"
              align="center"
              justify="center"
              rounded="xl"
              bg={field.value ? `category.${field.value}.surface` : 'surface.muted'}
              color={field.value ? `category.${field.value}.solid` : 'text.subtle'}
            >
              <Icon as={field.value ? CATEGORIES[field.value].icon : LuTag} boxSize="4" />
            </Flex>
            <Text textStyle="control">
              {field.value ? CATEGORIES[field.value].label : 'Выбрать категорию'}
            </Text>
            <Icon as={LuChevronRight} boxSize="4" color="text.subtle" />
          </Button>
          <GridSelect
            items={chipItems}
            activeCell={field.value}
            onValueChange={field.onChange}
            display={{ base: 'none', md: 'grid' }}
            role="group"
            aria-label="Категория операции"
            variant="icon"
            checkedBg={field.value ? `category.${field.value}.surface` : undefined}
            checkedTextColor={field.value ? `category.${field.value}.solid` : undefined}
          />
          <Field.ErrorText role="alert" fontSize="xs">
            {fieldState.error?.message}
          </Field.ErrorText>
        </Field.Root>
      )}
    />
  );
};
