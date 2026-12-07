import React, { useCallback, useMemo, useRef } from 'react';

import {
  View,
  StyleSheet,
  TouchableOpacity,
  Animated,
  type ImageSourcePropType,
} from 'react-native';

// 👇 expo-image + su tipo de source (para normalizar sin `any`)
import { Image, type ImageProps } from 'expo-image';
import { router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { AppButton } from '@/components/ui/AppButton';
import { AppText } from '@/components/ui/AppText';

import {
  Radius,
  Shadows,
  Spacing,
} from '@/constants/theme';

// ======================================================
// 🧩 Tipos
// ======================================================

type IconName = React.ComponentProps<typeof MaterialCommunityIcons>['name'];

type Props = {
  titulo: string;
  descripcion: string;
  /** Acepta string, require(), objeto o incluso array (usamos el primero). */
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

// ======================================================
// 🖼️ Helper: normalizar cualquier fuente al tipo de expo-image
//    - string  → uri
//    - number  → require()
//    - objeto  → ImageURISource
//    - array   → tomamos el primero (readonly → mutable)
// ======================================================

type ExpoImageSource = ImageProps['source'];

function normalizarFuenteImagen(
  imagen: ImageSourcePropType | string | number | null | undefined,
): ExpoImageSource | undefined {
  if (imagen == null) return undefined;
  if (typeof imagen === 'string') return imagen;
  if (typeof imagen === 'number') return imagen;
  if (Array.isArray(imagen)) {
    // RN tipa los arrays como readonly; en runtime son mutables.
    // En el hero mostramos UNA sola imagen → tomamos la primera.
    return (imagen as ReadonlyArray<ExpoImageSource>)[0] as ExpoImageSource | undefined;
  }
  return imagen as ExpoImageSource;
}

// ======================================================
// 💰 Niveles de gasto (constantes → 0 allocs por render)
// ======================================================

const NIVEL_ECONOMICO: NivelGasto = {
  label: 'Económica',
  color: '#9BC78A',
  bg: 'rgba(143, 178, 118, 0.20)',
  border: 'rgba(143, 178, 118, 0.55)',
  icon: 'piggy-bank-outline',
};

const NIVEL_MODERADO: NivelGasto = {
  label: 'Moderada',
  color: '#F2B35B',
  bg: 'rgba(242, 179, 91, 0.20)',
  border: 'rgba(242, 179, 91, 0.55)',
  icon: 'cash',
};

const NIVEL_ESPECIAL: NivelGasto = {
  label: 'Especial',
  color: '#EFA15F',
  bg: 'rgba(232, 138, 93, 0.22)',
  border: 'rgba(232, 138, 93, 0.60)',
  icon: 'star-four-points',
};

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

function getNivelGasto(costo: number): NivelGasto {
  if (costo <= 15) return NIVEL_ECONOMICO;
  if (costo <= 30) return NIVEL_MODERADO;
  return NIVEL_ESPECIAL;
}

// ======================================================
// 🧩 InfoItem (memoizado)
// ======================================================

type InfoItemProps = {
  icon: IconName;
  label: string;
  value: string;
};

const InfoItem = React.memo(function InfoItem({ icon, label, value }: InfoItemProps) {
  return (
    <View style={styles.info}>
      <View style={styles.infoIcon}>
        <MaterialCommunityIcons name={icon} size={18} color="#D7A86E" />
      </View>
      <AppText style={styles.infoValue}>{value}</AppText>
      <AppText style={styles.infoLabel}>{label}</AppText>
    </View>
  );
});

// ======================================================
// 🌙 RecipeHero
// ======================================================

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
  // Animated.Value estable (nunca se recrea)
  const scaleRef = useRef(new Animated.Value(1));
  const scale = scaleRef.current;

  // Fuente normalizada memoizada
  const imageSource = useMemo(() => normalizarFuenteImagen(imagen), [imagen]);

  // Nivel de gasto memoizado
  const nivelGasto = useMemo(() => {
    if (typeof costoPorPorcion !== 'number' || costoPorPorcion <= 0) return null;
    return getNivelGasto(costoPorPorcion);
  }, [costoPorPorcion]);

  // Lookups O(1)
  const dificultadLabel = DIFICULTAD_LABELS[dificultad] ?? dificultad;
  const dificultadIcon = DIFICULTAD_ICONS[dificultad] ?? 'star-four-points';

  // Handlers estables
  const animarFavorito = useCallback(() => {
    Animated.sequence([
      Animated.timing(scale, {
        toValue: 1.22,
        duration: 120,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1,
        duration: 140,
        useNativeDriver: true,
      }),
    ]).start();

    onToggleFavorito();
  }, [onToggleFavorito, scale]);

  const handleBack = useCallback(() => {
    router.back();
  }, []);

  return (
    <View style={styles.card}>
      {/* =================================================
          IMAGEN
      ================================================= */}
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
            <MaterialCommunityIcons name="food-outline" size={70} color="#F2B35B" />
            <AppText style={styles.placeholderText}>Chef Luna</AppText>
          </View>
        )}

        <View style={styles.imageOverlay} />

        {/* BACK */}
        <TouchableOpacity
          activeOpacity={0.84}
          style={styles.backButton}
          onPress={handleBack}
          accessibilityLabel="Volver"
        >
          <MaterialCommunityIcons name="arrow-left" size={23} color="#FFF3DD" />
        </TouchableOpacity>

        {/* FAVORITO */}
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
              color={esFavorito ? '#F2B35B' : '#FFF3DD'}
            />
          </Animated.View>
        </TouchableOpacity>

        {/* BADGE CHEF LUNA */}
        <View style={styles.chefBadge}>
          <MaterialCommunityIcons name="chef-hat" size={14} color="#F2B35B" />
          <AppText style={styles.chefBadgeText}>CHEF LUNA</AppText>
        </View>

        {/* TÍTULO */}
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
                <MaterialCommunityIcons
                  name={nivelGasto.icon}
                  size={11}
                  color={nivelGasto.color}
                />
                <AppText style={[styles.gastoBadgeText, { color: nivelGasto.color }]}>
                  {nivelGasto.label}
                </AppText>
              </View>
            )}
          </View>

          <AppText style={styles.title}>{titulo}</AppText>
        </View>
      </View>

      {/* =================================================
          CONTENIDO
      ================================================= */}
      <View style={styles.content}>
        <AppText style={styles.descripcion}>{descripcion}</AppText>

        <View style={styles.infoCard}>
          <InfoItem icon="clock-outline" label="TIEMPO" value={`${tiempo} min`} />
          <View style={styles.infoDivider} />
          <InfoItem icon="account-group-outline" label="PORCIONES" value={`${porciones}`} />
          <View style={styles.infoDivider} />
          <InfoItem icon={dificultadIcon} label="NIVEL" value={dificultadLabel} />
        </View>

        <View style={styles.readyStrip}>
          <View style={styles.readyIcon}>
            <MaterialCommunityIcons name="fire" size={19} color="#F2B35B" />
          </View>
          <View style={styles.readyContent}>
            <AppText style={styles.readyEyebrow}>SIGUIENTE PASO</AppText>
            <AppText style={styles.readyTitle}>Cocina acompañado por Chef Luna</AppText>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={23} color="#9D7256" />
        </View>

        <AppButton style={styles.button} onPress={onCook}>
          Empezar a cocinar
        </AppButton>
      </View>
    </View>
  );
};

