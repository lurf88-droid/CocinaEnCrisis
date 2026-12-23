import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import type { PasoReceta } from '@/types/receta';

type Props = {
  paso: PasoReceta;
  total: number;
};

export function CookingStepCard({ paso, total }: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.card}>
      <AppText style={styles.counter}>Paso {paso.numero} de {total}</AppText>
      <AppText style={styles.title}>{paso.titulo}</AppText>
      <AppText style={styles.description}>{paso.descripcion}</AppText>

      {paso.tiempo && <AppText style={styles.time}>⏱ {paso.tiempo}</AppText>}

      {paso.consejo && (
        <View style={styles.tipBox}>
          <AppText style={styles.tip}>💡 Consejo del Chef</AppText>
          <AppText style={styles.tipText}>{paso.consejo}</AppText>
        </View>
      )}

      {paso.porQue && (
        <View style={styles.whyBox}>
          <AppText style={styles.why}>👨‍🍳 ¿Por qué hacemos esto?</AppText>
          <AppText style={styles.whyText}>{paso.porQue}</AppText>
        </View>
      )}

      {paso.errorEvitar && (
        <View style={styles.errorBox}>
          <AppText style={styles.errorTitle}>⚠️ Evita este error</AppText>
          <AppText style={styles.errorText}>{paso.errorEvitar}</AppText>
        </View>
      )}

      {paso.señalCorrecta && (
        <View style={styles.successBox}>
          <AppText style={styles.successTitle}>👀 Señal de que vas bien</AppText>
          <AppText style={styles.successText}>{paso.señalCorrecta}</AppText>
        </View>
      )}

      {paso.rescate && (
        <View style={styles.rescueBox}>
          <AppText style={styles.rescueTitle}>🛟 ¿Algo salió mal? No entres en pánico</AppText>
          <AppText style={styles.rescueText}>{paso.rescate.solucion}</AppText>
        </View>
      )}
    </View>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    card: {
      backgroundColor: theme.card,
      padding: 20,
      borderRadius: 24,
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    counter: {
      color: theme.accent,
      fontWeight: '900',
      fontSize: 14,
    },
    title: {
      color: theme.text,
      fontSize: 24,
      fontWeight: '900',
      marginTop: 10,
    },
    description: {
      color: theme.text,
      fontSize: 16,
      lineHeight: 24,
      marginTop: 14,
    },
    time: {
      color: theme.success,
      fontWeight: '800',
      marginTop: 14,
    },
    tipBox: {
      marginTop: 18,
      padding: 14,
      borderRadius: 16,
      backgroundColor: theme.accent + '22',
    },
    tip: {
      color: theme.accent,
      fontWeight: '900',
    },
    tipText: {
      color: theme.text,
      marginTop: 6,
    },
    whyBox: {
      marginTop: 14,
      padding: 14,
      borderRadius: 16,
      backgroundColor: theme.success + '22',
    },
    why: {
      color: theme.success,
      fontWeight: '900',
    },
    whyText: {
      color: theme.text,
      marginTop: 6,
    },
    errorBox: {
      marginTop: 18,
      padding: 14,
      borderRadius: 16,
      backgroundColor: theme.card,
      borderWidth: 1,
      borderColor: theme.danger,
    },
    errorTitle: {
      color: theme.danger,
      fontWeight: '900',
      fontSize: 16,
    },
    errorText: {
      marginTop: 6,
      color: theme.text,
      fontSize: 15,
      lineHeight: 22,
    },
    successBox: {
      marginTop: 14,
      padding: 14,
      borderRadius: 16,
      backgroundColor: theme.card,
      borderWidth: 1,
      borderColor: theme.success,
    },
    successTitle: {
      color: theme.success,
      fontWeight: '900',
      fontSize: 16,
    },
    successText: {
      marginTop: 6,
      color: theme.text,
      fontSize: 15,
      lineHeight: 22,
    },
    rescueBox: {
      marginTop: 14,
      padding: 14,
      borderRadius: 16,
      backgroundColor: theme.card,
      borderWidth: 1,
      borderColor: theme.accent,
    },
    rescueTitle: {
      color: theme.accent,
      fontWeight: '900',
      fontSize: 16,
    },
    rescueText: {
      marginTop: 6,
      color: theme.text,
      fontSize: 15,
      lineHeight: 22,
    },
  });