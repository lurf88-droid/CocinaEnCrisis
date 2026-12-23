import React, { useMemo } from 'react';
import {
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { AppText } from '@/components/ui/AppText';
import { formatearTiempo } from '@/data/recetas';
import { ChefEngine } from '@/services/chef-engine';
import type { ChefMode } from '@/utils/chefMode';
import type { ResultadoBusqueda } from '@/types/receta';
import { Radius, Shadows, Spacing } from '@/constants/theme';
import { obtenerIngrediente } from '@/data/catalogo-ingredientes';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';

type CompraSugerida = {
  ingrediente: string;
  cantidad: number;
  recetasNuevas: string[];
  costo: number;
  razon: string;
  mensajeChef?: string;
};

type Props = {
  receta: ResultadoBusqueda;
  confianza: number;
  razones: string[];
  mensajeChef: string;
  modo: ChefMode;
  compraSugerida?: CompraSugerida | null;
  onPreparar: () => void;
  onCompraSugerida?: () => void;
};

export function ChefRecommendationCard({
  receta,
  confianza,
  razones,
  mensajeChef,
  modo,
  compraSugerida,
  onPreparar,
  onCompraSugerida,
}: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const confianzaSegura = Math.max(0, Math.min(confianza, 100));
  const razonesChef = razones.slice(0, 3);
  const personalidadChef = ChefEngine.personalidadChef(receta, modo);

  const estadoConfianza =
    confianzaSegura >= 85
      ? {
          label: 'Excelente opción',
          icon: 'check-decagram-outline' as const,
          color: theme.success,
        }
      : confianzaSegura >= 60
        ? {
            label: 'Buena opción',
            icon: 'chef-hat' as const,
            color: theme.accent,
          }
        : {
            label: 'Opción posible',
            icon: 'basket-outline' as const,
            color: theme.danger,
          };

  const nombreCompra = compraSugerida
    ? obtenerIngrediente(compraSugerida.ingrediente)?.nombre ??
      compraSugerida.ingrediente
    : '';

  return (
    <View style={styles.card}>
      {/* HERO */}
      <View style={styles.hero}>
        <Image
          source={receta.imagen}
          style={[StyleSheet.absoluteFill, styles.heroImage]}
          resizeMode="cover"
        />

        <View style={styles.overlay} />

        <View style={styles.heroContent}>
          <View style={styles.kickerBadge}>
            <MaterialCommunityIcons name="chef-hat" size={14} color={theme.accent} />
            <AppText style={styles.kicker}>CHEF LUNA ELIGIÓ ESTA</AppText>
          </View>

          <View style={styles.heroBottom}>
            <AppText style={styles.title}>{receta.titulo}</AppText>
            <AppText style={styles.heroDescription}>{personalidadChef}</AppText>
          </View>
        </View>
      </View>

      {/* CONTENT */}
      <View style={styles.content}>
        {/* CONFIDENCE */}
        <View style={styles.confidenceCard}>
          <View style={styles.confidenceTop}>
            <View>
              <AppText style={styles.sectionLabel}>COMPATIBILIDAD CON TU COCINA</AppText>
              <AppText style={styles.confidenceValue}>{Math.round(confianzaSegura)}%</AppText>
            </View>

            <View style={styles.confidenceStatus}>
              <MaterialCommunityIcons
                name={estadoConfianza.icon}
                size={17}
                color={estadoConfianza.color}
              />
              <AppText style={[styles.confidenceStatusText, { color: estadoConfianza.color }]}>
                {estadoConfianza.label}
              </AppText>
            </View>
          </View>

          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${confianzaSegura}%` }]} />
          </View>

          <AppText style={styles.confidenceCaption}>
            Chef Luna comparó lo que tienes con lo que necesita esta receta.
          </AppText>
        </View>

        {/* METRICS */}
        <View style={styles.statsRow}>
          <Stat icon="cash" value={`$${Math.round(receta.costoTotal)}`} label="Valor receta" accent={theme.success} styles={styles} />
          <View style={styles.statDivider} />
          <Stat icon="clock-outline" value={formatearTiempo(receta.tiempoMinutos)} label="Tiempo" accent={theme.accent} styles={styles} />
          <View style={styles.statDivider} />
          <Stat icon="account-group-outline" value={`${receta.porciones}`} label="Porciones" accent={theme.accent} styles={styles} />
        </View>

        {/* CHEF MESSAGE */}
        {mensajeChef ? (
          <View style={styles.chefMessage}>
            <View style={styles.chefMessageHeader}>
              <View style={styles.chefMessageIcon}>
                <MaterialCommunityIcons name="chef-hat" size={19} color={theme.accent} />
              </View>
              <View style={styles.chefMessageIdentity}>
                <AppText style={styles.chefMessageEyebrow}>CHEF LUNA</AppText>
                <AppText style={styles.chefMessageTitle}>Mi lectura de esta receta</AppText>
              </View>
            </View>
            <AppText style={styles.chefMessageText}>{mensajeChef}</AppText>
          </View>
        ) : null}

        {/* REASONS */}
        {razonesChef.length > 0 && (
          <View style={styles.reasonsCard}>
            <AppText style={styles.reasonsEyebrow}>POR QUÉ LA ELEGÍ</AppText>
            <AppText style={styles.reasonsTitle}>Lo que juega a tu favor</AppText>

            <View style={styles.reasonsList}>
              {razonesChef.map((razon, index) => (
                <View key={`${razon}-${index}`} style={styles.reasonRow}>
                  <View style={styles.checkCircle}>
                    <MaterialCommunityIcons name="check" size={13} color={theme.primaryText} />
                  </View>
                  <AppText style={styles.reasonText}>{razon}</AppText>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* PURCHASE OPPORTUNITY */}
        {compraSugerida && (
          <View style={styles.purchaseCard}>
            <View style={styles.purchaseHeader}>
              <View style={styles.purchaseHeaderLeft}>
                <View style={styles.purchaseIcon}>
                  <MaterialCommunityIcons name="cart-plus" size={20} color={theme.accent} />
                </View>
                <View style={styles.purchaseHeaderText}>
                  <AppText style={styles.purchaseKicker}>COMPRA ESTRATÉGICA</AppText>
                  <AppText style={styles.purchaseIngredient}>{nombreCompra}</AppText>
                </View>
              </View>

              <View style={styles.unlockBadge}>
                <AppText style={styles.unlockNumber}>+{compraSugerida.cantidad}</AppText>
                <AppText style={styles.unlockLabel}>
                  {compraSugerida.cantidad === 1 ? 'RECETA' : 'RECETAS'}
                </AppText>
              </View>
            </View>

            <AppText style={styles.purchaseReason}>
              {compraSugerida.mensajeChef ?? compraSugerida.razon}
            </AppText>

            {compraSugerida.recetasNuevas.length > 0 && (
              <View style={styles.unlockList}>
                <AppText style={styles.unlockListLabel}>DESBLOQUEAS</AppText>
                {compraSugerida.recetasNuevas.slice(0, 3).map((item, index) => (
                  <View key={`${item}-${index}`} style={styles.unlockItem}>
                    <MaterialCommunityIcons name="silverware-fork-knife" size={14} color={theme.accent} />
                    <AppText numberOfLines={1} style={styles.unlockItemText}>{item}</AppText>
                  </View>
                ))}
              </View>
            )}

            <View style={styles.purchaseFooter}>
              <View>
                <AppText style={styles.purchaseCostLabel}>COSTO APROXIMADO</AppText>
                <AppText style={styles.purchaseCost}>${Math.round(compraSugerida.costo)}</AppText>
              </View>

              {onCompraSugerida && (
                <TouchableOpacity
                  activeOpacity={0.84}
                  style={styles.purchaseButton}
                  onPress={onCompraSugerida}
                >
                  <AppText style={styles.purchaseButtonText}>Agregar</AppText>
                  <MaterialCommunityIcons name="cart-plus" size={16} color={theme.primaryText} />
                </TouchableOpacity>
              )}
            </View>
          </View>
        )}

        {/* PRIMARY CTA */}
        <TouchableOpacity
          activeOpacity={0.86}
          style={styles.prepareButton}
          onPress={onPreparar}
        >
          <View style={styles.prepareIcon}>
            <MaterialCommunityIcons name="chef-hat" size={21} color={theme.primaryText} />
          </View>
          <View style={styles.prepareContent}>
            <AppText style={styles.prepareEyebrow}>COCINA GUIADA</AppText>
            <AppText style={styles.prepareTitle}>Preparar con Chef Luna</AppText>
          </View>
          <MaterialCommunityIcons name="arrow-right" size={20} color={theme.primaryText} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

function Stat({
  icon,
  value,
  label,
  accent,
  styles,
}: {
  icon: React.ComponentProps<typeof MaterialCommunityIcons>['name'];
  value: string;
  label: string;
  accent: string;
  styles: ReturnType<typeof createStyles>;
}) {
  return (
    <View style={styles.stat}>
      <MaterialCommunityIcons name={icon} size={18} color={accent} />
      <AppText style={styles.statValue}>{value}</AppText>
      <AppText style={styles.statLabel}>{label}</AppText>
    </View>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    card: {
      marginTop: Spacing.sm,
      backgroundColor: theme.card,
      borderRadius: 27,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      overflow: 'hidden',
      ...Shadows.card,
    },
    hero: {
      height: 240,
      justifyContent: 'flex-end',
      position: 'relative',
    },
    heroImage: {
      borderTopLeftRadius: 26,
      borderTopRightRadius: 26,
      width: '100%',
      height: '100%',
    },
    overlay: {
      ...StyleSheet.absoluteFill,
      backgroundColor: 'rgba(15, 8, 5, 0.38)',
    },
    heroContent: {
      flex: 1,
      justifyContent: 'space-between',
      padding: 18,
    },
    kickerBadge: {
      alignSelf: 'flex-start',
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      paddingHorizontal: 10,
      paddingVertical: 7,
      borderRadius: Radius.pill,
      backgroundColor: 'rgba(15,10,8,0.78)',
      borderWidth: 1,
      borderColor: theme.accent,
    },
    kicker: {
      color: theme.accent,
      fontSize: 7,
      fontWeight: '900',
      letterSpacing: 1.2,
    },
    heroBottom: { marginTop: 'auto' },
    title: {
      color: '#FFFFFF',
      fontSize: 28,
      fontWeight: '900',
      lineHeight: 34,
      textShadowColor: 'rgba(0, 0, 0, 0.95)',
      textShadowOffset: { width: 2, height: 2 },
      textShadowRadius: 6,
    },
    heroDescription: {
      marginTop: 8,
      color: 'rgba(255,255,255,0.85)',
      fontSize: 13,
      lineHeight: 20,
      fontWeight: '700',
      textShadowColor: 'rgba(0, 0, 0, 0.95)',
      textShadowOffset: { width: 1, height: 1 },
      textShadowRadius: 4,
    },
    content: { padding: 17, gap: 13 },
    confidenceCard: {
      backgroundColor: theme.inputBg,
      borderRadius: 18,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 14,
    },
    confidenceTop: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    sectionLabel: {
      color: theme.textMuted,
      fontSize: 7,
      fontWeight: '900',
      letterSpacing: 1.2,
    },
    confidenceValue: {
      color: theme.text,
      fontSize: 30,
      fontWeight: '900',
      marginTop: 2,
    },
    confidenceStatus: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
      backgroundColor: theme.card,
      paddingHorizontal: 9,
      paddingVertical: 7,
      borderRadius: 999,
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    confidenceStatusText: { fontSize: 8, fontWeight: '900' },
    progressTrack: {
      marginTop: 11,
      height: 7,
      borderRadius: 999,
      overflow: 'hidden',
      backgroundColor: theme.divider,
    },
    progressFill: {
      height: '100%',
      backgroundColor: theme.success,
      borderRadius: 999,
    },
    confidenceCaption: {
      color: theme.textMuted,
      fontSize: 9,
      lineHeight: 14,
      marginTop: 8,
    },
    statsRow: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.inputBg,
      minHeight: 79,
      borderRadius: 17,
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    stat: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    statValue: { color: theme.text, fontSize: 12, fontWeight: '900', marginTop: 4 },
    statLabel: {
      color: theme.textMuted,
      fontSize: 7,
      fontWeight: '900',
      textTransform: 'uppercase',
      marginTop: 2,
    },
    statDivider: { width: 1, height: 40, backgroundColor: theme.divider },
    chefMessage: {
      backgroundColor: theme.iconBg,
      borderRadius: 18,
      borderWidth: 1,
      borderColor: theme.accent + '55',
      padding: 14,
    },
    chefMessageHeader: { flexDirection: 'row', alignItems: 'center' },
    chefMessageIcon: {
      width: 38,
      height: 38,
      borderRadius: 13,
      backgroundColor: theme.accent + '22',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 9,
    },
    chefMessageIdentity: { flex: 1 },
    chefMessageEyebrow: {
      color: theme.accent,
      fontSize: 7,
      fontWeight: '900',
      letterSpacing: 1.2,
    },
    chefMessageTitle: {
      color: theme.text,
      fontSize: 12,
      fontWeight: '900',
      marginTop: 2,
    },
    chefMessageText: {
      color: theme.textMuted,
      fontSize: 12,
      lineHeight: 19,
      marginTop: 11,
    },
    reasonsCard: {
      padding: 15,
      borderRadius: 18,
      backgroundColor: theme.successBg,
      borderWidth: 1,
      borderColor: theme.success + '66',
    },
    reasonsEyebrow: {
      color: theme.success,
      fontSize: 7,
      fontWeight: '900',
      letterSpacing: 1.2,
    },
    reasonsTitle: { color: theme.text, fontSize: 15, fontWeight: '900', marginTop: 3 },
    reasonsList: { marginTop: 12, gap: 9 },
    reasonRow: { flexDirection: 'row', alignItems: 'flex-start' },
    checkCircle: {
      width: 25,
      height: 25,
      borderRadius: 9,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: theme.success,
      marginRight: 8,
    },
    reasonText: {
      flex: 1,
      color: theme.text,
      fontSize: 11,
      lineHeight: 17,
      fontWeight: '700',
      paddingTop: 4,
    },
    purchaseCard: {
      padding: 15,
      borderRadius: 19,
      backgroundColor: theme.inputBg,
      borderWidth: 1,
      borderColor: theme.accent + '66',
    },
    purchaseHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 10,
    },
    purchaseHeaderLeft: { flex: 1, flexDirection: 'row', alignItems: 'center' },
    purchaseIcon: {
      width: 42,
      height: 42,
      borderRadius: 14,
      backgroundColor: theme.accent + '22',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 9,
    },
    purchaseHeaderText: { flex: 1 },
    purchaseKicker: {
      color: theme.accent,
      fontSize: 7,
      fontWeight: '900',
      letterSpacing: 1.1,
    },
    purchaseIngredient: {
      color: theme.text,
      fontSize: 16,
      fontWeight: '900',
      marginTop: 2,
      textTransform: 'capitalize',
    },
    unlockBadge: {
      minWidth: 53,
      paddingHorizontal: 8,
      paddingVertical: 6,
      borderRadius: 13,
      alignItems: 'center',
      backgroundColor: theme.successBg,
      borderWidth: 1,
      borderColor: theme.success + '77',
    },
    unlockNumber: { color: theme.success, fontSize: 16, fontWeight: '900' },
    unlockLabel: {
      color: theme.success,
      fontSize: 6,
      fontWeight: '900',
      letterSpacing: 0.7,
      opacity: 0.85,
    },
    purchaseReason: {
      marginTop: 12,
      color: theme.textMuted,
      fontSize: 11,
      lineHeight: 18,
    },
    unlockList: {
      marginTop: 13,
      paddingTop: 12,
      borderTopWidth: 1,
      borderTopColor: theme.divider,
      gap: 8,
    },
    unlockListLabel: {
      color: theme.textMuted,
      fontSize: 7,
      fontWeight: '900',
      letterSpacing: 1.1,
    },
    unlockItem: { flexDirection: 'row', alignItems: 'center', gap: 7 },
    unlockItemText: { flex: 1, color: theme.text, fontSize: 10, fontWeight: '700' },
    purchaseFooter: {
      marginTop: 14,
      paddingTop: 13,
      borderTopWidth: 1,
      borderTopColor: theme.divider,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 10,
    },
    purchaseCostLabel: {
      color: theme.textMuted,
      fontSize: 6,
      fontWeight: '900',
      letterSpacing: 1,
    },
    purchaseCost: { color: theme.success, fontSize: 17, fontWeight: '900', marginTop: 2 },
    purchaseButton: {
      minHeight: 40,
      paddingHorizontal: 12,
      borderRadius: 13,
      backgroundColor: theme.accent,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 5,
    },
    purchaseButtonText: { color: theme.primaryText, fontSize: 9, fontWeight: '900' },
    prepareButton: {
      minHeight: 58,
      borderRadius: 17,
      backgroundColor: theme.accent,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 13,
      marginTop: 2,
    },
    prepareIcon: {
      width: 39,
      height: 39,
      borderRadius: 13,
      backgroundColor: theme.primaryText + '1A',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 10,
    },
    prepareContent: { flex: 1 },
    prepareEyebrow: {
      color: theme.primaryText,
      fontSize: 6,
      fontWeight: '900',
      letterSpacing: 1,
      opacity: 0.75,
    },
    prepareTitle: {
      color: theme.primaryText,
      fontSize: 13,
      fontWeight: '900',
      marginTop: 2,
    },
  });