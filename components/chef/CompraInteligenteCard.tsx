import { useMemo } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';

type Props = {
  ingrediente: string;
  recetasDesbloqueadas: number;
  costo: number;
  razon: string;
  confianza: number;
  recetas?: string[];
  listaCompra?: string[];
  onAgregar: () => void;
};

export function CompraInteligenteCard({
  ingrediente,
  recetasDesbloqueadas,
  costo,
  razon,
  confianza,
  recetas = [],
  listaCompra = [],
  onAgregar,
}: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const yaEnLista = listaCompra.includes(ingrediente);

  return (
    <View style={styles.card}>
      <AppText style={styles.badge}>🔥 RECOMENDACIÓN DEL CHEF</AppText>
      <AppText style={styles.title}>🛒 Compra inteligente</AppText>
      <AppText style={styles.text}>
        Con una pequeña compra puedes ampliar mucho tus opciones de cocina:
      </AppText>

      <View style={styles.ingredientBox}>
        <AppText style={styles.ingrediente}>🌶 {ingrediente}</AppText>
        <AppText style={styles.unlockSmall}>🔥 +{recetasDesbloqueadas} recetas</AppText>
      </View>

      <View style={styles.info}>
        <AppText style={styles.item}>🔥 {recetasDesbloqueadas} recetas desbloqueadas</AppText>
        <AppText style={styles.item}>💰 Inversión aproximada ${costo}</AppText>
      </View>

      <View style={styles.confidenceBox}>
        <AppText style={styles.confidenceTitle}>👨‍🍳 Confianza del Chef</AppText>

        <View style={styles.progressBackground}>
          <View
            style={[
              styles.progressFill,
              { width: `${Math.min(confianza, 100)}%` },
            ]}
          />
        </View>

        <AppText style={styles.confidenceValue}>{Math.min(confianza, 100)}%</AppText>
        <AppText style={styles.confidenceHint}>✓ {recetasDesbloqueadas} recetas desbloqueadas</AppText>
        <AppText style={styles.confidenceHint}>✓ Compra económica para ampliar opciones</AppText>
      </View>

      <View style={styles.reasonBox}>
        <AppText style={styles.reason}>{razon}</AppText>
      </View>

      {recetas.length > 0 && (
        <>
          <View style={styles.unlockRecipes}>
            <AppText style={styles.unlockTitle}>🔥 Con esta compra desbloqueas:</AppText>
            {recetas.map((receta, index) => (
              <View key={index} style={styles.recipeUnlockItem}>
                <AppText style={styles.recipeUnlockText}>🍳 {receta}</AppText>
              </View>
            ))}
          </View>

          <View style={styles.chefAnalysis}>
            <AppText style={styles.analysisTitle}>🧠 Análisis del Chef</AppText>
            <AppText style={styles.analysisText}>✓ Desbloquea {recetasDesbloqueadas} recetas nuevas</AppText>
            <AppText style={styles.analysisText}>✓ Tiene un costo accesible (${costo})</AppText>
            <AppText style={styles.analysisText}>✓ Mejora tus opciones de cocina</AppText>
          </View>
        </>
      )}

      <TouchableOpacity style={styles.button} onPress={onAgregar}>
        <AppText style={styles.buttonText}>
          {yaEnLista ? '✅ En mi lista de compra' : '🔥 Desbloquear recetas'}
        </AppText>
      </TouchableOpacity>
    </View>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    card: {
      backgroundColor: theme.card,
      borderRadius: 20,
      padding: 18,
      marginTop: 20,
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    title: {
      color: theme.accent,
      fontSize: 20,
      fontWeight: '900',
    },
    text: {
      color: theme.text,
      marginTop: 8,
    },
    ingrediente: {
      color: theme.accent,
      fontSize: 24,
      fontWeight: '900',
      textTransform: 'capitalize',
    },
    info: { gap: 6 },
    item: {
      color: theme.text,
      fontWeight: '700',
    },
    reason: {
      color: theme.textMuted,
      marginTop: 12,
    },
    button: {
      marginTop: 16,
      backgroundColor: theme.accent,
      padding: 14,
      borderRadius: 30,
      alignItems: 'center',
    },
    buttonText: {
      color: theme.primaryText,
      fontWeight: '900',
    },
    badge: {
      color: theme.accent,
      fontSize: 12,
      fontWeight: '900',
      marginBottom: 8,
    },
    ingredientBox: {
      backgroundColor: theme.inputBg,
      borderRadius: 16,
      paddingVertical: 10,
      paddingHorizontal: 18,
      marginVertical: 12,
      alignSelf: 'flex-start',
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    reasonBox: {
      backgroundColor: theme.inputBg,
      padding: 12,
      borderRadius: 14,
      marginTop: 12,
    },
    confidenceBox: {
      marginTop: 16,
      backgroundColor: theme.accent + '14',
      padding: 12,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    confidenceTitle: {
      color: theme.accent,
      fontWeight: '900',
      marginBottom: 10,
    },
    progressBackground: {
      height: 12,
      backgroundColor: theme.divider,
      borderRadius: 20,
      overflow: 'hidden',
    },
    progressFill: {
      height: '100%',
      backgroundColor: theme.success,
      borderRadius: 20,
    },
    confidenceValue: {
      color: theme.text,
      fontWeight: '900',
      marginTop: 8,
      textAlign: 'right',
    },
    unlockSmall: {
      marginTop: 4,
      color: theme.accent,
      fontSize: 13,
      fontWeight: '900',
    },
    confidenceHint: {
      marginTop: 4,
      color: theme.text,
      fontSize: 12,
      fontWeight: '700',
    },
    unlockRecipes: {
      marginTop: 16,
      padding: 12,
      borderRadius: 16,
      backgroundColor: theme.inputBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    unlockTitle: {
      color: theme.accent,
      fontWeight: '900',
      fontSize: 14,
      marginBottom: 10,
    },
    recipeUnlockItem: {
      marginTop: 6,
      paddingVertical: 8,
      paddingHorizontal: 10,
      borderRadius: 12,
      backgroundColor: theme.card,
    },
    recipeUnlockText: {
      color: theme.text,
      fontWeight: '700',
      fontSize: 13,
    },
    chefAnalysis: {
      marginTop: 16,
      padding: 14,
      borderRadius: 16,
      backgroundColor: theme.inputBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    analysisTitle: {
      color: theme.accent,
      fontSize: 15,
      fontWeight: '900',
      marginBottom: 10,
    },
    analysisText: {
      color: theme.text,
      fontSize: 13,
      fontWeight: '700',
      marginTop: 6,
    },
  });