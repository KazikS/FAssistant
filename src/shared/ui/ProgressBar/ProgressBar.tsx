import {
  Flex,
  Progress,
  type FlexProps,
  type ProgressRangeProps,
  type ProgressTrackProps,
} from '@chakra-ui/react';

type Props = {
  value: number;
  maxValue: number;
  bgTrack: ProgressTrackProps['bgColor'];
  bgRange: ProgressRangeProps['bgColor'];
  meta?: string;
  display?: FlexProps['display'];
};

export const ProgressBar = ({ value, maxValue, bgRange, bgTrack, meta, display }: Props) => {
  return (
    <Flex display={display}>
      <Progress.Root w="full" value={value} max={maxValue}>
        <Progress.Track bgColor={bgTrack} rounded="3xl">
          <Progress.Range bgColor={bgRange} rounded="3xl" />
        </Progress.Track>
        <Progress.ValueText color={bgRange} display="block" mt="4">
          {meta}
        </Progress.ValueText>
      </Progress.Root>
    </Flex>
  );
};
