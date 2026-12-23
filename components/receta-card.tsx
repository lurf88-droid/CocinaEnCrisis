import React, { useMemo } from 'react';
import {
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import type { RecetaConCosto, ResultadoBusqueda } from '@/types/receta';
import { useIngredientes } from '@/context/IngredientesContext';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import { AppText } from '@/components/ui/AppText';
import { Radius, Shadows, Spacing } from '@/constants/theme';
import { formatearPrecio, formatearTiempo } from '@/data/recetas';
import { obtenerIngrediente } from '@/data/catalogo-ingredientes';

type Props = {
  receta: ResultadoBusqueda | RecetaConCosto;
  compacto?: boolean;
};

type Styles = ReturnType<typeof createStyles>;

export function RecetaCard({ receta, compacto = false }: Props) {
  const {
    carrito,
    favoritos,
    toggleFavorito,
    agregarAlCarrito,
  } = useIngredientes();

  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const resultado = 'puedeCocinar' in receta ? receta : null;
  const enCarrito = carrito.includes(receta.id);

  const ejecutarAccionPrincipal = () => {
    if (enCarrito) {
      router.push('/carrito');
      return;
    }
    if (!resultado) {
      router.push({ pathname: '/receta/[id]', params: { id: receta.id } });
      return;
    }
    if (resultado.puedeCocinar) {
      router.push({ pathname: '/cooking/[id]', params: { id: receta.id } });
      return;
    }
    agregarAlCarrito(receta.id);
    router.push('/carrito');
  };

  const textoAccionPrincipal = enCarrito
    ? 'Ver mis compras'
    : !resultado
      ? 'Ver receta'
      : resultado.puedeCocinar
        ? 'Cocinar ahora'
        : 'Comprar lo que me falta';

  const iconoAccionPrincipal = enCarrito
    ? 'cart-outline'
    : !resultado
      ? 'chef-hat'
      : resultado.puedeCocinar
        ? 'fire'
        : 'cart-outline';

  const esFavorito = favoritos.includes(receta.id);
  const estadoReceta = resultado?.estadoReceta;
  const compatibilidad = Math.max(0, Math.min(100, resultado?.compatibilidad ?? 0));

  const estado = (() => {
    if (!resultado) {
      return {
        label: 'RECETA',
        icon: 'silverware-fork-knife' as const,
        color: theme.accent,
        background: theme.accent + '33',
      };
    }
    if (estadoReceta === 'lista' || resultado.puedeCocinar) {
      return {
        label: 'LISTA PARA COCINAR',
        icon: 'check-circle-outline' as const,
        color: theme.success,
        background: theme.success + '33',
      };
    }
    if (estadoReceta === 'casi' || resultado.faltantes.length === 1) {
      return {
        label: 'TE FALTA SOLO 1',
        icon: 'chef-hat' as const,
        color: theme.accent,
        background: theme.accent + '33',
      };
    }
    return {
      label: 'NECESITA COMPRA',
      icon: 'cart-outline' as const,
      color: theme.danger,
      background: theme.danger + '33',
    };
  })();

  const dificultad =
    receta.dificultad === 'facil'
      ? 'Fácil'
      : receta.dificultad === 'media'
        ? 'Media'
        : receta.dificultad === 'avanzada'
          ? 'Avanzada'
          : receta.dificultad === 'chef'
            ? 'Chef'
            : receta.dificultad;

  const razonesVisibles = resultado?.razones?.slice(0, compacto ? 1 : 2) ?? [];
  const faltantesVisibles = resultado?.faltantes.slice(0, compacto ? 2 : 3) ?? [];

  return (
    <TouchableOpacity
      activeOpacity={0.92}
      style={[
        styles.card,
        compacto && styles.cardCompacto,
        estadoReceta === 'lista' && styles.cardLista,
        estadoReceta === 'casi' && styles.cardCasi,
        estadoReceta === 'faltante' && styles.cardFaltante,
      ]}
      onPress={() => {
        router.push({ pathname: '/receta/[id]', params: { id: receta.id } });
      }}
    >
      <View style={[styles.imageWrap, compacto && styles.imageWrapCompacto]}>
        {receta.imagen ? (
          <Image source={receta.imagen} style={styles.image} resizeMode="cover" />
        ) : (
          <View style={styles.imagePlaceholder}>
            <MaterialCommunityIcons name="food-outline" size={42} color={theme.accent} />
          </View>
        )}

        <View style={styles.imageOverlay} />

        <View style={[styles.statusBadge, { backgroundColor: estado.background }]}>
          <MaterialCommunityIcons name={estado.icon} size={13} color={estado.color} />
          <AppText style={[styles.statusText, { color: estado.color }]}>
            {estado.label}
          </AppText>
        </View>

        <TouchableOpacity
          activeOpacity={0.8}
          style={[styles.favoriteButton, esFavorito && styles.favoriteButtonActive]}
          onPress={() => toggleFavorito(receta.id)}
        >
          <MaterialCommunityIcons
            name={esFavorito ? 'heart' : 'heart-outline'}
            size={21}
            color={esFavorito ? theme.accent : '#FFFFFF'}
          />
        </TouchableOpacity>

        <View style={styles.imageFooter}>
          <View style={styles.imageMeta}>
            <MaterialCommunityIcons name="clock-outline" size={14} color="#FFFFFF" />
            <AppText style={styles.imageMetaText}>
              {formatearTiempo(receta.tiempoMinutos)}
            </AppText>
          </View>
          <View style={styles.imageMeta}>
            <MaterialCommunityIcons name="account-group-outline" size={14} color="#FFFFFF" />
            <AppText style={styles.imageMetaText}>{receta.porciones}</AppText>
          </View>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.titleRow}>
          <View style={styles.titleContent}>
            <AppText numberOfLines={compacto ? 1 : 2} style={styles.titulo}>
              {receta.titulo}
            </AppText>
            <AppText style={styles.recipeSubtitle}>
              Lista en {formatearTiempo(receta.tiempoMinutos)}
            </AppText>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={24} color={theme.textMuted} />
        </View>

        <View style={styles.metricsRow}>
          <View style={styles.metric}>
            <MaterialCommunityIcons name="cash" size={17} color={theme.success} />
            <AppText style={styles.metricValue}>
              {formatearPrecio(receta.costoTotal)}
            </AppText>
            <AppText style={styles.metricLabel}>COSTO TOTAL</AppText>
            <AppText style={styles.precioPorcion}>
              {formatearPrecio(receta.costoPorPorcion)} / porción
            </AppText>
          </View>

          <View style={styles.metricDivider} />

          <MetricItem
            icon="clock-outline"
            label="Tiempo"
            value={formatearTiempo(receta.tiempoMinutos)}
          />

          <View style={styles.metricDivider} />

          <MetricItem icon="chef-hat" label="Nivel" value={dificultad} />
        </View>

        {resultado && (
          <View style={styles.compatibilityCard}>
            <View style={styles.compatibilityTop}>
              <View>
                <AppText style={styles.compatibilityLabel}>COMPATIBILIDAD</AppText>
                <AppText style={styles.compatibilityCaption}>Según tu despensa</AppText>
              </View>
              <AppText style={styles.compatibilityValue}>{compatibilidad}%</AppText>
            </View>
            <View style={styles.compatibilityTrack}>
              <View style={[styles.compatibilityFill, { width: `${compatibilidad}%` }]} />
            </View>
          </View>
        )}

        {!compacto && razonesVisibles.length > 0 && (
          <View style={styles.chefBox}>
            <View style={styles.chefHeader}>
              <View style={styles.chefIcon}>
                <MaterialCommunityIcons name="chef-hat" size={18} color={theme.accent} />
              </View>
              <View>
                <AppText style={styles.chefEyebrow}>CHEF LUNA</AppText>
                <AppText style={styles.chefTitle}>Por qué te la recomiendo</AppText>
              </View>
            </View>
            <View style={styles.reasonsList}>
              {razonesVisibles.map((razon, index) => (
                <View key={`${razon}-${index}`} style={styles.reasonRow}>
                  <View style={styles.reasonDot} />
                  <AppText style={styles.chefText}>{razon}</AppText>
                </View>
              ))}
            </View>
          </View>
        )}

        {resultado && !resultado.puedeCocinar && resultado.faltantes.length > 0 && (
          <View style={styles.missingBox}>
            <View style={styles.missingHeader}>
              <View>
                <AppText style={styles.missingEyebrow}>PARA COMPLETARLA</AppText>
                <AppText style={styles.missingTitle}>
                  {resultado.faltantes.length === 1
                    ? 'Te falta 1 ingrediente'
                    : `Te faltan ${resultado.faltantes.length} ingredientes`}
                </AppText>
              </View>
              <MaterialCommunityIcons name="cart-outline" size={21} color={theme.danger} />
            </View>
            <View style={styles.missingList}>
              {faltantesVisibles.map((item) => {
                const nombre = obtenerIngrediente(item)?.nombre ?? item;
                return (
                  <View key={item} style={styles.missingItem}>
                    <View style={styles.missingPlus}>
                      <MaterialCommunityIcons
                        name="alert-circle-outline"
                        size={16}
                        color={theme.danger}
                      />
                    </View>
                    <AppText numberOfLines={1} style={styles.missingName}>
                      {nombre}
                    </AppText>
                    <AppText style={styles.missingAction}>Falta</AppText>
                  </View>
                );
              })}
              {resultado.faltantes.length > faltantesVisibles.length && (
                <AppText style={styles.moreMissingText}>
                  +{resultado.faltantes.length - faltantesVisibles.length} más
                </AppText>
              )}
            </View>
          </View>
        )}

        {resultado && (
          <View
            style={[
              styles.budgetRow,
              resultado.dentroPresupuesto ? styles.budgetOk : styles.budgetOver,
            ]}
          >
            <MaterialCommunityIcons
              name={
                resultado.dentroPresupuesto
                  ? 'check-circle-outline'
                  : 'alert-circle-outline'
              }
              size={17}
              color={resultado.dentroPresupuesto ? theme.success : theme.danger}
            />
            <AppText
              style={[
                styles.budgetText,
                resultado.dentroPresupuesto
                  ? styles.budgetTextOk
                  : styles.budgetTextOver,
              ]}
            >
              {resultado.dentroPresupuesto
                ? 'Dentro de tu presupuesto'
                : 'Supera tu presupuesto'}
            </AppText>
          </View>
        )}

        <View style={styles.actions}>
          <TouchableOpacity
            activeOpacity={0.84}
            style={[styles.cartButton, enCarrito && styles.cartButtonActive]}
            onPress={ejecutarAccionPrincipal}
          >
            <MaterialCommunityIcons
              name={iconoAccionPrincipal}
              size={18}
              color={theme.primaryText}
            />
            <AppText
              style={[
                styles.cartButtonText,
                enCarrito && styles.cartButtonTextActive,
              ]}
            >
              {textoAccionPrincipal}
            </AppText>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

function MetricItem({
  icon,
  label,
  value,
}: {
  icon: React.ComponentProps<typeof MaterialCommunityIcons>['name'];
  label: string;
  value: string;
}) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.metric}>
      <MaterialCommunityIcons name={icon} size={17} color={theme.accent} />
      <AppText style={styles.metricValue}>{value}</AppText>
      <AppText style={styles.metricLabel}>{label}</AppText>
    </View>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    card: {
      width: '100%',
      backgroundColor: theme.card,
      borderRadius: 25,
      marginTop: Spacing.md,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      overflow: 'hidden',
      ...Shadows.card,
    },
    cardCompacto: { marginTop: Spacing.sm },
    cardLista: { borderColor: theme.success },
    cardCasi: { borderColor: theme.accent },
    cardFaltante: { borderColor: theme.danger },

    imageWrap: {
      position: 'relative',
      width: '100%',
      height: 230,
      backgroundColor: theme.inputBg,
    },
    imageWrapCompacto: { height: 180 },
    image: { width: '100%', height: '100%' },
    imagePlaceholder: {
      width: '100%',
      height: '100%',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: theme.inputBg,
    },
    imageOverlay: {
      ...StyleSheet.absoluteFill,
      backgroundColor: 'rgba(10, 6, 4, 0.20)',
    },

    statusBadge: {
      position: 'absolute',
      top: 13,
      left: 13,
      minHeight: 32,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
      paddingHorizontal: 10,
      borderRadius: 999,
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.08)',
    },
    statusText: {
      fontSize: 7,
      fontWeight: '900',
      letterSpacing: 1,
    },

    favoriteButton: {
      position: 'absolute',
      top: 13,
      right: 13,
      width: 42,
      height: 42,
      borderRadius: 14,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'rgba(0,0,0,0.65)',
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.15)',
      elevation: 5,
    },
    favoriteButtonActive: {
      borderColor: theme.accent,
      backgroundColor: theme.accent + '33',
    },

    imageFooter: {
      position: 'absolute',
      left: 13,
      bottom: 13,
      flexDirection: 'row',
      gap: 8,
    },
    imageMeta: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      paddingHorizontal: 9,
      paddingVertical: 6,
      backgroundColor: 'rgba(0,0,0,0.55)',
      borderRadius: 999,
    },
    imageMetaText: {
      color: '#FFFFFF',
      fontSize: 9,
      fontWeight: '900',
      fontVariant: ['tabular-nums'],
    },

    content: { padding: 17 },
    titleRow: { flexDirection: 'row', alignItems: 'flex-start' },
    titleContent: { flex: 1, paddingRight: 5 },
    titulo: {
      color: theme.text,
      fontSize: 20,
      lineHeight: 25,
      fontWeight: '900',
    },
    recipeSubtitle: {
      color: theme.textMuted,
      fontSize: 10,
      fontWeight: '700',
      marginTop: 5,
    },

    metricsRow: {
      marginTop: 16,
      minHeight: 71,
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.inputBg,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      paddingVertical: 10,
    },
    metric: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    metricValue: {
      color: theme.text,
      fontSize: 12,
      fontWeight: '900',
      marginTop: 3,
      fontVariant: ['tabular-nums'],
    },
    metricLabel: {
      color: theme.textMuted,
      fontSize: 7,
      fontWeight: '900',
      textTransform: 'uppercase',
      marginTop: 2,
    },
    metricDivider: {
      width: 1,
      height: 38,
      backgroundColor: theme.divider,
    },

    compatibilityCard: {
      marginTop: 13,
      backgroundColor: theme.inputBg,
      borderRadius: 15,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 12,
    },
    compatibilityTop: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    compatibilityLabel: {
      color: theme.accent,
      fontSize: 7,
      fontWeight: '900',
      letterSpacing: 1.2,
    },
    compatibilityCaption: {
      color: theme.textMuted,
      fontSize: 8,
      marginTop: 2,
    },
    compatibilityValue: {
      color: theme.success,
      fontSize: 17,
      fontWeight: '900',
    },
    compatibilityTrack: {
      height: 6,
      marginTop: 9,
      borderRadius: 999,
      overflow: 'hidden',
      backgroundColor: theme.divider,
    },
    compatibilityFill: {
      height: '100%',
      borderRadius: 999,
      backgroundColor: theme.success,
    },

    chefBox: {
      marginTop: 13,
      padding: 14,
      borderRadius: 17,
      backgroundColor: theme.inputBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    chefHeader: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    chefIcon: {
      width: 36,
      height: 36,
      borderRadius: 12,
      backgroundColor: theme.iconBg,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 9,
    },
    chefEyebrow: {
      color: theme.accent,
      fontSize: 7,
      fontWeight: '900',
      letterSpacing: 1.2,
    },
    chefTitle: {
      color: theme.text,
      fontSize: 12,
      fontWeight: '900',
      marginTop: 2,
    },
    reasonsList: { marginTop: 11, gap: 7 },
    reasonRow: { flexDirection: 'row', alignItems: 'flex-start' },
    reasonDot: {
      width: 6,
      height: 6,
      borderRadius: 99,
      backgroundColor: theme.accent,
      marginTop: 7,
      marginRight: 7,
    },
    chefText: {
      flex: 1,
      color: theme.text,
      fontSize: 11,
      lineHeight: 17,
    },

    missingBox: {
      marginTop: 13,
      backgroundColor: theme.card,
      borderRadius: 17,
      borderWidth: 1,
      borderColor: theme.danger,
      padding: 14,
    },
    missingHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    missingEyebrow: {
      color: theme.danger,
      fontSize: 7,
      fontWeight: '900',
      letterSpacing: 1.2,
    },
    missingTitle: {
      color: theme.text,
      fontSize: 13,
      fontWeight: '900',
      marginTop: 2,
    },
    missingList: { marginTop: 10, gap: 7 },
    missingItem: {
      minHeight: 42,
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.inputBg,
      borderRadius: 12,
      paddingHorizontal: 9,
    },
    missingPlus: {
      width: 27,
      height: 27,
      borderRadius: 9,
      backgroundColor: theme.danger + '33',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 8,
    },
    missingName: {
      flex: 1,
      color: theme.text,
      fontSize: 11,
      fontWeight: '800',
    },
    missingAction: {
      color: theme.danger,
      fontSize: 8,
      fontWeight: '900',
      textTransform: 'uppercase',
    },
    moreMissingText: {
      color: theme.textMuted,
      fontSize: 9,
      fontWeight: '800',
      textAlign: 'center',
      marginTop: 2,
    },

    budgetRow: {
      marginTop: 12,
      minHeight: 40,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 7,
      borderRadius: 13,
      paddingHorizontal: 11,
      borderWidth: 1,
    },
    budgetOk: {
      backgroundColor: theme.success + '22',
      borderColor: theme.success,
    },
    budgetOver: {
      backgroundColor: theme.danger + '22',
      borderColor: theme.danger,
    },
    budgetText: { fontSize: 10, fontWeight: '900' },
    budgetTextOk: { color: theme.success },
    budgetTextOver: { color: theme.danger },

    actions: { marginTop: 14 },
    cartButton: {
      minHeight: 48,
      backgroundColor: theme.accent,
      borderRadius: 15,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 7,
      paddingHorizontal: 14,
    },
    cartButtonActive: { backgroundColor: theme.success },
    cartButtonText: {
      color: theme.primaryText,
      textAlign: 'center',
      fontSize: 11,
      fontWeight: '900',
    },
    cartButtonTextActive: { color: theme.primaryText },
    precioPorcion: {
      color: theme.success,
      fontSize: 9,
      fontWeight: '700',
      marginTop: 4,
      textAlign: 'center',
    },
  });