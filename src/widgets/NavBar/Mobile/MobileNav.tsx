import { Flex, Icon, Button, type FlexProps } from '@chakra-ui/react';
import {
  LuChartColumn,
  LuChartNoAxesColumnDecreasing,
  LuChartSpline,
  LuHouse,
  LuPlus,
} from 'react-icons/lu';

import { selectCreateDrawerOpen, setCreateDrawerOpen } from '@/entities/transaction';
import { routes } from '@/shared/config/routes';
import { MobileNavBtn } from '@/shared/ui/Nav/Mobile';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

type MobileNavProps = Pick<FlexProps, 'display'>;

export const MobileNav = ({ display = 'flex' }: MobileNavProps) => {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector(selectCreateDrawerOpen);
  const handleOpen = () => {
    dispatch(setCreateDrawerOpen(!isOpen));
  };
  return (
    <Flex
      bg="surface.navBar"
      w="full"
      as="nav"
      position="fixed"
      bottom="0"
      flexDirection="row"
      alignItems="center"
      px={3}
      h="64px"
      display={display}
      backdropFilter="blur(8px)"
      zIndex="sticky"
    >
      <MobileNavBtn flex="1" subtitle="Главная" icon={LuHouse} to={routes.dashboard.route} />
      <MobileNavBtn
        flex="1"
        subtitle="Операции"
        icon={LuChartNoAxesColumnDecreasing}
        rotate="90deg"
        to={routes.transactions.route}
      />
      <Flex flex="1" justifyContent="center">
        <Button
          bg="accent.primary"
          borderRadius="2xl"
          position="relative"
          boxSize="64px"
          p="0"
          transform="translateY(-18px)"
          boxShadow="0 8px 18px -6px rgba(195, 242, 78, .7)"
          aria-label="LuPlus"
          onClick={() => handleOpen()}
        >
          <Icon as={LuPlus} w={22} h={22} color="black" />
        </Button>
      </Flex>
      <MobileNavBtn flex="1" subtitle="Лимиты" icon={LuChartColumn} to={routes.budgets.route} />
      <MobileNavBtn flex="1" subtitle="Отчеты" icon={LuChartSpline} to={routes.reports.route} />
    </Flex>
  );
};
