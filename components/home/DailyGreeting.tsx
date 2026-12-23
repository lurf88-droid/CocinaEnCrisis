import { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { Spacing } from '@/constants/theme';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';

const mensajes = [
  'Hoy es un buen día para cocinar algo rico.',
  'Tu cocina ya está lista.',
  'Con pocos ingredientes también salen grandes comidas.',
  'Veamos qué podemos preparar hoy.',
  'Bienvenido de nuevo a tu cocina.',
];

const mensaje = mensajes[new Date().getDate() % mensajes.length];

export function DailyGreeting() {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.container}>
      <AppText style={styles.day}>☀ Buenos días, Fernando</AppText>
      <AppText style={styles.title}>🏡 Mi Cocina</AppText>
      <AppText style={styles.subtitle}>{mensaje}</AppText>
    </View>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    container: {
      marginBottom: Spacing.xl,
    },
    day: {
      color: theme.accent,
      fontSize: 15,
      fontWeight: '700',
    },
    title: {
      color: theme.text,
      fontSize: 34,
      fontWeight: '900',
      marginTop: 6,
    },
    subtitle: {
      color: theme.textMuted,
      marginTop: 8,
      lineHeight: 24,
      fontSize: 16,
    },
  });