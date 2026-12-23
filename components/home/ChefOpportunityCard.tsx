import { useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import { formatearTiempo } from '@/data/recetas';
import type { RecetaConCosto } from '@/types/receta';

type Props = {
  receta: RecetaConCosto;
  razones: string[];
  labelBoton: string;
  onPress: () => void;
};

export function ChefOpportunityCard({
  receta,
  razones,
  onPress,
  labelBoton,
}: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  if (!receta) {
    return null;
  }

  return (
    <View style={styles.card}>
      <AppText style={styles.kicker}>🧑‍🍳 OPORTUNIDAD CHEF LUNA</AppText>

      <AppText style={styles.title}>{receta.titulo}</AppText>

      <View style={styles.stats}>
        <AppText style={styles.stat}>
          💰 Costo aproximado: ${Math.round(receta.costoTotal)}
        </AppText>
        <AppText style={styles.stat}>
          ⏱ Tiempo: {formatearTiempo(receta.tiempoMinutos)}
        </AppText>
      </View>

      {razones.map((razon, index) => (
        <AppText key={index} style={styles.reason}>
          {razon}
        </AppText>
      ))}

      <Pressable
        onPress={() => {
          console.log('🔥 BOTÓN OPORTUNIDAD:', receta.titulo);
          onPress?.();
        }}
        style={styles.actionButton}
      >
        <AppText style={styles.button}>
          {labelBoton ?? '🛒 Ver oportunidad →'}
        </AppText>
      </Pressable>
    </View>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    card: {
      marginTop: 24,
      backgroundColor: theme.card,
      borderRadius: 28,
      padding: 20,
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    kicker: {
      color: theme.accent,
      fontSize: 11,
      fontWeight: '900',
      letterSpacing: 1,
    },
    title: {
      color: theme.text,
      fontSize: 24,
      fontWeight: '900',
      marginTop: 10,
    },
    stats: {
      marginTop: 16,
      gap: 8,
    },
    stat: {
      color: theme.accent,
      fontSize: 14,
      fontWeight: '800',
    },
    reason: {
      color: theme.textMuted,
      fontSize: 14,
      marginTop: 10,
      lineHeight: 20,
    },
    actionButton: {
      marginTop: 18,
      paddingVertical: 12,
      paddingHorizontal: 14,
      borderRadius: 14,
      backgroundColor: theme.success + '22',
      borderWidth: 1,
      borderColor: theme.success,
      alignSelf: 'flex-start',
    },
    button: {
      color: theme.success,
      fontSize: 15,
      fontWeight: '900',
    },
  });