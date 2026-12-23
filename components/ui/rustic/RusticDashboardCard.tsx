import { useMemo } from 'react';
import {
  StyleSheet,
  View,
  Pressable,
} from 'react-native';

import { AppText } from '../AppText';
import { BudgetDisplay } from '@/components/ui/BudgetDisplay';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';

type Props = {
  presupuesto: number;
  ingredientes: number;
  recetas: number;
  limite?: number;
  cambiarPresupuesto: (cantidad: number) => void;
};

export function RusticDashboardCard({
  presupuesto,
  ingredientes,
  recetas,
  limite = 300,
  cambiarPresupuesto,
}: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const porcentaje = Math.min(presupuesto / limite, 1);
  const gastado = Math.max(0, limite - presupuesto);

  return (
    <Pressable style={styles.card}>
      <View style={styles.mainRow}>
        <View style={styles.budgetBlock}>
          <AppText style={styles.label}>💰 Presupuesto semanal</AppText>

          <BudgetDisplay value={presupuesto} style={styles.amount} />

          <View style={styles.controls}>
            <Pressable
              style={styles.controlButton}
              onPress={() => cambiarPresupuesto(-20)}
            >
              <AppText style={styles.controlText}>−</AppText>
            </Pressable>

            <Pressable
              style={styles.controlButton}
              onPress={() => cambiarPresupuesto(20)}
            >
              <AppText style={styles.controlText}>+</AppText>
            </Pressable>
          </View>

          <AppText style={styles.limit}>
            Has gastado ${gastado} de ${limite}
          </AppText>
        </View>
      </View>

      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${porcentaje * 100}%` }]} />
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <AppText style={styles.statNumber}>{ingredientes}</AppText>
          <AppText style={styles.statLabel}>ingredientes</AppText>
        </View>

        <View style={styles.divider} />

        <View style={styles.statBox}>
          <AppText style={styles.statNumber}>{recetas}</AppText>
          <AppText style={styles.statLabel}>recetas listas</AppText>
        </View>
      </View>
    </Pressable>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    card: {
      marginTop: -34,
      marginBottom: 24,
      marginHorizontal: 8,
      padding: 18,
      borderRadius: 28,
      backgroundColor: theme.card,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: theme.cardBorder,
      shadowColor: '#000',
      shadowOpacity: 0.65,
      shadowRadius: 22,
      shadowOffset: { width: 0, height: 8 },
      elevation: 10,
    },
    mainRow: { flexDirection: 'row', alignItems: 'center' },
    coin: {
      width: 58,
      height: 58,
      borderRadius: 29,
      backgroundColor: theme.accent,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 12,
      borderWidth: 2,
      borderColor: theme.text,
    },
    coinText: {
      color: theme.primaryText,
      fontSize: 32,
      fontWeight: '900',
    },
    budgetBlock: { width: '100%' },
    label: {
      color: theme.accent,
      fontSize: 13,
      fontWeight: '900',
      letterSpacing: 1,
    },
    amount: {
      color: theme.text,
      fontSize: 42,
      fontWeight: '900',
      lineHeight: 48,
    },
    limit: {
      color: theme.textMuted,
      fontSize: 13,
      fontWeight: '600',
    },
    progressTrack: {
      height: 9,
      borderRadius: 99,
      backgroundColor: theme.divider,
      marginTop: 16,
      overflow: 'hidden',
    },
    progressFill: {
      height: '100%',
      borderRadius: 99,
      backgroundColor: theme.accent,
    },
    statsRow: {
      marginTop: 16,
      flexDirection: 'row',
      alignItems: 'center',
      borderTopWidth: 1,
      borderTopColor: theme.divider,
      paddingTop: 16,
    },
    statBox: { flex: 1, alignItems: 'center' },
    statNumber: {
      color: theme.text,
      fontSize: 34,
      fontWeight: '900',
    },
    statLabel: {
      color: theme.textMuted,
      fontSize: 13,
      fontWeight: '800',
      marginTop: 2,
    },
    divider: {
      width: 1,
      height: 44,
      backgroundColor: theme.divider,
    },
    controls: {
      flexDirection: 'row',
      gap: 12,
      marginTop: 12,
    },
    controlButton: {
      width: 64,
      height: 48,
      borderRadius: 24,
      backgroundColor: theme.accent + '33',
      borderWidth: 1,
      borderColor: theme.accent,
      alignItems: 'center',
      justifyContent: 'center',
      shadowColor: '#000',
      shadowOpacity: 0.35,
      shadowRadius: 8,
      shadowOffset: { width: 0, height: 4 },
      elevation: 6,
    },
    controlText: {
      color: theme.text,
      fontSize: 30,
      fontWeight: '900',
    },
  });