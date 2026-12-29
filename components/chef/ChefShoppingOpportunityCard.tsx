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
  ShoppingCart,
  UtensilsCrossed,
} from 'lucide-react-native';

import { AppText } from '@/components/ui/AppText';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import { formatearPrecio, formatearTiempo } from '@/data/recetas';

type CompraSugerida = {
  ingrediente: string;
  cantidad: number;
  costo: number;
  razon: string;
};

/**
 * Tipo mínimo que necesitamos de la receta.
 * Acepta tanto `Receta` como `RecetaConCosto`.
 */
type RecetaLike = {
  id?: string;
  titulo: string;
  imagen?: unknown;
  tiempoMinutos?: number;
  porciones?: number;
  categoria?: string;
};

type Props = {
  compra: CompraSugerida | null;
  /** Receta principal desbloqueada (opcional, para mostrar "DESBLOQUEAS") */
  receta?: RecetaLike | null;
  /** CTA principal: agregar ingrediente (y normalmente ver receta) */
  onPress?: () => void;
  /** CTA secundario: solo ver la receta sin agregar */
  onVerReceta?: () => void;
};

function resolverImagen(imagen: unknown): ImageSourcePropType | null {
  if (!imagen) return null;
  return typeof imagen === 'string'
    ? { uri: imagen }
    : (imagen as ImageSourcePropType);
}

