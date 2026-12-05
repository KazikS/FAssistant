import {
  type CardBodyProps,
  type CardRootProps,
  Text,
  Flex,
  type CardHeaderProps,
  Box,
} from '@chakra-ui/react';
import type { ReactNode } from 'react';

import { symbols } from '@/shared/lib';
import { Card } from '@/shared/ui/Card';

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
    <Card
      {...props}
      headerProps={{
        color: labelTextColor ?? 'text.subtle',
        flexDirection: 'row',
        alignItems: 'center',
      }}
      header={
        <>
          {indicator && <Box rounded="md" bgColor={indicator} w="2" h="2" />} <Text>{label}</Text>
        </>
      }
      bodyProps={{ color: bodyTextColor ?? 'text.primary', py: '2' }}
      body={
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
      }
      footer={<>{footer}</>}
    />
  );
};
