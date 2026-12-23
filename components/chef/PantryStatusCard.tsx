import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { AppCard } from '@/components/ui/AppCard';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import { Radius, Spacing } from '@/constants/theme';

type Props = {
  porcentaje: number;
  recetasDisponibles: number;
  ingredientesDisponibles: number;
  ahorroEstimado: number;
};

function obtenerEstadoDespensa(porcentaje: number, theme: ThemeColors) {
  if (porcentaje >= 85) {
    return { etiqueta: 'Excelente', icono: '⭐', color: theme.success };
  }
  if (porcentaje >= 65) {
    return { etiqueta: 'Muy completa', icono: '🟢', color: theme.success };
  }
  if (porcentaje >= 40) {
    return { etiqueta: 'Funcional', icono: '🟡', color: theme.accent };
  }
  if (porcentaje >= 20) {
    return { etiqueta: 'Básica', icono: '🟠', color: theme.accent };
  }
  return { etiqueta: 'Necesita apoyo', icono: '🔴', color: theme.danger };
}

export function PantryStatusCard({
  porcentaje,
  recetasDisponibles,
  ingredientesDisponibles,
  ahorroEstimado,
}: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const porcentajeSeguro = Math.max(0, Math.min(porcentaje, 100));
  const estado = obtenerEstadoDespensa(porcentajeSeguro, theme);

  return (
    <AppCard style={styles.card}>
      <View style={styles.header}>
        <View>
          <AppText style={styles.kicker}>🥫 INTELIGENCIA DE DESPENSA</AppText>
          <AppText style={styles.title}>Estado de tu cocina</AppText>
        </View>

        <View style={[styles.statusBadge, { borderColor: estado.color }]}>
          <AppText style={[styles.statusText, { color: estado.color }]}>
            {estado.icono} {estado.etiqueta}
          </AppText>
        </View>
      </View>

      <View style={styles.scoreRow}>
        <AppText style={styles.score}>{porcentajeSeguro}%</AppText>
        <AppText style={styles.scoreDescription}>Cocina preparada</AppText>
      </View>

      <View style={styles.progressTrack}>
        <View
          style={[
            styles.progressFill,
            { width: `${porcentajeSeguro}%`, backgroundColor: estado.color },
          ]}
        />
      </View>
      <AppText style={styles.levelText}>
        {estado.etiqueta} para cocinar hoy 🔥
      </AppText>
      <AppText style={styles.explanation}>
        Chef Luna analizó tu despensa y encontró tus mejores oportunidades de cocina.
      </AppText>

      <View style={styles.metricsGrid}>
        <View style={styles.metricCard}>
          <AppText style={styles.metricIcon}>🍳</AppText>
          <AppText style={styles.metricValue}>{recetasDisponibles}</AppText>
          <AppText style={styles.metricLabel}>recetas listas</AppText>
        </View>

        <View style={styles.metricCard}>
          <AppText style={styles.metricIcon}>🥕</AppText>
          <AppText style={styles.metricValue}>{ingredientesDisponibles}</AppText>
          <AppText style={styles.metricLabel}>ingredientes</AppText>
        </View>

        <View style={styles.metricCard}>
          <AppText style={styles.metricIcon}>💰</AppText>
          <AppText style={styles.metricValue}>${Math.round(ahorroEstimado)}</AppText>
          <AppText style={styles.metricLabel}>ahorro potencial</AppText>
        </View>

        <View style={styles.metricCard}>
          <AppText style={styles.metricIcon}>🔥</AppText>
          <AppText style={styles.metricValue}>
            {porcentajeSeguro >= 65 ? 'Alta' : porcentajeSeguro >= 40 ? 'Media' : 'Baja'}
          </AppText>
          <AppText style={styles.metricLabel}>capacidad</AppText>
        </View>
      </View>

      <View style={styles.chefMessage}>
        <AppText style={styles.chefMessageTitle}>👨‍🍳 Consejo del Chef</AppText>
        <AppText style={styles.chefMessageText}>
          {porcentajeSeguro >= 80
            ? 'Tu despensa está en muy buen nivel. Aprovecha lo que ya tienes antes de comprar más.'
            : porcentajeSeguro >= 50
              ? 'Vas bien. Una compra estratégica puede darte muchas más opciones.'
              : 'No necesitas llenar toda la despensa. Empecemos con uno o dos ingredientes clave.'}
        </AppText>
      </View>
    </AppCard>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    card: {
      marginTop: Spacing.xl,
      padding: Spacing.xl,
      backgroundColor: theme.card,
      borderColor: theme.cardBorder,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      gap: Spacing.md,
    },
    kicker: {
      color: theme.accent,
      fontSize: 11,
      fontWeight: '900',
      letterSpacing: 1,
    },
    title: {
      marginTop: Spacing.xs,
      color: theme.text,
      fontSize: 24,
      fontWeight: '900',
    },
    statusBadge: {
      paddingHorizontal: Spacing.sm,
      paddingVertical: Spacing.xs,
      borderRadius: Radius.pill,
      borderWidth: 1,
      backgroundColor: theme.iconBg,
    },
    statusText: {
      fontSize: 11,
      fontWeight: '900',
    },
    scoreRow: {
      marginTop: Spacing.xl,
      flexDirection: 'row',
      alignItems: 'flex-end',
      gap: Spacing.sm,
    },
    score: {
      color: theme.text,
      fontSize: 42,
      fontWeight: '900',
      lineHeight: 46,
    },
    scoreDescription: {
      marginBottom: 5,
      color: theme.accent,
      fontSize: 13,
      fontWeight: '800',
    },
    progressTrack: {
      height: 14,
      marginTop: Spacing.md,
      borderRadius: Radius.pill,
      backgroundColor: theme.divider,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    progressFill: {
      height: '100%',
      borderRadius: Radius.pill,
    },
    explanation: {
      marginTop: Spacing.md,
      color: theme.textMuted,
      fontSize: 13,
      lineHeight: 20,
    },
    metricsGrid: {
      marginTop: Spacing.lg,
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: Spacing.sm,
    },
    metricCard: {
      width: '48%',
      padding: Spacing.sm,
      borderRadius: Radius.lg,
      backgroundColor: theme.inputBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    metricIcon: { fontSize: 21 },
    metricValue: {
      marginTop: Spacing.xs,
      color: theme.text,
      fontSize: 18,
      fontWeight: '900',
    },
    metricLabel: {
      marginTop: 2,
      color: theme.accent,
      fontSize: 10,
      fontWeight: '900',
      textTransform: 'uppercase',
    },
    chefMessage: {
      marginTop: Spacing.xl,
      padding: Spacing.lg,
      borderRadius: Radius.xl,
      backgroundColor: theme.inputBg,
      borderLeftWidth: 4,
      borderLeftColor: theme.accent,
    },
    chefMessageTitle: {
      color: theme.accent,
      fontSize: 14,
      fontWeight: '900',
    },
    chefMessageText: {
      marginTop: Spacing.sm,
      color: theme.text,
      fontSize: 14,
      lineHeight: 22,
    },
    levelText: {
      marginTop: Spacing.sm,
      color: theme.accent,
      fontSize: 14,
      fontWeight: '900',
    },
  });