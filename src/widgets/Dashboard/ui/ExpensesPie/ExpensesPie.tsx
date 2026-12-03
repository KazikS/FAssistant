import { Chart, useChart } from '@chakra-ui/charts';
import { Box, Card, Flex, Grid, Text, type CardBodyProps } from '@chakra-ui/react';
import { Label, Pie, PieChart, Sector } from 'recharts';

import { displayNumber, symbols } from '@/shared/lib';

export type ChartDataProps = {
  name: string;
  value: number;
  color: CardBodyProps['bgColor'];
};

type ChartProps = {
  data: ChartDataProps[];
  expense: number;
};

export const ExpensesPie = ({ data, expense }: ChartProps) => {
  const chart = useChart({
    data,
  });
  return (
    <Card.Root bgColor="surface.primary" rounded="3xl" w={{ base: 'full', md: 'fit' }}>
      <Card.Header flexDirection="row" justifyContent="space-between" alignItems="center">
        <Text fontSize="20px" fontWeight="500">
          Расходы
        </Text>
        <Text color="text.subtle" fontWeight="500">
          {symbols.ruble} {displayNumber(expense)}
        </Text>
      </Card.Header>
      <Card.Body>
        <Grid gridTemplateColumns={{ base: '1 fr', md: 'repeat(2, 1fr)' }} gap={{ base: '5' }}>
          <Chart.Root chart={chart} boxSize="200px" mx="auto">
            <PieChart responsive>
              <Pie
                innerRadius={70}
                outerRadius={95}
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
              <Flex alignItems="center" gap="3">
                <Box bgColor={item.color} w="12px" h="12px" rounded="4px" />
                <Text textStyle="subtle">{item.name}</Text>
              </Flex>
            ))}
          </Flex>
        </Grid>
      </Card.Body>
    </Card.Root>
  );
};
