import { useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { obtenerMensajeCompraChef } from '@/utils/chefMessages';
import { AppText } from '@/components/ui/AppText';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import { formatearPrecio } from '@/data/recetas';

type CompraSugerida = {
  ingrediente: string;
  cantidad: number;
  costo: number;
  razon: string;
};

type Props = {
  compra: CompraSugerida | null;
  onPress?: () => void;
};

export function ChefShoppingOpportunityCard({ compra, onPress }: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  if (!compra) {
    return null;
  }

  const mensajeCompra = obtenerMensajeCompraChef(
    compra.ingrediente,
    compra.cantidad,
    compra.costo,
  );

  return (
    <Pressable
      style={styles.card}
      onPress={() => {
        if (__DEV__) {
          console.log('🔥 CLICK COMPRA INTELIGENTE:', compra.ingrediente);
        }
        onPress?.();
      }}
    >
      <AppText style={styles.kicker}>
        🛒 COMPRA INTELIGENTE DE CHEF LUNA
      </AppText>

      <AppText style={styles.title}>Agrega:</AppText>

      <AppText style={styles.ingredient}>{compra.ingrediente}</AppText>

      <View style={styles.info}>
        <AppText style={styles.text}>🔥 Desbloquea nuevas recetas</AppText>
        <AppText style={styles.text}>
          💰 Costo aproximado {formatearPrecio(compra.costo)}
        </AppText>
      </View>

      {compra.razon ? (
        <AppText style={styles.reason}>👨‍🍳 {compra.razon}</AppText>
      ) : null}

      {mensajeCompra ? (
        <AppText style={styles.reason}>{mensajeCompra}</AppText>
      ) : null}

      <AppText style={styles.button}>Ver oportunidad →</AppText>
    </Pressable>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    card: {
      marginTop: 20,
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
      marginTop: 12,
      color: theme.text,
      fontSize: 16,
      fontWeight: '800',
    },
    ingredient: {
      marginTop: 8,
      color: theme.success,
      fontSize: 26,
      fontWeight: '900',
    },
    info: {
      marginTop: 16,
      gap: 8,
    },
    text: {
      color: theme.accent,
      fontSize: 15,
      fontWeight: '800',
    },
    reason: {
      marginTop: 14,
      color: theme.textMuted,
      fontSize: 14,
      lineHeight: 20,
    },
    button: {
      marginTop: 18,
      color: theme.success,
      fontSize: 15,
      fontWeight: '900',
    },
  });