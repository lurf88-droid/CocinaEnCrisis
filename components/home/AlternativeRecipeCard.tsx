import React, { useMemo } from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { AppText } from '@/components/ui/AppText';
import type { ResultadoBusqueda } from '@/types/receta';
import { formatearTiempo } from '@/data/recetas';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';

type Props = {
  receta: ResultadoBusqueda;
  onPress: () => void;
};

export function AlternativeRecipeCard({ receta, onPress }: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <TouchableOpacity activeOpacity={0.85} style={styles.card} onPress={onPress}>
      <Image source={receta.imagen} style={styles.image} />

      <View style={styles.content}>
        <AppText numberOfLines={2} style={styles.title}>
          {receta.titulo}
        </AppText>

        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <MaterialCommunityIcons
              name="clock-outline"
              size={12}
              color={theme.accent}
            />
            <AppText style={styles.metaText}>
              {formatearTiempo(receta.tiempoMinutos)}
            </AppText>
          </View>

          <View style={styles.metaItem}>
            <MaterialCommunityIcons
              name="check-decagram-outline"
              size={12}
              color={theme.success}
            />
            <AppText style={styles.metaText}>{receta.compatibilidad}%</AppText>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    card: {
      width: 160,
      backgroundColor: theme.card,
      borderRadius: 18,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      marginRight: 12,
      overflow: 'hidden',
    },
    image: {
      width: '100%',
      height: 100,
      backgroundColor: theme.inputBg,
    },
    content: {
      padding: 12,
    },
    title: {
      color: theme.text,
      fontSize: 13,
      fontWeight: '900',
      lineHeight: 18,
      height: 36,
    },
    metaRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 10,
    },
    metaItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
    },
    metaText: {
      color: theme.textMuted,
      fontSize: 10,
      fontWeight: '700',
    },
  });