export const RecipeHero = React.memo(RecipeHeroInner);

// ======================================================
// 🎨 STYLES
// ======================================================

const styles = StyleSheet.create({
  card: {
    marginBottom: Spacing.lg,
    backgroundColor: '#17100C',
    borderRadius: 28,
    borderWidth: 1,
    borderColor: '#5C3D2D',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.38,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 12 },
    elevation: 10,
  },

  // Imagen
  imageWrap: {
    position: 'relative',
    height: 390,
    backgroundColor: '#20150F',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(10, 6, 4, 0.24)',
  },
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2A1B14',
  },
  placeholderText: {
    marginTop: 10,
    color: '#D7A86E',
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 1,
  },

  // Acciones superiores
  backButton: {
    position: 'absolute',
    top: 18,
    left: 18,
    width: 46,
    height: 46,
    borderRadius: 16,
    backgroundColor: 'rgba(35, 21, 14, 0.90)',
    borderWidth: 1,
    borderColor: '#8A5A35',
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
    backgroundColor: 'rgba(35, 21, 14, 0.90)',
    borderWidth: 1,
    borderColor: '#8A5A35',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
    ...Shadows.card,
  },
  favoriteButtonActive: {
    backgroundColor: '#3B2518',
    borderColor: '#F2B35B',
  },

  // Badge Chef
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
    backgroundColor: 'rgba(30, 18, 12, 0.88)',
    borderWidth: 1,
    borderColor: '#6F4932',
  },
  chefBadgeText: {
    color: '#F2B35B',
    fontSize: 8,
    fontWeight: '900',
    letterSpacing: 1.4,
  },

  // Contenido sobre imagen
  imageContent: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 24,
  },
  imageTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  imageEyebrow: {
    color: '#F2B35B',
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
    color: '#FFF7EB',
    fontSize: 32,
    fontWeight: '900',
    lineHeight: 38,
    marginTop: 6,
    textShadowColor: 'rgba(0,0,0,0.65)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },

  // Contenido
  content: {
    padding: 20,
  },
  descripcion: {
    color: '#D8BFA8',
    fontSize: 15,
    lineHeight: 23,
  },

  // Info
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#211610',
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: '#4B3326',
    marginTop: 20,
    paddingVertical: 14,
    paddingHorizontal: 8,
  },
  info: {
    flex: 1,
    alignItems: 'center',
  },
  infoIcon: {
    width: 32,
    height: 32,
    borderRadius: 11,
    backgroundColor: '#332219',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 7,
  },
  infoValue: {
    color: '#FFF3DD',
    fontSize: 13,
    fontWeight: '900',
  },
  infoLabel: {
    color: '#8F745F',
    fontSize: 7,
    fontWeight: '900',
    letterSpacing: 1,
    marginTop: 3,
  },
  infoDivider: {
    width: 1,
    height: 50,
    backgroundColor: '#473126',
  },

  // Ready strip
  readyStrip: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#201610',
    borderRadius: 17,
    borderWidth: 1,
    borderColor: '#443027',
    padding: 12,
  },
  readyIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: '#392319',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  readyContent: {
    flex: 1,
  },
  readyEyebrow: {
    color: '#9D7256',
    fontSize: 7,
    fontWeight: '900',
    letterSpacing: 1.2,
  },
  readyTitle: {
    color: '#F2DFCA',
    fontSize: 12,
    fontWeight: '900',
    marginTop: 2,
  },

  // Botón
  button: {
    marginTop: 16,
  },
});