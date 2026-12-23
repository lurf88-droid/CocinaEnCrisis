import React, { useCallback, useMemo, useRef } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Animated,
  type ImageSourcePropType,
} from 'react-native';
import { Image, type ImageProps } from 'expo-image';
import { router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { AppButton } from '@/components/ui/AppButton';
import { AppText } from '@/components/ui/AppText';

import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import { Radius, Shadows, Spacing } from '@/constants/theme';

type IconName = React.ComponentProps<typeof MaterialCommunityIcons>['name'];

type Props = {
  titulo: string;
  descripcion: string;
  imagen?: ImageSourcePropType | string | number | null;
  tiempo: number;
  porciones: number;
  dificultad: string;
  esFavorito: boolean;
  onToggleFavorito: () => void;
  onCook: () => void;
  costoPorPorcion?: number;
};

type NivelGasto = {
  label: string;
  color: string;
  bg: string;
  border: string;
  icon: IconName;
};

type Styles = ReturnType<typeof createStyles>;
type ExpoImageSource = ImageProps['source'];

function normalizarFuenteImagen(
  imagen: ImageSourcePropType | string | number | null | undefined,
): ExpoImageSource | undefined {
  if (imagen == null) return undefined;
  if (typeof imagen === 'string') return imagen;
  if (typeof imagen === 'number') return imagen;
  if (Array.isArray(imagen)) {
    return (imagen as ReadonlyArray<ExpoImageSource>)[0] as ExpoImageSource | undefined;
  }
  return imagen as ExpoImageSource;
}

const DIFICULTAD_LABELS: Record<string, string> = {
  facil: 'Fácil',
  media: 'Media',
  avanzada: 'Avanzada',
  chef: 'Chef',
};

const DIFICULTAD_ICONS: Record<string, IconName> = {
  facil: 'chef-hat',
  media: 'silverware-fork-knife',
  avanzada: 'fire',
  chef: 'star-four-points',
};

function getNivelGasto(costo: number, theme: ThemeColors): NivelGasto {
  if (costo <= 15) {
    return {
      label: 'Económica',
      color: theme.success,
      bg: theme.success + '33',
      border: theme.success + '88',
      icon: 'piggy-bank-outline',
    };
  }
  if (costo <= 30) {
    return {
      label: 'Moderada',
      color: theme.accent,
      bg: theme.accent + '33',
      border: theme.accent + '88',
      icon: 'cash',
    };
  }
  return {
    label: 'Especial',
    color: theme.danger,
    bg: theme.danger + '33',
    border: theme.danger + '88',
    icon: 'star-four-points',
  };
}

type InfoItemProps = {
  icon: IconName;
  label: string;
  value: string;
  styles: Styles;
  iconColor: string;
};

const InfoItem = React.memo(function InfoItem({
  icon,
  label,
  value,
  styles,
  iconColor,
}: InfoItemProps) {
  return (
    <View style={styles.info}>
      <View style={styles.infoIcon}>
        <MaterialCommunityIcons name={icon} size={18} color={iconColor} />
      </View>
      <AppText style={styles.infoValue}>{value}</AppText>
      <AppText style={styles.infoLabel}>{label}</AppText>
    </View>
  );
});

const RecipeHeroInner = ({
  titulo,
  descripcion,
  imagen,
  tiempo,
  porciones,
  dificultad,
  esFavorito,
  onToggleFavorito,
  onCook,
  costoPorPorcion,
}: Props) => {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const scaleRef = useRef(new Animated.Value(1));
  const scale = scaleRef.current;

  const imageSource = useMemo(() => normalizarFuenteImagen(imagen), [imagen]);

  const nivelGasto = useMemo(() => {
    if (typeof costoPorPorcion !== 'number' || costoPorPorcion <= 0) return null;
    return getNivelGasto(costoPorPorcion, theme);
  }, [costoPorPorcion, theme]);

  const dificultadLabel = DIFICULTAD_LABELS[dificultad] ?? dificultad;
  const dificultadIcon = DIFICULTAD_ICONS[dificultad] ?? 'star-four-points';

  const animarFavorito = useCallback(() => {
    Animated.sequence([
      Animated.timing(scale, { toValue: 1.22, duration: 120, useNativeDriver: true }),
      Animated.timing(scale, { toValue: 1, duration: 140, useNativeDriver: true }),
    ]).start();
    onToggleFavorito();
  }, [onToggleFavorito, scale]);

  const handleBack = useCallback(() => {
    router.back();
  }, []);

  return (
    <View style={styles.card}>
      <View style={styles.imageWrap}>
        {imageSource ? (
          <Image
            source={imageSource}
            style={styles.image}
            contentFit="cover"
            transition={200}
            cachePolicy="memory-disk"
            priority="high"
            accessibilityLabel={`Imagen de ${titulo}`}
          />
        ) : (
          <View style={styles.placeholder}>
            <MaterialCommunityIcons name="food-outline" size={70} color={theme.accent} />
            <AppText style={styles.placeholderText}>Chef Luna</AppText>
          </View>
        )}

        <View style={styles.imageOverlay} />

        <TouchableOpacity
          activeOpacity={0.84}
          style={styles.backButton}
          onPress={handleBack}
          accessibilityLabel="Volver"
        >
          <MaterialCommunityIcons name="arrow-left" size={23} color="#FFFFFF" />
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.84}
          style={[styles.favoriteButton, esFavorito && styles.favoriteButtonActive]}
          onPress={animarFavorito}
          accessibilityLabel={esFavorito ? 'Quitar de favoritos' : 'Agregar a favoritos'}
        >
          <Animated.View style={{ transform: [{ scale }] }}>
            <MaterialCommunityIcons
              name={esFavorito ? 'heart' : 'heart-outline'}
              size={23}
              color={esFavorito ? theme.accent : '#FFFFFF'}
            />
          </Animated.View>
        </TouchableOpacity>

        <View style={styles.chefBadge}>
          <MaterialCommunityIcons name="chef-hat" size={14} color={theme.accent} />
          <AppText style={styles.chefBadgeText}>CHEF LUNA</AppText>
        </View>

        <View style={styles.imageContent}>
          <View style={styles.imageTopRow}>
            <AppText style={styles.imageEyebrow}>RECETA SELECCIONADA</AppText>

            {nivelGasto && (
              <View
                style={[
                  styles.gastoBadge,
                  { backgroundColor: nivelGasto.bg, borderColor: nivelGasto.border },
                ]}
              >
                <MaterialCommunityIcons name={nivelGasto.icon} size={11} color={nivelGasto.color} />
                <AppText style={[styles.gastoBadgeText, { color: nivelGasto.color }]}>
                  {nivelGasto.label}
                </AppText>
              </View>
            )}
          </View>

          <AppText style={styles.title}>{titulo}</AppText>
        </View>
      </View>

      <View style={styles.content}>
        <AppText style={styles.descripcion}>{descripcion}</AppText>

        <View style={styles.infoCard}>
          <InfoItem icon="clock-outline" label="TIEMPO" value={`${tiempo} min`} styles={styles} iconColor={theme.accent} />
          <View style={styles.infoDivider} />
          <InfoItem icon="account-group-outline" label="PORCIONES" value={`${porciones}`} styles={styles} iconColor={theme.accent} />
          <View style={styles.infoDivider} />
          <InfoItem icon={dificultadIcon} label="NIVEL" value={dificultadLabel} styles={styles} iconColor={theme.accent} />
        </View>

        <View style={styles.readyStrip}>
          <View style={styles.readyIcon}>
            <MaterialCommunityIcons name="fire" size={19} color={theme.accent} />
          </View>
          <View style={styles.readyContent}>
            <AppText style={styles.readyEyebrow}>SIGUIENTE PASO</AppText>
            <AppText style={styles.readyTitle}>Cocina acompañado por Chef Luna</AppText>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={23} color={theme.textMuted} />
        </View>

        <AppButton style={styles.button} onPress={onCook}>
          Empezar a cocinar
        </AppButton>
      </View>
    </View>
  );
};

