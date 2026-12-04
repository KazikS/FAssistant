import { Box, Button, Flex, Icon, Input, InputGroup, Text } from '@chakra-ui/react';
import { useState } from 'react';
import { useFormContext, useWatch } from 'react-hook-form';
import { LuCheck, LuChevronLeft, LuSearch } from 'react-icons/lu';

import { CATEGORIES } from '@/entities/transaction';
import { isCategoryKey } from '@/entities/transaction/model/guards';
import type { CreateTransactionFormValues } from '@/features/CreateTransaction/model/types';

type Props = { onClose: () => void };

export const MobileCategoryPicker = ({ onClose }: Props) => {
  const { control, setValue, formState } = useFormContext<CreateTransactionFormValues>();
  const [type, selected] = useWatch({ control, name: ['type', 'category'] });
  const [query, setQuery] = useState('');
  const categories = Object.keys(CATEGORIES)
    .filter(isCategoryKey)
    .filter((key) => CATEGORIES[key].types.some((categoryType) => categoryType === type))
    .filter((key) =>
      CATEGORIES[key].label.toLocaleLowerCase('ru').includes(query.trim().toLocaleLowerCase('ru'))
    );

  return (
    <Flex
      display={{ base: 'flex', md: 'none' }}
      direction="column"
      minH="0"
      flex="1"
      px="4"
      pb="max(12px, env(safe-area-inset-bottom))"
    >
      <Button
        autoFocus
        type="button"
        variant="ghost"
        alignSelf="start"
        ml="-3"
        minH="11"
        color="brand.fg"
        onClick={onClose}
      >
        <Icon as={LuChevronLeft} /> Назад
      </Button>
      <Text fontSize="lg" fontWeight="bold" mb="3">
        Категория {type === 'expense' ? 'расхода' : 'дохода'}
      </Text>
      <InputGroup startElement={<Icon as={LuSearch} color="text.subtle" />} mb="3">
        <Input
          type="search"
          aria-label="Найти категорию"
          placeholder="Найти категорию"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          bg="surface.subtle"
          rounded="xl"
          h="11"
          fontSize="md"
        />
      </InputGroup>
      <Box overflowY="auto" minH="0" flex="1" role="group" aria-label="Категории">
        {categories.map((key) => {
          const category = CATEGORIES[key];
          return (
            <Button
              key={key}
              type="button"
              variant="ghost"
              w="full"
              minH="12"
              h="auto"
              py="2"
              px="2"
              gap="3"
              justifyContent="start"
              textAlign="left"
              rounded="xl"
              bg={selected === key ? 'surface.muted' : 'transparent'}
              aria-pressed={selected === key}
              onClick={() => {
                setValue('category', key, {
                  shouldDirty: true,
                  shouldTouch: true,
                  shouldValidate: formState.isSubmitted,
                });
                onClose();
              }}
            >
              <Flex
                boxSize="8"
                flexShrink="0"
                align="center"
                justify="center"
                rounded="xl"
                bg={`category.${key}.surface`}
                color={`category.${key}.solid`}
              >
                <Icon as={category.icon} boxSize="4" />
              </Flex>
              <Text flex="1" whiteSpace="normal" textStyle="control">
                {category.label}
              </Text>
              {selected === key && <Icon as={LuCheck} color="brand.fg" boxSize="4" />}
            </Button>
          );
        })}
        {categories.length === 0 && (
          <Text p="3" color="text.subtle">
            Категория не найдена. Попробуй другое название.
          </Text>
        )}
      </Box>
    </Flex>
  );
};
