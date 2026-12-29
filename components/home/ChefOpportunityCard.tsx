import { useMemo } from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  View,
  type ImageSourcePropType,
} from 'react-native';
import {
  ArrowRight,
  Clock,
  Sparkles,
  Users,
  UtensilsCrossed,
} from 'lucide-react-native';

import { AppText } from '@/components/ui/AppText';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import { formatearPrecio, formatearTiempo } from '@/data/recetas';
import type { RecetaConCosto } from '@/types/receta';

type Props = {
  receta: RecetaConCosto;
  razones: string[];
  labelBoton: string;
  onPress: () => void;
};

function resolverImagen(imagen: unknown): ImageSourcePropType | null {
  if (!imagen) return null;
  return typeof imagen === 'string'
    ? { uri: imagen }
    : (imagen as ImageSourcePropType);
}

export function ChefOpportunityCard({
  receta,
  razones,
  onPress,
  labelBoton,
}: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const imgSrc = useMemo(() => resolverImagen((receta as any)?.imagen), [receta]);

  if (!receta) return null;

  return (
    <View style={styles.card}>
      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.badge}>
          <Sparkles size={12} color={theme.accent} strokeWidth={2.5} />
          <AppText style={styles.badgeText}>OPORTUNIDAD CHEF LUNA</AppText>
        </View>

        <View style={styles.costBadge}>
          <AppText style={styles.costBadgeLabel}>COSTO</AppText>
          <AppText style={styles.costBadgeValue}>
            {formatearPrecio(Math.round(receta.costoTotal))}
          </AppText>
        </View>
      </View>

      {/* IMAGEN */}
      {imgSrc && (
        <Image source={imgSrc} style={styles.image} resizeMode="cover" />
      )}

      {/* TÍTULO */}
      <AppText style={styles.title}>{receta.titulo}</AppText>

      {/* META CHIPS */}
      <View style={styles.metaRow}>
        <View style={styles.chip}>
          <Clock size={12} color={theme.accent} strokeWidth={2.5} />
          <AppText style={styles.chipText}>
            {formatearTiempo(receta.tiempoMinutos)}
          </AppText>
        </View>

        <View style={styles.chip}>
          <Users size={12} color={theme.accent} strokeWidth={2.5} />
          <AppText style={styles.chipText}>
            {Math.max(1, Number(receta.porciones) || 1)}{' '}
            {Number(receta.porciones) === 1 ? 'porción' : 'porciones'}
          </AppText>
        </View>

        {receta.categoria ? (
          <View style={styles.chip}>
            <UtensilsCrossed size={12} color={theme.accent} strokeWidth={2.5} />
            <AppText style={styles.chipText} numberOfLines={1}>
              {receta.categoria}
            </AppText>
          </View>
        ) : null}
      </View>

      {/* LO QUE DESBLOQUEAS */}
      {razones.length > 0 && (
        <View style={styles.reasonsBox}>
          <AppText style={styles.reasonsLabel}>LO QUE DESBLOQUEAS</AppText>
          {razones.map((razon, index) => (
            <View key={index} style={styles.reasonRow}>
              <View style={styles.reasonDot} />
              <AppText style={styles.reasonText}>{razon}</AppText>
            </View>
          ))}
        </View>
      )}

      {/* CTA */}
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [styles.cta, pressed && styles.ctaPressed]}
      >
        <AppText style={styles.ctaText} numberOfLines={1}>
          {labelBoton ?? 'Agregar ingrediente y ver receta'}
        </AppText>
        <ArrowRight size={18} color={theme.primaryText} strokeWidth={2.5} />
      </Pressable>
    </View>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    card: {
      marginTop: 24,
      backgroundColor: theme.card,
      borderRadius: 28,
      padding: 20,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      shadowColor: '#000',
      shadowOpacity: 0.12,
      shadowRadius: 14,
      shadowOffset: { width: 0, height: 8 },
      elevation: 6,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 10,
    },
    badge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: 999,
      backgroundColor: theme.iconBg,
      borderWidth: 1,
      borderColor: theme.accent + '44',
    },
    badgeText: {
      color: theme.accent,
      fontSize: 9,
      fontWeight: '900',
      letterSpacing: 1.1,
    },
    costBadge: {
      alignItems: 'flex-end',
    },
    costBadgeLabel: {
      color: theme.textMuted,
      fontSize: 7,
      fontWeight: '900',
      letterSpacing: 1.2,
    },
    costBadgeValue: {
      color: theme.accent,
      fontSize: 16,
      fontWeight: '900',
      marginTop: 1,
    },
    image: {
      width: '100%',
      height: 160,
      borderRadius: 18,
      marginTop: 14,
      backgroundColor: theme.inputBg,
    },
    title: {
      color: theme.text,
      fontSize: 24,
      fontWeight: '900',
      marginTop: 16,
      lineHeight: 29,
      letterSpacing: -0.3,
    },
    metaRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
      marginTop: 14,
    },
    chip: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: 999,
      backgroundColor: theme.inputBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    chipText: {
      color: theme.text,
      fontSize: 11,
      fontWeight: '800',
    },
    reasonsBox: {
      marginTop: 18,
      paddingTop: 16,
      borderTopWidth: 1,
      borderTopColor: theme.divider,
      gap: 8,
    },
    reasonsLabel: {
      color: theme.textMuted,
      fontSize: 8,
      fontWeight: '900',
      letterSpacing: 1.4,
      marginBottom: 2,
    },
    reasonRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 8,
    },
    reasonDot: {
      width: 6,
      height: 6,
      borderRadius: 99,
      backgroundColor: theme.success,
      marginTop: 7,
    },
    reasonText: {
      flex: 1,
      color: theme.text,
      fontSize: 13,
      lineHeight: 19,
      fontWeight: '700',
    },
    cta: {
      marginTop: 18,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      minHeight: 52,
      paddingHorizontal: 16,
      borderRadius: 16,
      backgroundColor: theme.accent,
    },
    ctaPressed: {
      opacity: 0.85,
      transform: [{ scale: 0.98 }],
    },
    ctaText: {
      color: theme.primaryText,
      fontSize: 14,
      fontWeight: '900',
      flexShrink: 1,
    },
  });