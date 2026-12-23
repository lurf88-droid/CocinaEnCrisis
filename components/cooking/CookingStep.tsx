import React, { useMemo, useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';

import type { PasoReceta } from '@/types/receta';
import { AppText } from '@/components/ui/AppText';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';

type Props = {
  titulo: string;
  paso: PasoReceta | string;
  numero: number;
  total: number;
  puedeAvanzar: boolean;
  puedeRetroceder: boolean;
  onNext: () => void;
  onPrev: () => void;
};

export function CookingStep({
  titulo,
  paso,
  numero,
  total,
  puedeAvanzar,
  puedeRetroceder,
  onNext,
  onPrev,
}: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const progreso = total === 0 ? 0 : Math.round((numero / total) * 100);
  const esPasoCompleto = typeof paso !== 'string';
  const tituloPaso = esPasoCompleto ? paso.titulo : `Paso ${numero}`;
  const descripcionPaso = esPasoCompleto ? paso.descripcion : paso;
  const esUltimoPaso = numero >= total;

  const [procesando, setProcesando] = useState(false);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.headerIcon}>
          <MaterialCommunityIcons name="silverware-fork-knife" size={23} color={theme.accent} />
        </View>
        <View style={styles.headerContent}>
          <AppText style={styles.kicker}>MODO COCINA</AppText>
          <AppText numberOfLines={1} style={styles.recipeTitle}>{titulo}</AppText>
        </View>
        <View style={styles.stepBadge}>
          <AppText style={styles.stepBadgeValue}>{numero}</AppText>
          <AppText style={styles.stepBadgeLabel}>DE {total}</AppText>
        </View>
      </View>

      <View style={styles.progressSection}>
        <View style={styles.progressTop}>
          <AppText style={styles.progressLabel}>PROGRESO DE PREPARACIÓN</AppText>
          <AppText style={styles.progressPercent}>{progreso}%</AppText>
        </View>
        <View style={styles.progressBackground}>
          <View style={[styles.progressFill, { width: `${progreso}%` }]} />
        </View>
      </View>

      <View style={styles.stepBox}>
        <AppText style={styles.stepEyebrow}>PASO {numero}</AppText>
        <AppText style={styles.stepTitle}>{tituloPaso}</AppText>
        <AppText style={styles.stepDescription}>{descripcionPaso}</AppText>

        {esPasoCompleto && paso.tiempo && (
          <View style={styles.timeCard}>
            <View style={styles.timeIcon}>
              <MaterialCommunityIcons name="clock-outline" size={19} color={theme.success} />
            </View>
            <View style={styles.timeContent}>
              <AppText style={styles.timeLabel}>TIEMPO APROXIMADO</AppText>
              <AppText style={styles.timeValue}>{paso.tiempo}</AppText>
            </View>
          </View>
        )}
      </View>

      {esPasoCompleto && paso.señalCorrecta && (
        <View style={styles.signalBox}>
          <View style={styles.boxHeader}>
            <View style={styles.signalIcon}>
              <MaterialCommunityIcons name="check-circle-outline" size={21} color={theme.success} />
            </View>
            <View style={styles.boxHeaderContent}>
              <AppText style={styles.signalEyebrow}>SEÑAL DE ÉXITO</AppText>
              <AppText style={styles.boxTitle}>Así sabes que vas bien</AppText>
            </View>
          </View>
          <AppText style={styles.boxText}>{paso.señalCorrecta}</AppText>
        </View>
      )}

      {esPasoCompleto && paso.consejo && (
        <View style={styles.tipBox}>
          <View style={styles.boxHeader}>
            <View style={styles.tipIcon}>
              <MaterialCommunityIcons name="lightbulb-outline" size={21} color={theme.accent} />
            </View>
            <View style={styles.boxHeaderContent}>
              <AppText style={styles.tipEyebrow}>CONSEJO CHEF LUNA</AppText>
              <AppText style={styles.boxTitle}>Un detalle que ayuda</AppText>
            </View>
          </View>
          <AppText style={styles.boxText}>{paso.consejo}</AppText>
        </View>
      )}

      {esPasoCompleto && paso.porQue && (
        <View style={styles.whyBox}>
          <View style={styles.boxHeader}>
            <View style={styles.whyIcon}>
              <MaterialCommunityIcons name="information-outline" size={21} color={theme.accent} />
            </View>
            <View style={styles.boxHeaderContent}>
              <AppText style={styles.whyEyebrow}>APRENDE LA TÉCNICA</AppText>
              <AppText style={styles.boxTitle}>¿Por qué hacemos esto?</AppText>
            </View>
          </View>
          <AppText style={styles.boxText}>{paso.porQue}</AppText>
        </View>
      )}

      {esPasoCompleto && paso.errorEvitar && (
        <View style={styles.errorBox}>
          <View style={styles.boxHeader}>
            <View style={styles.errorIcon}>
              <MaterialCommunityIcons name="alert-outline" size={22} color={theme.danger} />
            </View>
            <View style={styles.boxHeaderContent}>
              <AppText style={styles.errorEyebrow}>EVITA ESTE ERROR</AppText>
              <AppText style={styles.boxTitle}>Antes de continuar</AppText>
            </View>
          </View>
          <AppText style={styles.errorText}>{paso.errorEvitar}</AppText>
        </View>
      )}

      <View style={styles.navigation}>
        <TouchableOpacity
          activeOpacity={puedeRetroceder ? 0.82 : 1}
          disabled={!puedeRetroceder}
          onPress={onPrev}
          style={[styles.prevButton, !puedeRetroceder && styles.prevButtonDisabled]}
        >
          <MaterialCommunityIcons
            name="arrow-left"
            size={19}
            color={puedeRetroceder ? theme.text : theme.textMuted}
          />
          <AppText style={[styles.prevButtonText, !puedeRetroceder && styles.prevButtonTextDisabled]}>
            Anterior
          </AppText>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={procesando ? 1 : 0.85}
          disabled={procesando}
          onPress={async () => {
            if (procesando) return;
            setProcesando(true);
            try {
              await Promise.resolve(onNext());
            } finally {
              setProcesando(false);
            }
          }}
          style={[
            styles.nextButton,
            esUltimoPaso && styles.finishButton,
            procesando && { opacity: 0.7 },
          ]}
        >
          <MaterialCommunityIcons
            name={esUltimoPaso ? 'flag-checkered' : 'arrow-right'}
            size={20}
            color={theme.primaryText}
          />
          <AppText style={styles.nextButtonText}>
            {procesando ? 'Procesando...' : esUltimoPaso ? 'Terminé mi receta' : 'Siguiente paso'}
          </AppText>
        </TouchableOpacity>
      </View>

      <View style={styles.footerHint}>
        <MaterialCommunityIcons
          name={esUltimoPaso ? 'chef-hat' : 'check-circle-outline'}
          size={16}
          color={theme.textMuted}
        />
        <AppText style={styles.footerHintText}>
          {esUltimoPaso
            ? 'Confirma cuando tu platillo esté terminado.'
            : 'Avanza cuando hayas completado esta instrucción.'}
        </AppText>
      </View>
    </View>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    card: {
      backgroundColor: theme.card,
      borderRadius: 26,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 18,
      shadowColor: '#000',
      shadowOpacity: 0.28,
      shadowRadius: 16,
      shadowOffset: { width: 0, height: 8 },
      elevation: 7,
    },
    header: { flexDirection: 'row', alignItems: 'center' },
    headerIcon: {
      width: 46,
      height: 46,
      borderRadius: 15,
      backgroundColor: theme.inputBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 11,
    },
    headerContent: { flex: 1 },
    kicker: { color: theme.accent, fontWeight: '900', fontSize: 8, letterSpacing: 1.5 },
    recipeTitle: { color: theme.text, fontSize: 13, fontWeight: '800', marginTop: 3 },
    stepBadge: {
      minWidth: 48,
      height: 48,
      borderRadius: 15,
      backgroundColor: theme.inputBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      alignItems: 'center',
      justifyContent: 'center',
    },
    stepBadgeValue: { color: theme.accent, fontSize: 17, fontWeight: '900' },
    stepBadgeLabel: { color: theme.textMuted, fontSize: 6, fontWeight: '900', letterSpacing: 0.7 },
    progressSection: { marginTop: 18 },
    progressTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    progressLabel: { color: theme.textMuted, fontSize: 7, fontWeight: '900', letterSpacing: 1.2 },
    progressPercent: { color: theme.accent, fontSize: 12, fontWeight: '900' },
    progressBackground: {
      marginTop: 8,
      height: 7,
      backgroundColor: theme.divider,
      borderRadius: Radius.pill,
      overflow: 'hidden',
    },
    progressFill: { height: '100%', backgroundColor: theme.accent, borderRadius: Radius.pill },
    stepBox: {
      marginTop: 20,
      backgroundColor: theme.inputBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      borderRadius: 22,
      padding: 18,
    },
    stepEyebrow: { color: theme.accent, fontSize: 8, fontWeight: '900', letterSpacing: 1.5 },
    stepTitle: { color: theme.text, fontSize: 23, lineHeight: 29, fontWeight: '900', marginTop: 5 },
    stepDescription: { color: theme.text, lineHeight: 30, fontSize: 19, fontWeight: '700', marginTop: 16 },
    timeCard: {
      marginTop: 18,
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.success + '22',
      borderRadius: 15,
      borderWidth: 1,
      borderColor: theme.success + '66',
      padding: 11,
    },
    timeIcon: {
      width: 38,
      height: 38,
      borderRadius: 12,
      backgroundColor: theme.success + '33',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 10,
    },
    timeContent: { flex: 1 },
    timeLabel: { color: theme.success, fontSize: 7, fontWeight: '900', letterSpacing: 1.2 },
    timeValue: { color: theme.text, fontSize: 14, fontWeight: '900', marginTop: 2 },
    boxHeader: { flexDirection: 'row', alignItems: 'center' },
    boxHeaderContent: { flex: 1 },
    boxTitle: { color: theme.text, fontSize: 15, fontWeight: '900', marginTop: 2 },
    boxText: { color: theme.text, fontSize: 13, lineHeight: 20, marginTop: 12 },
    signalBox: {
      marginTop: 13,
      backgroundColor: theme.card,
      borderRadius: 19,
      padding: 15,
      borderWidth: 1,
      borderColor: theme.success,
    },
    signalIcon: {
      width: 40,
      height: 40,
      borderRadius: 13,
      backgroundColor: theme.success + '33',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 10,
    },
    signalEyebrow: { color: theme.success, fontSize: 7, fontWeight: '900', letterSpacing: 1.2 },
    tipBox: {
      marginTop: 13,
      backgroundColor: theme.card,
      borderRadius: 19,
      padding: 15,
      borderWidth: 1,
      borderColor: theme.accent,
    },
    tipIcon: {
      width: 40,
      height: 40,
      borderRadius: 13,
      backgroundColor: theme.accent + '33',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 10,
    },
    tipEyebrow: { color: theme.accent, fontSize: 7, fontWeight: '900', letterSpacing: 1.2 },
    whyBox: {
      marginTop: 13,
      backgroundColor: theme.card,
      borderRadius: 19,
      padding: 15,
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    whyIcon: {
      width: 40,
      height: 40,
      borderRadius: 13,
      backgroundColor: theme.iconBg,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 10,
    },
    whyEyebrow: { color: theme.accent, fontSize: 7, fontWeight: '900', letterSpacing: 1.2 },
    errorBox: {
      marginTop: 13,
      backgroundColor: theme.card,
      borderRadius: 19,
      padding: 15,
      borderWidth: 1,
      borderColor: theme.danger,
    },
    errorIcon: {
      width: 40,
      height: 40,
      borderRadius: 13,
      backgroundColor: theme.danger + '33',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 10,
    },
    errorEyebrow: { color: theme.danger, fontSize: 7, fontWeight: '900', letterSpacing: 1.2 },
    errorText: { color: theme.text, fontSize: 13, lineHeight: 20, fontWeight: '700', marginTop: 12 },
    navigation: { flexDirection: 'row', gap: 10, marginTop: 20 },
    prevButton: {
      minHeight: 52,
      paddingHorizontal: 16,
      borderRadius: 17,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      backgroundColor: theme.inputBg,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 7,
    },
    prevButtonDisabled: {
      backgroundColor: theme.inputBg,
      borderColor: theme.divider,
      opacity: 0.6,
    },
    prevButtonText: { color: theme.text, fontSize: 11, fontWeight: '900' },
    prevButtonTextDisabled: { color: theme.textMuted },
    nextButton: {
      flex: 1,
      minHeight: 52,
      borderRadius: 17,
      backgroundColor: theme.accent,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      paddingHorizontal: 14,
    },
    finishButton: { backgroundColor: theme.success },
    nextButtonText: { color: theme.primaryText, fontSize: 12, fontWeight: '900' },
    footerHint: {
      marginTop: 13,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
    },
    footerHintText: {
      color: theme.textMuted,
      fontSize: 9,
      fontWeight: '700',
      textAlign: 'center',
    },
  });