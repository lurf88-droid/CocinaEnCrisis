import { ReactNode, useMemo } from 'react';
import {
  Pressable,
  StyleSheet,
  StyleProp,
  ViewStyle,
} from 'react-native';

import { Radius, Spacing } from '@/constants/theme';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import { AppText } from './AppText';

type AppButtonVariant = 'primary' | 'secondary' | 'ghost' | 'rustic';
type AppButtonProps = {
  children: ReactNode;
  onPress: () => void;
  variant?: AppButtonVariant;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
};

export function AppButton({
  children,
  onPress,
  variant = 'primary',
  style,
  disabled = false,
}: AppButtonProps) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        pressed && styles.pressed,
        style,
        disabled && { opacity: 0.5 },
      ]}
    >
      <AppText
        variant="small"
        style={[
          styles.text,
          variant === 'secondary' && styles.secondaryText,
          variant === 'ghost' && styles.ghostText,
          variant === 'rustic' && styles.rusticText,
        ]}
      >
        {children}
      </AppText>
    </Pressable>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    base: {
      minHeight: 56,
      paddingHorizontal: Spacing.xl,
      borderRadius: Radius.pill,
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
    },
    primary: {
      backgroundColor: theme.accent,
      borderWidth: 1,
      borderColor: theme.accent,
      borderRadius: 28,
      minHeight: 58,
      shadowColor: '#000',
      shadowOpacity: 0.4,
      shadowRadius: 16,
      shadowOffset: { width: 0, height: 8 },
      elevation: 12,
    },
    secondary: {
      backgroundColor: theme.card,
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    ghost: {
      backgroundColor: 'transparent',
    },
    rustic: {
      backgroundColor: theme.accent,
      borderWidth: 1,
      borderColor: theme.accent,
      shadowColor: '#000',
      shadowOpacity: 0.25,
      shadowRadius: 8,
      shadowOffset: { width: 0, height: 4 },
      elevation: 5,
    },
    text: {
      color: theme.primaryText,
      fontWeight: '900',
      fontSize: 17,
      letterSpacing: 0.8,
    },
    secondaryText: {
      color: theme.text,
    },
    ghostText: {
      color: theme.accent,
    },
    rusticText: {
      color: theme.primaryText,
    },
    pressed: {
      opacity: 0.96,
      transform: [{ scale: 0.985 }],
    },
  });