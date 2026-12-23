import { useEffect, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { Radius } from '@/constants/theme';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';

type Props = {
  progress: number;
  autoColor?: boolean;
};

const SLOW_DURATION = 400;

export function AnimatedProgress({ progress, autoColor = true }: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const progresoSeguro = Math.max(0, Math.min(progress, 100));

  const width = useSharedValue(0);

  useEffect(() => {
    width.value = withTiming(progresoSeguro, {
      duration: SLOW_DURATION,
      easing: Easing.out(Easing.cubic),
    });
  }, [progresoSeguro, width]);

  const animatedStyle = useAnimatedStyle(() => ({
    width: `${width.value}%`,
  }));

  const color = autoColor
    ? progresoSeguro >= 80
      ? theme.success
      : progresoSeguro >= 50
        ? theme.accent
        : theme.danger
    : theme.accent;

  return (
    <View style={styles.track}>
      <Animated.View
        style={[styles.fill, { backgroundColor: color }, animatedStyle]}
      />
    </View>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    track: {
      width: '100%',
      height: 10,
      overflow: 'hidden',
      borderRadius: Radius.pill,
      backgroundColor: theme.divider,
    },
    fill: {
      height: '100%',
      borderRadius: Radius.pill,
    },
  });