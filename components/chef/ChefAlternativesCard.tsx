import { useMemo } from 'react';
import { StyleSheet, View, ScrollView, Image } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import type { ResultadoBusqueda } from '@/types/receta';
import { formatearTiempo } from '@/data/recetas';

type Props = {
  recetas: ResultadoBusqueda[];
};

export function ChefAlternativesCard({ recetas }: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  if (recetas.length === 0) return null;

  return (
    <View style={styles.card}>
      <AppText style={styles.title}>✨ Otras ideas de Chef Luna</AppText>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {recetas.map((receta, index) => (
          <View key={receta.id} style={styles.item}>
            <Image source={receta.imagen} style={styles.image} />
            <AppText style={styles.rank}>
              {index === 0 ? '🥈' : index === 1 ? '🥉' : '🍽️'}
            </AppText>
            <View style={styles.info}>
              <AppText style={styles.recipe}>{receta.titulo}</AppText>
              <AppText style={styles.detail}>
                💰 ${Math.round(receta.costoTotal)}{' · '}⏱ {formatearTiempo(receta.tiempoMinutos)}
              </AppText>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    card: {
      marginTop: 20,
      padding: 20,
      borderRadius: 28,
      backgroundColor: theme.card,
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    title: {
      color: theme.accent,
      fontSize: 18,
      fontWeight: '900',
      marginBottom: 16,
    },
    scroll: { paddingRight: 20 },
    rank: { fontSize: 26, marginBottom: 10 },
    info: { flex: 1 },
    recipe: { color: theme.text, fontSize: 16, fontWeight: '900' },
    detail: {
      marginTop: 8,
      color: theme.accent,
      fontSize: 13,
      fontWeight: '800',
    },
    image: {
      width: '100%',
      height: 90,
      borderRadius: 16,
      marginBottom: 12,
    },
    item: {
      width: 180,
      padding: 14,
      marginRight: 12,
      borderRadius: 20,
      backgroundColor: theme.inputBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
  });