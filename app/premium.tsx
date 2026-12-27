// app/premium.tsx
import { useMemo, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  Alert,
  Platform,
  Linking,
} from 'react-native';
import { router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { AppText } from '@/components/ui/AppText';
import { Screen } from '@/components/ui/Screen';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import { usePremium } from '@/context/PremiumContext';
import { Spacing } from '@/constants/theme';
import { PRICING, type PlanId } from '@/constants/premium';

// ======================================================
// LOS 6 PILARES DEL PITCH
// ======================================================

const BENEFICIOS = [
  {
    icon: 'silverware-fork-knife' as const,
    titulo: 'Menú inteligente',
    desc: 'Usa tu despensa, respeta tu presupuesto y ahorra cada semana',
  },
  {
    icon: 'food-apple' as const,
    titulo: 'Nutrición real',
    desc: 'Calorías, macros y objetivos personales en cada receta y en tu semana',
  },
  {
    icon: 'briefcase' as const,
    titulo: 'Mi Negocio',
    desc: 'Dashboard de ganancias para cocineros: costos, margen y ventas',
  },
  {
    icon: 'chart-line' as const,
    titulo: 'Precios reales',
    desc: 'La app aprende de tus compras y ajusta los costos automáticamente',
  },
  {
    icon: 'ruler-square' as const,
    titulo: 'Modo profesional',
    desc: 'Merma + margen para vender: costeo exacto de cada platillo',
  },
  {
    icon: 'school' as const,
    titulo: 'Academia completa',
    // ⚠️ VERIFICAR: ¿realmente tienes 36 lecciones? Si no, ajusta el número
    // o usa un claim sin número ("Formación completa de cocina con Salsas
    // Madre, Cocina del Mundo y Chef Avanzado"). Google Play puede rechazar
    // apps con claims numéricos que no coinciden con la realidad.
   desc: 'Formación completa de chef: Fundamentos, Cocina Mexicana, Salsas Madre, Cocina del Mundo y Chef Avanzado',
  },
];

export default function PremiumScreen() {
  const { colors: theme } = useTheme();
  const {
    isPremium,
    esBeta,
    comprar,
    restaurar,
    rcDisponible,
    paquetes,
  } = usePremium();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const [planSeleccionado, setPlanSeleccionado] = useState<PlanId>('anual');
  const [procesando, setProcesando] = useState(false);

  const planActivo = PRICING[planSeleccionado];

  const productoListo = rcDisponible && Boolean(paquetes[planSeleccionado]);
  const ctaDeshabilitado = procesando || (!esBeta && !productoListo);

  const handleComprar = async () => {
    if (procesando) return;
    setProcesando(true);
    try {
      if (esBeta) {
        Alert.alert(
          '✨ Estás en beta',
          'Disfruta de todo gratis mientras somos beta. Cuando salgamos a tiendas podrás suscribirte con estas tarifas.',
          [{ text: 'Entendido', onPress: () => router.back() }],
        );
        return;
      }

      const res = await comprar(planSeleccionado);

      if (res.ok) {
        Alert.alert(
          '¡Bienvenido a Premium!',
          'Ya tienes acceso completo a Chef Luna.',
          [{ text: 'Continuar', onPress: () => router.back() }],
        );
      } else if (res.motivo === 'cancelado') {
        // silencio
      } else if (res.motivo === 'no-disponible') {
        Alert.alert(
          'Producto no disponible',
          'La tienda aún no tiene los planes listos. Intenta más tarde.',
        );
      } else {
        Alert.alert(
          'No se pudo completar',
          res.mensaje ?? 'Intenta de nuevo en unos segundos.',
        );
      }
    } finally {
      setProcesando(false);
    }
  };

  const handleRestaurar = async () => {
    setProcesando(true);
    try {
      const res = await restaurar();

      if (res.ok) {
        Alert.alert(
          '✅ Compras restauradas',
          'Tu Premium quedó reactivado.',
        );
      } else if (res.motivo === 'no-disponible') {
        Alert.alert('No disponible', 'La tienda aún no está conectada.');
      } else {
        Alert.alert(
          'Sin compras activas',
          res.mensaje ??
            'No encontramos una suscripción en tu cuenta de Play.',
        );
      }
    } finally {
      setProcesando(false);
    }
  };

  const abrirPolitica = () => {
    Linking.openURL(
      'https://torch-asphalt-981.notion.site/Politica-de-Privacidad-de-Chef-Luna-3f159575e70d80d4ad9ddfb8dbbefc6b?pvs=143',
    );
  };

  const abrirTerminos = () => {
    Linking.openURL(
      'https://torch-asphalt-981.notion.site/T-rminos-y-Condiciones-Chef-Luna-42f59575e70d804da5bcc3a7a2cb119c?pvs=143',
    );
  };

  // ============ YA ES PREMIUM ============
  if (isPremium) {
    return (
      <Screen style={styles.container}>
        <View style={styles.closeBar}>
          <TouchableOpacity
            style={styles.closeBtn}
            onPress={() => router.back()}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <MaterialCommunityIcons name="close" size={24} color={theme.text} />
          </TouchableOpacity>
        </View>

        <View style={styles.alreadyPremium}>
          <View style={styles.premiumIconWrap}>
            <MaterialCommunityIcons
              name="crown"
              size={48}
              color={theme.accent}
            />
          </View>
          <AppText style={styles.premiumTitle}>
            {esBeta ? 'Estás en beta ✨' : 'Ya eres Premium'}
          </AppText>
          <AppText style={styles.premiumSubtitle}>
            {esBeta
              ? 'Disfruta de todas las funciones gratis mientras somos beta. Gracias por ayudarnos a construir Chef Luna.'
              : 'Tienes acceso completo a Chef Luna. A cocinar y ahorrar.'}
          </AppText>

          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={() => router.back()}
            activeOpacity={0.86}
          >
            <AppText style={styles.primaryBtnText}>Volver</AppText>
          </TouchableOpacity>
        </View>
      </Screen>
    );
  }

  // ============ PAYWALL ============
  return (
    <Screen style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        {/* CLOSE BAR */}
        <View style={styles.closeBar}>
          <TouchableOpacity
            style={styles.closeBtn}
            onPress={() => router.back()}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <MaterialCommunityIcons name="close" size={24} color={theme.text} />
          </TouchableOpacity>
        </View>

        {/* HERO */}
        <View style={styles.hero}>
          <View style={styles.heroIconWrap}>
            <MaterialCommunityIcons
              name="crown"
              size={42}
              color={theme.accent}
            />
          </View>
          <AppText style={styles.heroEyebrow}>CHEF LUNA PREMIUM</AppText>
          <AppText style={styles.heroTitle}>
            Controla tu cocina, tu dinero y tu nutrición
          </AppText>
         <AppText style={styles.heroSubtitle}>
  Por ${PRICING.mensual.precio}/mes desbloqueas los 6 pilares que
  convierten a Chef Luna en tu socio de cocina, más 50 lecciones
  de formación profesional.
</AppText>
        </View>

        {/* BENEFICIOS — 6 PILARES */}
        <View style={styles.benefits}>
          {BENEFICIOS.map((b, i) => (
            <View key={i} style={styles.benefitRow}>
              <View style={styles.benefitIconWrap}>
                <MaterialCommunityIcons
                  name={b.icon}
                  size={20}
                  color={theme.accent}
                />
              </View>
              <View style={{ flex: 1 }}>
                <AppText style={styles.benefitTitle}>{b.titulo}</AppText>
                <AppText style={styles.benefitDesc}>{b.desc}</AppText>
              </View>
            </View>
          ))}
        </View>

        {/* PLANES */}
        <View style={styles.plansSection}>
          <AppText style={styles.plansLabel}>ELIGE TU PLAN</AppText>

          {/* ANUAL */}
          <TouchableOpacity
            style={[
              styles.planCard,
              planSeleccionado === 'anual' && styles.planCardActive,
            ]}
            onPress={() => setPlanSeleccionado('anual')}
            activeOpacity={0.86}
          >
            <View style={styles.planHeader}>
              <View style={{ flex: 1 }}>
                <View style={styles.planTitleRow}>
                  <AppText style={styles.planName}>Anual</AppText>
                  <View style={styles.savingsBadge}>
                    <AppText style={styles.savingsBadgeText}>
                      AHORRA {PRICING.anual.ahorroPct}%
                    </AppText>
                  </View>
                </View>
                <AppText style={styles.planSub}>
                  ${(PRICING.anual.precio / 12).toFixed(0)}{' '}
                  {PRICING.anual.moneda}/mes
                </AppText>
              </View>
              <View style={styles.planPriceCol}>
                <AppText style={styles.planPrice}>
                  ${PRICING.anual.precio}
                </AppText>
                <AppText style={styles.planPeriod}>
                  /{PRICING.anual.periodo}
                </AppText>
              </View>
            </View>
            <AppText style={styles.planTrial}>
              Prueba gratis por {PRICING.anual.trialDias} días
            </AppText>
          </TouchableOpacity>

          {/* MENSUAL */}
          <TouchableOpacity
            style={[
              styles.planCard,
              planSeleccionado === 'mensual' && styles.planCardActive,
            ]}
            onPress={() => setPlanSeleccionado('mensual')}
            activeOpacity={0.86}
          >
            <View style={styles.planHeader}>
              <View style={{ flex: 1 }}>
                <AppText style={styles.planName}>Mensual</AppText>
                <AppText style={styles.planSub}>Cancela cuando quieras</AppText>
              </View>
              <View style={styles.planPriceCol}>
                <AppText style={styles.planPrice}>
                  ${PRICING.mensual.precio}
                </AppText>
                <AppText style={styles.planPeriod}>
                  /{PRICING.mensual.periodo}
                </AppText>
              </View>
            </View>
            <AppText style={styles.planTrial}>
              Prueba gratis por {PRICING.mensual.trialDias} días
            </AppText>
          </TouchableOpacity>
        </View>

        {/* CTA */}
        <TouchableOpacity
          style={[styles.ctaBtn, ctaDeshabilitado && { opacity: 0.5 }]}
          onPress={handleComprar}
          disabled={ctaDeshabilitado}
          activeOpacity={0.86}
        >
          <MaterialCommunityIcons
            name="crown"
            size={18}
            color={theme.primaryText}
          />
          <AppText style={styles.ctaBtnText}>
            {procesando
              ? 'Procesando...'
              : `Comenzar prueba de ${planActivo.trialDias} días`}
          </AppText>
        </TouchableOpacity>

        <AppText style={styles.ctaSmallPrint}>
          Se renueva automáticamente por ${planActivo.precio}{' '}
          {planActivo.moneda}/{planActivo.periodo}. Cancela desde tu cuenta en
          la tienda.
        </AppText>

        {/* RESTORE */}
        <TouchableOpacity
          style={styles.restoreBtn}
          onPress={handleRestaurar}
          activeOpacity={0.8}
          disabled={procesando}
        >
          <AppText style={styles.restoreBtnText}>Restaurar compras</AppText>
        </TouchableOpacity>

        {/* LEGAL */}
        <View style={styles.legalRow}>
          <TouchableOpacity onPress={abrirPolitica}>
            <AppText style={styles.legalLink}>Privacidad</AppText>
          </TouchableOpacity>
          <AppText style={styles.legalDot}>·</AppText>
          <TouchableOpacity onPress={abrirTerminos}>
            <AppText style={styles.legalLink}>Términos</AppText>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </Screen>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    container: { flex: 1 },

    closeBar: {
      paddingHorizontal: Spacing.xl,
      paddingTop: Platform.OS === 'ios' ? 60 : 40,
      flexDirection: 'row',
      justifyContent: 'flex-end',
    },
    closeBtn: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: theme.inputBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      alignItems: 'center',
      justifyContent: 'center',
    },

    // ===== HERO =====
    hero: {
      alignItems: 'center',
      paddingHorizontal: Spacing.xl,
      paddingTop: 8,
      paddingBottom: 24,
    },
    heroIconWrap: {
      width: 88,
      height: 88,
      borderRadius: 44,
      backgroundColor: theme.iconBg,
      borderWidth: 2,
      borderColor: theme.accent,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 18,
    },
    heroEyebrow: {
      color: theme.accent,
      fontSize: 10,
      fontWeight: '900',
      letterSpacing: 1.8,
    },
    heroTitle: {
      color: theme.text,
      fontSize: 26,
      fontWeight: '900',
      textAlign: 'center',
      marginTop: 6,
      lineHeight: 32,
    },
    heroSubtitle: {
      color: theme.textMuted,
      fontSize: 14,
      fontWeight: '700',
      textAlign: 'center',
      lineHeight: 21,
      marginTop: 10,
      paddingHorizontal: 16,
    },

    // ===== BENEFITS =====
    benefits: {
      paddingHorizontal: Spacing.xl,
      gap: 12,
      marginBottom: 24,
    },
    benefitRow: {
      flexDirection: 'row',
      gap: 12,
      alignItems: 'flex-start',
    },
    benefitIconWrap: {
      width: 40,
      height: 40,
      borderRadius: 12,
      backgroundColor: theme.iconBg,
      alignItems: 'center',
      justifyContent: 'center',
    },
    benefitTitle: {
      color: theme.text,
      fontSize: 14,
      fontWeight: '900',
    },
    benefitDesc: {
      color: theme.textMuted,
      fontSize: 12,
      fontWeight: '700',
      marginTop: 2,
      lineHeight: 17,
    },

    // ===== PLANS =====
    plansSection: {
      paddingHorizontal: Spacing.xl,
      gap: 10,
      marginBottom: 20,
    },
    plansLabel: {
      color: theme.accent,
      fontSize: 10,
      fontWeight: '900',
      letterSpacing: 1.5,
      marginBottom: 4,
    },
    planCard: {
      padding: 16,
      borderRadius: 18,
      borderWidth: 1.5,
      borderColor: theme.cardBorder,
      backgroundColor: theme.card,
    },
    planCardActive: {
      borderColor: theme.accent,
      backgroundColor: theme.iconBg,
    },
    planHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
    },
    planTitleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      flexWrap: 'wrap',
    },
    planName: {
      color: theme.text,
      fontSize: 16,
      fontWeight: '900',
    },
    savingsBadge: {
      backgroundColor: theme.success,
      paddingHorizontal: 6,
      paddingVertical: 2,
      borderRadius: 5,
    },
    savingsBadgeText: {
      color: theme.primaryText,
      fontSize: 8,
      fontWeight: '900',
      letterSpacing: 0.5,
    },
    planSub: {
      color: theme.textMuted,
      fontSize: 12,
      fontWeight: '700',
      marginTop: 4,
    },
    planPriceCol: {
      alignItems: 'flex-end',
    },
    planPrice: {
      color: theme.accent,
      fontSize: 22,
      fontWeight: '900',
    },
    planPeriod: {
      color: theme.textMuted,
      fontSize: 11,
      fontWeight: '700',
    },
    planTrial: {
      color: theme.success,
      fontSize: 11,
      fontWeight: '900',
      marginTop: 10,
      paddingTop: 10,
      borderTopWidth: 1,
      borderTopColor: theme.cardBorder,
    },

    // ===== CTA =====
    ctaBtn: {
      marginHorizontal: Spacing.xl,
      minHeight: 56,
      borderRadius: 18,
      backgroundColor: theme.accent,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
    },
    ctaBtnText: {
      color: theme.primaryText,
      fontSize: 15,
      fontWeight: '900',
      letterSpacing: 0.3,
    },
    ctaSmallPrint: {
      color: theme.textMuted,
      fontSize: 10,
      fontWeight: '700',
      textAlign: 'center',
      marginTop: 10,
      paddingHorizontal: 30,
      lineHeight: 15,
    },

    restoreBtn: {
      marginTop: 22,
      alignSelf: 'center',
      paddingVertical: 10,
      paddingHorizontal: 16,
    },
    restoreBtnText: {
      color: theme.accent,
      fontSize: 12,
      fontWeight: '900',
    },

    legalRow: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 8,
      marginTop: 8,
      paddingBottom: 20,
    },
    legalLink: {
      color: theme.textMuted,
      fontSize: 11,
      fontWeight: '800',
    },
    legalDot: {
      color: theme.textMuted,
      fontSize: 11,
      fontWeight: '900',
    },

    // ===== ALREADY PREMIUM =====
    alreadyPremium: {
      flex: 1,
      paddingHorizontal: Spacing.xl,
      justifyContent: 'center',
      alignItems: 'center',
      paddingBottom: 100,
    },
    premiumIconWrap: {
      width: 100,
      height: 100,
      borderRadius: 50,
      backgroundColor: theme.iconBg,
      borderWidth: 2,
      borderColor: theme.accent,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 24,
    },
    premiumTitle: {
      color: theme.text,
      fontSize: 26,
      fontWeight: '900',
      textAlign: 'center',
    },
    premiumSubtitle: {
      color: theme.textMuted,
      fontSize: 14,
      fontWeight: '700',
      textAlign: 'center',
      lineHeight: 21,
      marginTop: 12,
      paddingHorizontal: 20,
    },
    primaryBtn: {
      marginTop: 32,
      minHeight: 54,
      paddingHorizontal: 40,
      borderRadius: 16,
      backgroundColor: theme.accent,
      alignItems: 'center',
      justifyContent: 'center',
    },
    primaryBtnText: {
      color: theme.primaryText,
      fontSize: 15,
      fontWeight: '900',
    },
  });