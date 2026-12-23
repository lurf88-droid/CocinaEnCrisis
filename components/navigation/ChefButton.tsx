import { useEffect, useCallback, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  withDelay,
  cancelAnimation,
  Easing,
} from 'react-native-reanimated';

import { AppText } from '@/components/ui/AppText';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';

type Props = {
  onPress: () => void;
};

export function ChefButton({ onPress }: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const scale = useSharedValue(1);

  const startPulse = useCallback(() => {
    scale.value = withDelay(
      1500,
      withRepeat(
        withSequence(
          withTiming(1.08, {
            duration: 1200,
            easing: Easing.inOut(Easing.ease),
          }),
          withTiming(1, {
            duration: 1200,
            easing: Easing.inOut(Easing.ease),
          })
        ),
        -1,
        false
      )
    );
  }, []);

  useEffect(() => {
    startPulse();
    return () => cancelAnimation(scale);
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const onPressWithReset = useCallback(() => {
    cancelAnimation(scale);
    scale.value = withTiming(1, { duration: 150 });
    startPulse();
    onPress();
  }, [onPress, startPulse]);

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      <Pressable
        onPress={onPressWithReset}
        style={({ pressed }) => [
          styles.pressable,
          pressed && styles.pressed,
        ]}
      >
        <View style={styles.outerRing}>
          <View style={styles.circle}>
            <MaterialCommunityIcons
              name="chef-hat"
              size={31}
              color={theme.primaryText}
            />
          </View>
        </View>

        <View style={styles.labelBadge}>
          <AppText style={styles.label}>CHEF</AppText>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    container: {
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: -34,
      minWidth: 76,
    },
    pressable: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    outerRing: {
      width: 72,
      height: 72,
      borderRadius: 36,
      backgroundColor: theme.card,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      alignItems: 'center',
      justifyContent: 'center',
      shadowColor: '#000',
      shadowOpacity: 0.48,
      shadowRadius: 13,
      shadowOffset: { width: 0, height: 7 },
      elevation: 14,
    },
    circle: {
      width: 62,
      height: 62,
      borderRadius: 31,
      backgroundColor: theme.accent,
      borderWidth: 2,
      borderColor: theme.accent,
      alignItems: 'center',
      justifyContent: 'center',
      shadowColor: theme.accent,
      shadowOpacity: 0.26,
      shadowRadius: 10,
      shadowOffset: { width: 0, height: 2 },
      elevation: 8,
    },
    labelBadge: {
      minWidth: 45,
      height: 19,
      marginTop: -7,
      paddingHorizontal: 8,
      borderRadius: 999,
      backgroundColor: theme.inputBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      alignItems: 'center',
      justifyContent: 'center',
      elevation: 16,
    },
    label: {
      color: theme.accent,
      fontSize: 7,
      fontWeight: '900',
      letterSpacing: 1.3,
    },
    pressed: {
      transform: [{ scale: 0.93 }],
      opacity: 0.9,
    },
  });