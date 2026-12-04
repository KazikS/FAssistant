import {
  Card,
  CardFooter,
  type CardBodyProps,
  type CardRootProps,
  Text,
  Flex,
  type CardHeaderProps,
  Box,
} from '@chakra-ui/react';
import type { ReactNode } from 'react';

import { symbols } from '@/shared/lib';

type CashStatusProps = {
  label: string;
  labelTextColor?: CardRootProps['color'];
  bodyTextColor?: CardBodyProps['color'];
  amount: string;
  footer?: ReactNode;
  indicator?: CardHeaderProps['bgColor'];
} & CardRootProps;

export const CashStatus = ({
  label,
  amount,
  footer,
  labelTextColor,
  bodyTextColor,
  indicator,
  ...props
}: CashStatusProps) => {
  return (
    <Card.Root bgColor="surface.primary" rounded="3xl" {...props}>
      <Card.Header color={labelTextColor ?? 'text.subtle'} flexDirection="row" alignItems="center">
        {indicator && <Box rounded="md" bgColor={indicator} w="2" h="2"></Box>} <Text>{label}</Text>
      </Card.Header>
      <Card.Body color={bodyTextColor ?? 'text.primary'} py="2">
        <Flex
          fontSize="3xl"
          fontWeight="600"
          alignItems="baseline"
          fontFamily="Space Grotesk"
          gap="1"
        >
          <Text
            color={labelTextColor ?? 'text.subtle'}
            fontSize="xl"
            display={{ base: 'none', md: 'flex' }}
          >
            {symbols.ruble}
          </Text>
          {amount}
        </Flex>
      </Card.Body>
      <CardFooter>{footer}</CardFooter>
    </Card.Root>
  );
};