export const RecipeHero = React.memo(RecipeHeroInner);

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    card: {
      marginBottom: Spacing.lg,
      backgroundColor: theme.card,
      borderRadius: 28,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      overflow: 'hidden',
      shadowColor: '#000',
      shadowOpacity: 0.38,
      shadowRadius: 22,
      shadowOffset: { width: 0, height: 12 },
      elevation: 10,
    },
    imageWrap: { position: 'relative', height: 390, backgroundColor: theme.inputBg },
    image: { width: '100%', height: '100%' },
    imageOverlay: {
      ...StyleSheet.absoluteFill,
      backgroundColor: 'rgba(10, 6, 4, 0.35)',
    },
    placeholder: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: theme.inputBg,
    },
    placeholderText: {
      marginTop: 10,
      color: theme.accent,
      fontSize: 13,
      fontWeight: '900',
      letterSpacing: 1,
    },
    backButton: {
      position: 'absolute',
      top: 18,
      left: 18,
      width: 46,
      height: 46,
      borderRadius: 16,
      backgroundColor: 'rgba(0, 0, 0, 0.72)',
      borderWidth: 1,
      borderColor: 'rgba(255, 255, 255, 0.15)',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 10,
      ...Shadows.card,
    },
    favoriteButton: {
      position: 'absolute',
      top: 18,
      right: 18,
      width: 46,
      height: 46,
      borderRadius: 16,
      backgroundColor: 'rgba(0, 0, 0, 0.72)',
      borderWidth: 1,
      borderColor: 'rgba(255, 255, 255, 0.15)',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 10,
      ...Shadows.card,
    },
    favoriteButtonActive: {
      backgroundColor: theme.accent + '33',
      borderColor: theme.accent,
    },
    chefBadge: {
      position: 'absolute',
      top: 78,
      left: 18,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      paddingHorizontal: 11,
      paddingVertical: 7,
      borderRadius: 999,
      backgroundColor: 'rgba(0, 0, 0, 0.72)',
      borderWidth: 1,
      borderColor: theme.accent + '55',
    },
    chefBadgeText: {
      color: theme.accent,
      fontSize: 8,
      fontWeight: '900',
      letterSpacing: 1.4,
    },
    imageContent: { position: 'absolute', left: 20, right: 20, bottom: 24 },
    imageTopRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 10,
    },
    imageEyebrow: {
      color: theme.accent,
      fontSize: 9,
      fontWeight: '900',
      letterSpacing: 1.8,
    },
    gastoBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
      paddingHorizontal: 9,
      paddingVertical: 5,
      borderRadius: 999,
      borderWidth: 1,
    },
    gastoBadgeText: {
      fontSize: 9,
      fontWeight: '900',
      letterSpacing: 1,
      textTransform: 'uppercase',
    },
    title: {
      color: '#FFFFFF',
      fontSize: 32,
      fontWeight: '900',
      lineHeight: 38,
      marginTop: 6,
      textShadowColor: 'rgba(0,0,0,0.65)',
      textShadowOffset: { width: 0, height: 2 },
      textShadowRadius: 8,
    },
    content: { padding: 20 },
    descripcion: { color: theme.textMuted, fontSize: 15, lineHeight: 23 },
    infoCard: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.inputBg,
      borderRadius: Radius.xl,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      marginTop: 20,
      paddingVertical: 14,
      paddingHorizontal: 8,
    },
    info: { flex: 1, alignItems: 'center' },
    infoIcon: {
      width: 32,
      height: 32,
      borderRadius: 11,
      backgroundColor: theme.card,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 7,
    },
    infoValue: { color: theme.text, fontSize: 13, fontWeight: '900' },
    infoLabel: {
      color: theme.textMuted,
      fontSize: 7,
      fontWeight: '900',
      letterSpacing: 1,
      marginTop: 3,
    },
    infoDivider: { width: 1, height: 50, backgroundColor: theme.divider },
    readyStrip: {
      marginTop: 14,
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.inputBg,
      borderRadius: 17,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 12,
    },
    readyIcon: {
      width: 40,
      height: 40,
      borderRadius: 13,
      backgroundColor: theme.card,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 10,
    },
    readyContent: { flex: 1 },
    readyEyebrow: {
      color: theme.accent,
      fontSize: 7,
      fontWeight: '900',
      letterSpacing: 1.2,
    },
    readyTitle: { color: theme.text, fontSize: 12, fontWeight: '900', marginTop: 2 },
    button: { marginTop: 16 },
  });