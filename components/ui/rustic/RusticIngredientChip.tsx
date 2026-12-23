import { useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '../AppText';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';

type Props = {
  emoji: string;
  titulo: string;
  subtitulo?: string;
  onPress?: () => void;
  agregar?: boolean;
};

export function RusticIngredientChip({
  emoji,
  titulo,
  subtitulo,
  onPress,
  agregar = false,
}: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <Pressable onPress={onPress} style={[styles.card, agregar && styles.addCard]}>
      <View style={styles.iconContainer}>
        <AppText style={styles.icon}>{emoji}</AppText>
      </View>
      <AppText style={styles.title}>{titulo}</AppText>
      {subtitulo && <AppText style={styles.subtitle}>{subtitulo}</AppText>}
    </Pressable>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    card: {
      width: 92,
      height: 120,
      borderRadius: 20,
      backgroundColor: theme.card,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 12,
    },
    addCard: {
      borderStyle: 'dashed',
      borderColor: theme.accent,
    },
    iconContainer: {
      width: 52,
      height: 52,
      borderRadius: 26,
      backgroundColor: theme.iconBg,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 8,
    },
    icon: {
      fontSize: 28,
    },
    title: {
      color: theme.text,
      fontWeight: '800',
      textAlign: 'center',
      fontSize: 14,
    },
    subtitle: {
      color: theme.textMuted,
      fontSize: 11,
      marginTop: 2,
    },
  });