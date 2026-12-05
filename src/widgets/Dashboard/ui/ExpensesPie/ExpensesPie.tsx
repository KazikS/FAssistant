import { Chart, useChart } from '@chakra-ui/charts';
import { Box, Flex, Grid, Text } from '@chakra-ui/react';
import { Label, Pie, PieChart, Sector } from 'recharts';

import { CATEGORIES, type CategoryKey } from '@/entities/transaction';
import type { Transaction } from '@/entities/transaction/model/types';
import { displayNumber, symbols } from '@/shared/lib';
import { Card } from '@/shared/ui/Card';

type ChartProps = {
  transactions: Transaction[];
  expense: number;
};

export const ExpensesPie = ({ transactions, expense }: ChartProps) => {
  const totals = new Map<CategoryKey, number>();
  for (const { type, category, amount } of transactions) {
    if (type === 'expense') {
      totals.set(category, (totals.get(category) ?? 0) + amount);
    }
  }
  const data = Array.from(totals, ([category, value]) => ({
    category,
    name: CATEGORIES[category].label,
    value,
    color: `category.${category}.solid`,
  }));
  const chart = useChart({
    data,
  });
  return (
    <Card
      w="full"
      headerProps={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}
      header={
        <>
          <Text fontSize="20px" fontWeight="500">
            Расходы
          </Text>
          <Text color="text.subtle" fontWeight="500">
            {symbols.ruble} {displayNumber(expense)}
          </Text>
        </>
      }
      bodyProps={{ containerType: 'inline-size', justifyContent: 'center' }}
      body={
        <Grid
          alignItems="center"
          gap="5"
          css={{
            '@container (min-width: 30rem)': {
              gridTemplateColumns: 'auto minmax(0, 1fr)',
              gap: '8',
            },
          }}
        >
          <Chart.Root chart={chart} boxSize="clamp(200px, 34cqi, 260px)" mx="auto">
            <PieChart responsive>
              <Pie
                innerRadius="70%"
                outerRadius="95%"
                isAnimationActive={true}
                data={chart.data}
                dataKey={chart.key('value')}
                shape={(props) => (
                  <Sector {...props} fill={chart.color(props.payload!.color)} fillOpacity={0.8} />
                )}
              >
                <Label
                  content={({ viewBox }) => (
                    <Chart.RadialText
                      viewBox={viewBox}
                      title={chart.getTotal('value').toLocaleString()}
                      description={
                        <Text as="tspan" textStyle="control">
                          РАСХОД
                        </Text>
                      }
                    />
                  )}
                />
              </Pie>
            </PieChart>
          </Chart.Root>
          <Flex flexDirection="column" gap="3">
            {data.map((item) => (
              <Grid
                key={item.category}
                templateColumns="auto minmax(0, 1fr) auto"
                alignItems="center"
                gap="3"
              >
                <Box bgColor={item.color} boxSize="12px" rounded="4px" />
                <Text fontSize="sm">{item.name}</Text>
                <Text fontSize="sm" fontWeight="medium" whiteSpace="nowrap">
                  {displayNumber(item.value)} {symbols.ruble}
                </Text>
              </Grid>
            ))}
          </Flex>
        </Grid>
      }
    />
  );
};
