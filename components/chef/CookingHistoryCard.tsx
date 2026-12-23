import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppCard } from '@/components/ui/AppCard';
import { AppText } from '@/components/ui/AppText';
import { RECETAS } from '@/data/recetas';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';

type Props = {
  historial: string[];
};

export function CookingHistoryCard({ historial }: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <AppCard style={styles.card}>
      <AppText style={styles.title}>👨‍🍳 Mi historia con Chef Luna</AppText>
      <AppText style={styles.count}>🔥 {historial.length} recetas preparadas</AppText>

      {historial.length === 0 ? (
        <AppText style={styles.empty}>
          Todavía no has preparado una receta.{'\n'}
          Chef Luna está listo para comenzar contigo.
        </AppText>
      ) : (
        <View style={styles.list}>
          {historial
            .slice(-5)
            .reverse()
            .map((id, index) => {
              const receta = RECETAS.find((item) => item.id === id);
              return (
                <AppText key={`${id}-${index}`} style={styles.item}>
                  🍽 {receta?.titulo ?? id}
                </AppText>
              );
            })}
        </View>
      )}
    </AppCard>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    card: {
      marginTop: Spacing.lg,
      backgroundColor: theme.card,
      borderColor: theme.cardBorder,
      borderRadius: Radius.xl,
    },
    title: {
      color: theme.text,
      fontSize: 22,
      fontWeight: '900',
    },
    count: {
      marginTop: Spacing.md,
      color: theme.accent,
      fontWeight: '900',
      fontSize: 16,
    },
    empty: {
      marginTop: Spacing.md,
      color: theme.textMuted,
      lineHeight: 24,
    },
    list: {
      marginTop: Spacing.md,
      gap: 8,
    },
    item: {
      color: theme.text,
      fontSize: 16,
      fontWeight: '700',
    },
  });