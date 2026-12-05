import {
  Card as ChakraCard,
  type CardBodyProps,
  type CardFooterProps,
  type CardHeaderProps,
  type CardRootProps,
} from '@chakra-ui/react';
import type { ReactNode } from 'react';

type CardProps = Omit<CardRootProps, 'children'> & {
  header?: ReactNode;
  body?: ReactNode;
  footer?: ReactNode;
  headerProps?: Omit<CardHeaderProps, 'children'>;
  bodyProps?: Omit<CardBodyProps, 'children'>;
  footerProps?: Omit<CardFooterProps, 'children'>;
};

const hasContent = (content: ReactNode) => content != null && typeof content !== 'boolean';

export const Card = ({
  header,
  body,
  footer,
  headerProps,
  bodyProps,
  footerProps,
  ...rootProps
}: CardProps) => (
  <ChakraCard.Root bgColor="surface.primary" rounded="3xl" {...rootProps}>
    {hasContent(header) && <ChakraCard.Header {...headerProps}>{header}</ChakraCard.Header>}
    {hasContent(body) && <ChakraCard.Body {...bodyProps}>{body}</ChakraCard.Body>}
    {hasContent(footer) && <ChakraCard.Footer {...footerProps}>{footer}</ChakraCard.Footer>}
  </ChakraCard.Root>
);
