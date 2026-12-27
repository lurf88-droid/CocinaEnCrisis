// app/momento-chef-luna.tsx

import { useMemo } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import { useIngredientes } from '@/context/IngredientesContext';
import { useCiudad } from '@/hooks/use-ciudad';
import { usePremium } from '@/context/PremiumContext';
import { useUserPreferences } from '@/context/UserPreferencesContext';
import { ChefEngine } from '@/services/chef-engine';
import { aplicarPreferenciasAlimenticias } from '@/utils/preferenciasAlimenticias';

export default function MomentoChefLunaScreen() {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { ingredientes, presupuesto } = useIngredientes();
  const { buscarRecetas } = useCiudad();
  const { isPremium } = usePremium();
  const { preferences } = useUserPreferences();

  const params = useLocalSearchParams<{
    totalGastado?: string;
    ingredientes?: string;
    tickets?: string;
    duplicados?: string;
    preciosActualizados?: string;
  }>();

  const totalGastado = Number(params.totalGastado ?? 0);
  const ingredientesAgregados = Number(params.ingredientes ?? 0);
  const ticketsCount = Number(params.tickets ?? 0);
  const duplicadosConsolidados = Number(params.duplicados ?? 0);
  const preciosActualizados = Number(params.preciosActualizados ?? 0);

  const mejorReceta = useMemo(() => {
    if (ingredientes.length === 0) return null;
    const resultados = buscarRecetas(ingredientes, presupuesto);
    const filtrados = aplicarPreferenciasAlimenticias(resultados, preferences);
    const dashboard = ChefEngine.dashboard({
      resultados: filtrados,
      presupuesto,
      modo: 'crisis',
    });
    return dashboard.mejorReceta;
  }, [ingredientes, presupuesto, buscarRecetas, preferences]);

  const handleVerReceta = () => {
    if (!mejorReceta) return;
    router.push({ pathname: '/receta/[id]', params: { id: mejorReceta.id } });
  };

  const handleVerSemana = () => {
    router.push('/(tabs)/menu-semanal');
  };

  const handleNegocio = () => {
    if (!isPremium) {
      Alert.alert(
        '💼 Función Premium',
        'Mi Negocio te ayuda a saber cuánto ganas por platillo. Suscríbete para acceder.',
        [
          { text: 'Cancelar', style: 'cancel' },
          { text: 'Ver Premium', onPress: () => router.push('/premium') },
        ],
      );
      return;
    }
    Alert.alert(
      '💼 Mi Negocio',
      'Estamos terminando el dashboard de Mi Negocio. Muy pronto podrás ver tus márgenes, platillos más rentables y ganancia real.',
      [{ text: 'OK' }],
    );
  };

  const handleDespensa = () => {
    router.replace('/(tabs)/despensa');
  };

  return (
    <View style={styles.root}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={handleDespensa}
            style={styles.backBtn}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <MaterialCommunityIcons name="close" size={22} color={theme.text} />
          </TouchableOpacity>
        </View>

        {/* HERO */}
        <View style={styles.hero}>
          <View style={styles.heroIconWrap}>
            <MaterialCommunityIcons name="check-circle" size={54} color={theme.accent} />
          </View>
          <Text style={styles.heroTitle}>¡Compra finalizada!</Text>
          <Text style={styles.heroSubtitle}>
            {ingredientesAgregados > 0
              ? `${ingredientesAgregados} ${ingredientesAgregados === 1 ? 'ingrediente entró' : 'ingredientes entraron'} a tu despensa.`
              : 'Tu despensa está actualizada.'}
          </Text>
        </View>

        {/* RESUMEN */}
        {(totalGastado > 0 || ticketsCount > 0) && (
          <View style={styles.resumen}>
            <View style={styles.resumenRow}>
              <View style={styles.resumenItem}>
                <Text style={styles.resumenValue}>${totalGastado.toFixed(0)}</Text>
                <Text style={styles.resumenLabel}>TOTAL</Text>
              </View>
              <View style={styles.resumenDivider} />
              <View style={styles.resumenItem}>
                <Text style={styles.resumenValue}>{ticketsCount}</Text>
                <Text style={styles.resumenLabel}>
                  {ticketsCount === 1 ? 'TICKET' : 'TICKETS'}
                </Text>
              </View>
              <View style={styles.resumenDivider} />
              <View style={styles.resumenItem}>
                <Text style={styles.resumenValue}>{ingredientesAgregados}</Text>
                <Text style={styles.resumenLabel}>INGREDIENTES</Text>
              </View>
            </View>

            {(duplicadosConsolidados > 0 || preciosActualizados > 0) && (
              <View style={styles.aprendizaje}>
                {duplicadosConsolidados > 0 && (
                  <View style={styles.aprendizajeRow}>
                    <MaterialCommunityIcons name="merge" size={14} color={theme.accent} />
                    <Text style={styles.aprendizajeText}>
                      {duplicadosConsolidados}{' '}
                      {duplicadosConsolidados === 1
                        ? 'duplicado consolidado'
                        : 'duplicados consolidados'}
                    </Text>
                  </View>
                )}
                {preciosActualizados > 0 && (
                  <View style={styles.aprendizajeRow}>
                    <MaterialCommunityIcons name="chart-line" size={14} color={theme.accent} />
                    <Text style={styles.aprendizajeText}>
                      {preciosActualizados}{' '}
                      {preciosActualizados === 1
                        ? 'precio aprendido'
                        : 'precios aprendidos'}
                    </Text>
                  </View>
                )}
              </View>
            )}
          </View>
        )}

        {/* CHEF LUNA */}
        <Text style={styles.sectionLabel}>CHEF LUNA DICE</Text>

        {/* CARD 1: ¿Qué cocino hoy? */}
        {mejorReceta ? (
          <TouchableOpacity
            style={styles.recetaCard}
            onPress={handleVerReceta}
            activeOpacity={0.86}
          >
            <View style={styles.recetaHeader}>
              <View style={styles.cardIconWrap}>
                <MaterialCommunityIcons name="chef-hat" size={22} color={theme.accent} />
              </View>
              <Text style={styles.cardEyebrow}>¿QUÉ COCINO HOY?</Text>
            </View>
            <Text style={styles.recetaTitle} numberOfLines={2}>
              {mejorReceta.titulo}
            </Text>
            <View style={styles.recetaMeta}>
              <View style={styles.recetaMetaItem}>
                <MaterialCommunityIcons name="check-circle" size={14} color={theme.success} />
                <Text style={styles.recetaMetaText}>
                  {mejorReceta.compatibilidad}% compatible
                </Text>
              </View>
              <View style={styles.recetaMetaItem}>
                <MaterialCommunityIcons name="currency-usd" size={14} color={theme.accent} />
                <Text style={styles.recetaMetaText}>
                  ${Math.round(mejorReceta.costoTotal)} total
                </Text>
              </View>
            </View>
            <View style={styles.recetaButton}>
              <Text style={styles.recetaButtonText}>Ver receta</Text>
              <MaterialCommunityIcons name="arrow-right" size={18} color={theme.accent} />
            </View>
          </TouchableOpacity>
        ) : (
          <View style={styles.recetaCardDisabled}>
            <View style={styles.recetaHeader}>
              <View style={styles.cardIconWrap}>
                <MaterialCommunityIcons name="chef-hat" size={22} color={theme.textMuted} />
              </View>
              <Text style={[styles.cardEyebrow, { color: theme.textMuted }]}>
                ¿QUÉ COCINO HOY?
              </Text>
            </View>
            <Text style={styles.recetaTitleDisabled}>
              Aún no hay recetas listas
            </Text>
            <Text style={styles.recetaSubDisabled}>
              Agrega más ingredientes para que Chef Luna encuentre qué cocinar.
            </Text>
          </View>
        )}

        {/* CARD 2: ¿Armo mi semana? */}
        <TouchableOpacity
          style={styles.simpleCard}
          onPress={handleVerSemana}
          activeOpacity={0.86}
        >
          <View style={styles.cardIconWrap}>
            <MaterialCommunityIcons name="calendar-week" size={22} color={theme.accent} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.cardEyebrow}>¿ARMO MI SEMANA?</Text>
            <Text style={styles.simpleCardTitle}>7 días · 21 comidas</Text>
            <Text style={styles.simpleCardSub}>
              Planea tu semana con tu despensa actual
            </Text>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={22} color={theme.accent} />
        </TouchableOpacity>

        {/* CARD 3: ¿Cuánto gano? (Premium) */}
        <TouchableOpacity
          style={styles.simpleCard}
          onPress={handleNegocio}
          activeOpacity={0.86}
        >
          <View style={styles.cardIconWrap}>
            <MaterialCommunityIcons name="briefcase" size={22} color={theme.accent} />
          </View>
          <View style={{ flex: 1 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Text style={styles.cardEyebrow}>¿CUÁNTO GANO SI VENDO ESTO?</Text>
              {!isPremium && (
                <View style={styles.premiumBadge}>
                  <MaterialCommunityIcons name="crown" size={10} color={theme.primaryText} />
                </View>
              )}
            </View>
            <Text style={styles.simpleCardTitle}>Modo profesional</Text>
            <Text style={styles.simpleCardSub}>
              Margen, merma y precio de venta sugerido
            </Text>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={22} color={theme.accent} />
        </TouchableOpacity>

        {/* CERRAR */}
        <TouchableOpacity
          style={styles.soloDespensaBtn}
          onPress={handleDespensa}
          activeOpacity={0.7}
        >
          <MaterialCommunityIcons name="basket" size={18} color={theme.textMuted} />
          <Text style={styles.soloDespensaText}>Solo ver mi despensa</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    root: { flex: 1, backgroundColor: theme.background },
    container: { flex: 1 },
    content: { paddingHorizontal: 20, paddingBottom: 60 },

    header: {
      paddingTop: 20,
      paddingBottom: 8,
      flexDirection: 'row',
      justifyContent: 'flex-end',
    },
    backBtn: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: theme.card,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      alignItems: 'center',
      justifyContent: 'center',
    },

    hero: {
      alignItems: 'center',
      paddingVertical: 12,
      paddingHorizontal: 16,
    },
    heroIconWrap: {
      width: 96,
      height: 96,
      borderRadius: 48,
      backgroundColor: theme.iconBg,
      borderWidth: 2,
      borderColor: theme.accent,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 16,
    },
    heroTitle: {
      color: theme.text,
      fontSize: 28,
      fontWeight: '900',
      textAlign: 'center',
    },
    heroSubtitle: {
      color: theme.textMuted,
      fontSize: 14,
      fontWeight: '700',
      textAlign: 'center',
      marginTop: 8,
      lineHeight: 20,
    },

    resumen: {
      backgroundColor: theme.card,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 18,
      marginTop: 20,
      marginBottom: 24,
    },
    resumenRow: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    resumenItem: {
      flex: 1,
      alignItems: 'center',
    },
    resumenValue: {
      color: theme.accent,
      fontSize: 22,
      fontWeight: '900',
    },
    resumenLabel: {
      color: theme.textMuted,
      fontSize: 9,
      fontWeight: '900',
      letterSpacing: 1.3,
      marginTop: 4,
    },
    resumenDivider: {
      width: 1,
      height: 40,
      backgroundColor: theme.divider,
    },
    aprendizaje: {
      marginTop: 14,
      paddingTop: 14,
      borderTopWidth: 1,
      borderTopColor: theme.cardBorder,
      gap: 6,
    },
    aprendizajeRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
    },
    aprendizajeText: {
      color: theme.textMuted,
      fontSize: 12,
      fontWeight: '700',
    },

    sectionLabel: {
      color: theme.accent,
      fontSize: 11,
      fontWeight: '900',
      letterSpacing: 1.8,
      marginBottom: 12,
    },

    recetaCard: {
      backgroundColor: theme.card,
      borderRadius: 22,
      borderWidth: 1.5,
      borderColor: theme.accent,
      padding: 18,
      marginBottom: 12,
    },
    recetaCardDisabled: {
      backgroundColor: theme.card,
      borderRadius: 22,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 18,
      marginBottom: 12,
      opacity: 0.7,
    },
    recetaHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      marginBottom: 10,
    },
    cardIconWrap: {
      width: 42,
      height: 42,
      borderRadius: 14,
      backgroundColor: theme.iconBg,
      alignItems: 'center',
      justifyContent: 'center',
    },
    cardEyebrow: {
      color: theme.accent,
      fontSize: 10,
      fontWeight: '900',
      letterSpacing: 1.4,
    },
    recetaTitle: {
      color: theme.text,
      fontSize: 22,
      fontWeight: '900',
      lineHeight: 28,
      marginBottom: 12,
    },
    recetaTitleDisabled: {
      color: theme.text,
      fontSize: 18,
      fontWeight: '900',
      marginTop: 4,
    },
    recetaSubDisabled: {
      color: theme.textMuted,
      fontSize: 12,
      fontWeight: '700',
      marginTop: 6,
      lineHeight: 18,
    },
    recetaMeta: {
      flexDirection: 'row',
      gap: 14,
      marginBottom: 14,
      flexWrap: 'wrap',
    },
    recetaMetaItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
    },
    recetaMetaText: {
      color: theme.textMuted,
      fontSize: 12,
      fontWeight: '700',
    },
    recetaButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      paddingTop: 14,
      borderTopWidth: 1,
      borderTopColor: theme.cardBorder,
    },
    recetaButtonText: {
      color: theme.accent,
      fontSize: 14,
      fontWeight: '900',
    },

    simpleCard: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 14,
      backgroundColor: theme.card,
      borderRadius: 18,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 16,
      marginBottom: 10,
    },
    simpleCardTitle: {
      color: theme.text,
      fontSize: 15,
      fontWeight: '900',
      marginTop: 4,
    },
    simpleCardSub: {
      color: theme.textMuted,
      fontSize: 11,
      fontWeight: '700',
      marginTop: 2,
      lineHeight: 15,
    },
    premiumBadge: {
      width: 18,
      height: 18,
      borderRadius: 9,
      backgroundColor: theme.accent,
      alignItems: 'center',
      justifyContent: 'center',
    },

    soloDespensaBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      paddingVertical: 16,
      marginTop: 16,
    },
    soloDespensaText: {
      color: theme.textMuted,
      fontSize: 13,
      fontWeight: '800',
    },
  });