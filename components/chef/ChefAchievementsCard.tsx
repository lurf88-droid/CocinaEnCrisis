import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppCard } from '@/components/ui/AppCard';
import { AppText } from '@/components/ui/AppText';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';

import { RECETAS } from '@/data/recetas';
import { Spacing } from '@/constants/theme';

type Props = {
  historial: string[];
};

export function ChefAchievementsCard({ historial }: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const recetas = historial
    .map((id) => RECETAS.find((receta) => receta.id === id))
    .filter(Boolean);

  const logros: string[] = [];

  if (recetas.length >= 1) {
    logros.push('🥚 Primera receta preparada');
  }

  if (recetas.length >= 5) {
    logros.push('🔥 Cocinero constante');
  }

  const economicas = recetas.filter((receta) => receta?.tipoComida === 'barata').length;
  if (economicas >= 3) {
    logros.push('💰 Maestro del ahorro');
  }

  const crisis = 0;
  if (crisis >= 3) {
    logros.push('🚨 Sobreviviente de cocina');
  }

  const familia = recetas.filter((receta) => receta?.tipoComida === 'familia').length;
  if (familia >= 3) {
    logros.push('❤️ Cocina para compartir');
  }

  return (
    <AppCard style={styles.card}>
      <AppText style={styles.title}>🏆 Logros Chef Luna</AppText>

      {logros.length === 0 ? (
        <AppText style={styles.empty}>
          Empieza cocinando tu primera receta.{'\n'}
          Chef Luna estará contigo.
        </AppText>
      ) : (
        <View style={styles.list}>
          {logros.map((logro, index) => (
            <AppText key={index} style={styles.item}>
              {logro}
            </AppText>
          ))}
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
    },
    title: {
      fontSize: 22,
      fontWeight: '900',
      color: theme.text,
    },
    list: {
      marginTop: Spacing.md,
      gap: 10,
    },
    item: {
      color: theme.text,
      fontSize: 16,
      fontWeight: '800',
    },
    empty: {
      marginTop: Spacing.md,
      color: theme.textMuted,
      lineHeight: 24,
    },
  });