export function ChefShoppingOpportunityCard({
  compra,
  receta,
  onPress,
  onVerReceta,
}: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const imgSrc = useMemo(() => resolverImagen(receta?.imagen), [receta]);

  if (!compra) return null;

  const n = Math.max(1, Number(compra.cantidad) || 1);
  const etiquetaReceta = n === 1 ? 'RECETA' : 'RECETAS';

  return (
    <View style={styles.card}>
      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.iconWrap}>
          <ShoppingCart size={18} color={theme.accent} strokeWidth={2.5} />
        </View>

        <View style={{ flex: 1 }}>
          <AppText style={styles.eyebrow}>COMPRA ESTRATÉGICA</AppText>
          <AppText style={styles.ingredient} numberOfLines={1}>
            {compra.ingrediente}
          </AppText>
        </View>

        <View style={styles.countBadge}>
          <AppText style={styles.countBadgeValue}>+{n}</AppText>
          <AppText style={styles.countBadgeLabel}>{etiquetaReceta}</AppText>
        </View>
      </View>

      {/* IMAGEN DE LA RECETA */}
      {imgSrc && (
        <Image source={imgSrc} style={styles.image} resizeMode="cover" />
      )}

      {/* RAZÓN */}
      {compra.razon ? (
        <AppText style={styles.reason}>{compra.razon}</AppText>
      ) : null}

      {/* DESBLOQUEAS */}
      {receta && (
        <View style={styles.unlockBox}>
          <AppText style={styles.unlockLabel}>DESBLOQUEAS</AppText>
          <View style={styles.unlockRow}>
            <UtensilsCrossed size={15} color={theme.accent} strokeWidth={2.5} />
            <AppText style={styles.unlockTitle} numberOfLines={2}>
              {receta.titulo}
            </AppText>
          </View>

          <View style={styles.unlockMetaRow}>
            {receta.tiempoMinutos ? (
              <AppText style={styles.unlockMeta}>
                ⏱ {formatearTiempo(receta.tiempoMinutos)}
              </AppText>
            ) : null}
            {receta.porciones ? (
              <AppText style={styles.unlockMeta}>
                🍽 {Math.max(1, Number(receta.porciones) || 1)} porc
              </AppText>
            ) : null}
          </View>
        </View>
      )}

      {/* FOOTER: costo + CTA */}
      <View style={styles.footer}>
        <View>
          <AppText style={styles.costLabel}>COSTO APROXIMADO</AppText>
          <AppText style={styles.costValue}>
            {formatearPrecio(Math.round(compra.costo))}
          </AppText>
        </View>

        <Pressable
          onPress={() => {
            if (__DEV__) console.log('🔥 CLICK COMPRA INTELIGENTE:', compra.ingrediente);
            onPress?.();
          }}
          style={({ pressed }) => [styles.cta, pressed && styles.ctaPressed]}
        >
          <AppText style={styles.ctaText}>Agregar</AppText>
          <ShoppingCart size={16} color={theme.primaryText} strokeWidth={2.5} />
        </Pressable>
      </View>

      {/* CTA secundario: solo ver receta */}
      {receta && onVerReceta && (
        <Pressable
          onPress={onVerReceta}
          style={({ pressed }) => [styles.secondary, pressed && { opacity: 0.7 }]}
        >
          <AppText style={styles.secondaryText}>Solo ver la receta</AppText>
          <ArrowRight size={14} color={theme.accent} strokeWidth={2.5} />
        </Pressable>
      )}
    </View>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    card: {
      marginTop: 20,
      backgroundColor: theme.card,
      borderRadius: 24,
      padding: 18,
      borderWidth: 1.5,
      borderColor: theme.accent + '55',
      shadowColor: '#000',
      shadowOpacity: 0.12,
      shadowRadius: 14,
      shadowOffset: { width: 0, height: 8 },
      elevation: 6,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    iconWrap: {
      width: 44,
      height: 44,
      borderRadius: 14,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: theme.iconBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    eyebrow: {
      color: theme.accent,
      fontSize: 8,
      fontWeight: '900',
      letterSpacing: 1.4,
    },
    ingredient: {
      color: theme.text,
      fontSize: 20,
      fontWeight: '900',
      marginTop: 2,
      letterSpacing: -0.2,
    },
    countBadge: {
      alignItems: 'center',
      justifyContent: 'center',
      minWidth: 62,
      paddingHorizontal: 10,
      paddingVertical: 8,
      borderRadius: 14,
      borderWidth: 1.5,
      borderColor: theme.success,
      backgroundColor: theme.success + '15',
    },
    countBadgeValue: {
      color: theme.success,
      fontSize: 18,
      fontWeight: '900',
    },
    countBadgeLabel: {
      color: theme.success,
      fontSize: 7,
      fontWeight: '900',
      letterSpacing: 1,
      marginTop: 1,
    },
    image: {
      width: '100%',
      height: 140,
      borderRadius: 16,
      marginTop: 14,
      backgroundColor: theme.inputBg,
    },
    reason: {
      marginTop: 14,
      color: theme.textMuted,
      fontSize: 13,
      lineHeight: 19,
      fontWeight: '700',
    },
    unlockBox: {
      marginTop: 14,
      paddingTop: 14,
      borderTopWidth: 1,
      borderTopColor: theme.divider,
    },
    unlockLabel: {
      color: theme.textMuted,
      fontSize: 8,
      fontWeight: '900',
      letterSpacing: 1.4,
      marginBottom: 8,
    },
    unlockRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    unlockTitle: {
      flex: 1,
      color: theme.text,
      fontSize: 15,
      fontWeight: '900',
      lineHeight: 20,
    },
    unlockMetaRow: {
      flexDirection: 'row',
      gap: 12,
      marginTop: 8,
    },
    unlockMeta: {
      color: theme.textMuted,
      fontSize: 11,
      fontWeight: '700',
    },
    footer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 12,
      marginTop: 16,
      paddingTop: 14,
      borderTopWidth: 1,
      borderTopColor: theme.divider,
    },
    costLabel: {
      color: theme.textMuted,
      fontSize: 8,
      fontWeight: '900',
      letterSpacing: 1.2,
    },
    costValue: {
      color: theme.success,
      fontSize: 22,
      fontWeight: '900',
      marginTop: 2,
    },
    cta: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      paddingHorizontal: 18,
      minHeight: 46,
      borderRadius: 14,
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
    },
    secondary: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 4,
      marginTop: 10,
      paddingVertical: 6,
    },
    secondaryText: {
      color: theme.accent,
      fontSize: 12,
      fontWeight: '900',
    },
  });