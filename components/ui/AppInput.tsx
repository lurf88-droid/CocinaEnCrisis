import { useMemo } from 'react';
import { TextInput, StyleSheet, type TextInputProps } from 'react-native';

import { Spacing } from '@/constants/theme';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';

type Props = Omit<TextInputProps, 'style'> & {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onSubmitEditing?: () => void;
  keyboardType?: 'default' | 'numeric';
};

export function AppInput({
  value,
  onChangeText,
  placeholder,
  onSubmitEditing,
  keyboardType = 'default',
  ...rest
}: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={theme.textMuted}
      keyboardType={keyboardType}
      onSubmitEditing={onSubmitEditing}
      style={styles.input}
      {...rest}
    />
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    input: {
      backgroundColor: theme.inputBg,
      color: theme.text,
      paddingHorizontal: 20,
      paddingVertical: 16,
      borderRadius: 22,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      fontSize: 16,
      fontWeight: '700',
      marginTop: Spacing.md,
    },
  });