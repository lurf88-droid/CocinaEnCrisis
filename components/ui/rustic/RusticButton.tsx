import { useMemo } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

import { AppText } from '@/components/ui/AppText';
import { Radius, Shadows, Spacing } from '@/constants/theme';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';

type Props = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function RusticButton({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
}: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.get() }],
  }));

  const handlePressIn = () => {
    if (disabled) return;
    scale.set(
      withSpring(0.97, {
        damping: 16,
        stiffness: 260,
      })
    );
  };

  const handlePressOut = () => {
    scale.set(
      withSpring(1, {
        damping: 16,
        stiffness: 260,
      })
    );
  };

  return (
    <AnimatedPressable
      disabled={disabled}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.button,
        variant === 'primary' ? styles.primary : styles.secondary,
        disabled && styles.disabled,
        animatedStyle,
      ]}
    >
      <AppText
        style={[
          styles.text,
          variant === 'primary' ? styles.primaryText : styles.secondaryText,
        ]}
      >
        {title}
      </AppText>
    </AnimatedPressable>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    button: {
      minHeight: 58,
      paddingVertical: Spacing.lg,
      paddingHorizontal: Spacing.xl,
      borderRadius: Radius.pill,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: Spacing.md,
      ...Shadows.card,
    },
    primary: {
      backgroundColor: theme.accent,
      borderWidth: 1,
      borderColor: theme.accent,
    },
    secondary: {
      backgroundColor: theme.card,
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    disabled: {
      opacity: 0.45,
    },
    text: {
      fontSize: 17,
      fontWeight: '900',
      letterSpacing: 0.5,
      textAlign: 'center',
    },
    primaryText: {
      color: theme.primaryText,
    },
    secondaryText: {
      color: theme.text,
    },
  });