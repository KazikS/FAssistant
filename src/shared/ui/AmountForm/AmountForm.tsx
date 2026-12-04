import {
  Button,
  Drawer,
  Flex,
  Icon,
  IconButton,
  Portal,
  Text,
  useControllableState,
} from '@chakra-ui/react';
import { useId, type ComponentProps, type ReactNode } from 'react';
import { LuX } from 'react-icons/lu';

import { AmountField, type AmountFieldProps } from './AmountField';
import { AmountKeypad } from './AmountKeypad';

type AmountFormProps = {
  amountField?: Partial<AmountFieldProps>;
  title: string;
  onSubmit: NonNullable<ComponentProps<'form'>['onSubmit']>;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  subtitle?: string;
  beforeAmount?: ReactNode;
  children?: ReactNode;
  submitError?: string;
  isSubmitting?: boolean;
  mobilePicker?: ReactNode;
  onPickerBack?: () => void;
};

export const AmountForm = ({
  title,
  onSubmit,
  open,
  onOpenChange,
  amountField,
  subtitle,
  beforeAmount,
  children,
  submitError,
  isSubmitting,
  mobilePicker,
  onPickerBack,
}: AmountFormProps) => {
  const formId = useId();
  const [amount, setAmount] = useControllableState({
    value: amountField?.value,
    defaultValue: '',
    onChange: amountField?.onChange,
  });

  return (
    <Drawer.Root
      open={open}
      onOpenChange={({ open }) => onOpenChange(open)}
      placement={{ base: 'bottom', md: 'end' }}
      onEscapeKeyDown={(event) => {
        if (mobilePicker) {
          event.preventDefault();
          onPickerBack?.();
        }
      }}
      closeOnInteractOutside={true}
    >
      <Portal>
        <Drawer.Backdrop />
        <Drawer.Positioner justifyContent={{ base: 'center', md: 'end' }}>
          <Drawer.Content
            maxW="md"
            h={mobilePicker ? 'min(80dvh, 680px)' : undefined}
            maxH="100dvh"
            overflow="hidden"
            roundedTop="2xl"
            bg="surface.primary"
          >
            <Drawer.Header
              minH={{ base: '12', md: '16' }}
              px="4"
              py="1"
              hidden={Boolean(mobilePicker)}
            >
              <Flex flexDirection="column">
                <Drawer.Title fontSize="lg">{title}</Drawer.Title>
                {subtitle && <Text textStyle="subtle">{subtitle}</Text>}
              </Flex>
              <Drawer.CloseTrigger asChild top="0.5" insetEnd="2">
                <IconButton
                  type="button"
                  aria-label="Закрыть форму"
                  variant="ghost"
                  boxSize="11"
                  rounded="xl"
                  color="text.subtle"
                >
                  <Icon as={LuX} boxSize="5" />
                </IconButton>
              </Drawer.CloseTrigger>
            </Drawer.Header>
            <Drawer.Body
              minH="0"
              px="4"
              pt="0"
              pb="2"
              hidden={Boolean(mobilePicker)}
              overflowY="auto"
            >
              <form
                id={formId}
                style={{ width: '100%', minWidth: '0' }}
                onSubmit={onSubmit}
                noValidate
              >
                {beforeAmount}
                <AmountField {...amountField} value={amount} onChange={setAmount} />
                {children}
                <AmountKeypad value={amount} onChange={setAmount} />
              </form>
            </Drawer.Body>
            {mobilePicker}
            <Drawer.Footer
              hidden={Boolean(mobilePicker)}
              flexShrink="0"
              flexDirection="column"
              alignItems="stretch"
              px="4"
              pt="2"
              pb="max(12px, env(safe-area-inset-bottom))"
            >
              {submitError && (
                <Text role="alert" color="fg.error" fontSize="xs">
                  {submitError}
                </Text>
              )}
              <Button
                form={formId}
                type="submit"
                loading={isSubmitting}
                w="full"
                h="11"
                rounded="xl"
                bgColor="accent.primary"
                color="text.onAccent"
                fontSize="15px"
                fontWeight="600"
              >
                Сохранить
              </Button>
            </Drawer.Footer>
          </Drawer.Content>
        </Drawer.Positioner>
      </Portal>
    </Drawer.Root>
  );
};
