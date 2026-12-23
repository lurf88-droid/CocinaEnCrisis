import { ReactNode, useEffect } from 'react';

import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';

const NORMAL_DURATION = 300;
const SLOW_DURATION = 400;

type Props = {
  children: ReactNode;
  delay?: number;
  distance?: number;
};

export function FadeSlide({ children, delay = 0, distance = 20 }: Props) {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(distance);

  useEffect(() => {
    opacity.value = withDelay(delay, withTiming(1, { duration: NORMAL_DURATION, easing: Easing.out(Easing.cubic) }));
    translateY.value = withDelay(delay, withTiming(0, { duration: SLOW_DURATION, easing: Easing.out(Easing.cubic) }));
  }, [delay, distance, opacity, translateY]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return <Animated.View style={animatedStyle}>{children}</Animated.View>;
}