// components/menu/WowSemanaCard.tsx
import { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import { Sparkles, Banknote, TrendingDown } from 'lucide-react-native';

import { AppText } from '@/components/ui/AppText';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import { formatearPrecio } from '@/data/recetas';
import type { SemanaProData } from '@/context/SemanaProContext';

type Props = {
  semana: SemanaProData;
  ahorroAcumulado: number;
  confirmada?: boolean;
};

export function WowSemanaCard({ semana, ahorroAcumulado, confirmada }: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.iconWrap}>
          <Sparkles size={18} color={theme.primaryText} strokeWidth={2.5} />
        </View>
        <View style={{ flex: 1 }}>
          <AppText style={styles.eyebrow}>
            {confirmada ? 'SEMANA CONFIRMADA' : 'TU SEMANA ESTÁ LISTA'}
          </AppText>
          <AppText style={styles.title}>
            {semana.diasCount} días optimizados
          </AppText>
        </View>
      </View>

      {/* Número principal */}
      <View style={styles.primaryBlock}>
        <AppText style={styles.primaryLabel}>COSTO DE TU COMPRA</AppText>
        <AppText style={styles.primaryValue}>
          {formatearPrecio(semana.costoCompra)}
        </AppText>
      </View>

      {/* Desglose */}
      <View style={styles.breakdown}>
        <View style={styles.breakdownRow}>
          <AppText style={styles.breakdownLabel}>Valor real de la semana</AppText>
          <AppText style={styles.breakdownValue}>
            {formatearPrecio(semana.costoTotal)}
          </AppText>
        </View>
        <View style={styles.breakdownRow}>
          <View style={styles.breakdownLabelWrap}>
            <TrendingDown size={14} color={theme.success} strokeWidth={2.5} />
            <AppText style={styles.breakdownLabelSuccess}>
              Tu despensa aportó
            </AppText>
          </View>
          <AppText style={styles.breakdownValueSuccess}>
            −{formatearPrecio(semana.valorDespensa)}
          </AppText>
        </View>
      </View>

      {/* Ahorro acumulado */}
      {ahorroAcumulado > 0 && (
        <View style={styles.acumuladoWrap}>
          <Banknote size={16} color={theme.accent} strokeWidth={2.5} />
          <AppText style={styles.acumuladoText}>
            Llevas{' '}
            <AppText style={styles.acumuladoBold}>
              {formatearPrecio(ahorroAcumulado)}
            </AppText>{' '}
            ahorrados este año
          </AppText>
        </View>
      )}
    </View>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    card: {
      marginTop: 8,
      marginBottom: 18,
      backgroundColor: theme.card,
      borderRadius: 22,
      borderWidth: 1.5,
      borderColor: theme.accent,
      padding: 20,
    },
    header: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    iconWrap: {
      width: 40,
      height: 40,
      borderRadius: 13,
      backgroundColor: theme.accent,
      alignItems: 'center',
      justifyContent: 'center',
    },
    eyebrow: {
      color: theme.accent,
      fontSize: 9,
      fontWeight: '900',
      letterSpacing: 1.5,
    },
    title: {
      color: theme.text,
      fontSize: 17,
      fontWeight: '900',
      marginTop: 2,
    },
    primaryBlock: {
      marginTop: 18,
      alignItems: 'center',
      paddingVertical: 16,
      backgroundColor: theme.iconBg,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    primaryLabel: {
      color: theme.textMuted,
      fontSize: 8,
      fontWeight: '900',
      letterSpacing: 1.5,
    },
    primaryValue: {
      color: theme.accent,
      fontSize: 34,
      fontWeight: '900',
      marginTop: 4,
    },
    breakdown: {
      marginTop: 14,
      gap: 8,
    },
    breakdownRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    breakdownLabelWrap: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
    },
    breakdownLabel: {
      color: theme.textMuted,
      fontSize: 12,
      fontWeight: '700',
    },
    breakdownLabelSuccess: {
      color: theme.success,
      fontSize: 12,
      fontWeight: '800',
    },
    breakdownValue: {
      color: theme.text,
      fontSize: 14,
      fontWeight: '900',
    },
    breakdownValueSuccess: {
      color: theme.success,
      fontSize: 14,
      fontWeight: '900',
    },
    acumuladoWrap: {
      marginTop: 14,
      paddingTop: 14,
      borderTopWidth: 1,
      borderTopColor: theme.divider,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    acumuladoText: {
      color: theme.textMuted,
      fontSize: 12,
      fontWeight: '700',
      flex: 1,
    },
    acumuladoBold: {
      color: theme.accent,
      fontWeight: '900',
    },
  });