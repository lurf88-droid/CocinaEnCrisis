import { useMemo } from 'react';
import { ImageBackground, StyleSheet, TouchableOpacity, View } from 'react-native';
import { router } from 'expo-router';

import { AppText } from '@/components/ui/AppText';
import { RusticButton } from '@/components/ui/rustic/RusticButton';
import { useIngredientes } from '@/context/IngredientesContext';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';

import type { ResultadoBusqueda } from '@/types/receta';

import {
  obtenerEstadoCompatibilidad,
  coloresEstadoCompatibilidad,
} from '@/utils/compatibilidad';
import { ChefEngine } from '@/services/chef-engine';
import { calcularChefScore } from '@/utils/chefScore';
import { AnimatedProgress } from '@/components/ui/AnimatedProgress';
import { InfoChip } from '@/components/ui/InfoChip';
import { formatearTiempo } from '@/data/recetas';

type Props = {
  receta: ResultadoBusqueda;
};

export function RecomendacionCard({ receta }: Props) {
  const { favoritos, toggleFavorito } = useIngredientes();
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const esFavorito = favoritos.includes(receta.id);

  const estado = obtenerEstadoCompatibilidad(receta.compatibilidad);
  const { color: estadoColor, fondo: estadoFondo } = coloresEstadoCompatibilidad(
    estado.tipo,
    theme,
  );

  const razonesChef = ChefEngine.razonamientoChef(receta, 'ahorro');
  const resumenChef = ChefEngine.resumenChef(receta);
  const puntuacionChef = calcularChefScore({
    compatibilidad: receta.compatibilidad,
    costo: receta.costoTotal,
    tiempo: receta.tiempoMinutos,
  });

  return (
    <View style={styles.card}>
      <ImageBackground
        source={receta.imagen}
        style={styles.image}
        resizeMode="cover"
      >
        <View style={styles.imageOverlay} />

        <TouchableOpacity
          onPress={() => toggleFavorito(receta.id)}
          style={styles.favoriteButton}
        >
          <AppText style={styles.favoriteIcon}>{esFavorito ? '♥' : '♡'}</AppText>
        </TouchableOpacity>

        <View style={styles.chefBadge}>
          <AppText style={styles.decisionTitle}>👨‍🍳 EL CHEF DECIDIÓ</AppText>
        </View>

        <View
          style={[
            styles.compatibilityBadge,
            { borderColor: estadoColor, backgroundColor: estadoFondo },
          ]}
        >
          <AppText style={[styles.compatibilityNumber, { color: estadoColor }]}>
            {receta.compatibilidad}%
          </AppText>
          <AppText style={[styles.compatibilityText, { color: estadoColor }]}>
            {estado.icono} {estado.texto}
          </AppText>
        </View>
      </ImageBackground>

      <View style={styles.content}>
        <AppText style={styles.title}>{receta.titulo}</AppText>

        <View style={styles.scoreBadge}>
          <AppText style={styles.scoreText}>
            🏆 Puntuación del Chef: {puntuacionChef}
          </AppText>
        </View>

        <View style={styles.progressSection}>
          <View style={styles.progressHeader}>
            <AppText style={styles.progressTitle}>Confianza del Chef</AppText>
            <AppText style={styles.progressValue}>{puntuacionChef}%</AppText>
          </View>
          <AnimatedProgress progress={puntuacionChef} />
        </View>

        <AppText style={styles.subtitle}>Rápida, casera y económica</AppText>

        <InfoChip icon="⏱" value={`${formatearTiempo(receta.tiempoMinutos)}`} />
        <InfoChip icon="👥" value={`${receta.porciones} porciones`} />
        <InfoChip icon="💰" value={`$${Math.round(receta.costoTotal)}`} />

        <View style={styles.chefDecision}>
          <AppText style={styles.decisionTitle}>👨‍🍳 Decisión del Chef</AppText>
          {razonesChef.map((razon, index) => (
            <AppText key={`razon-${index}`} style={styles.description}>
              {razon}
            </AppText>
          ))}
        </View>

        <View style={styles.summaryCard}>
          <AppText style={styles.summaryTitle}>📋 Resumen</AppText>
          {resumenChef.map((dato, index) => (
            <AppText key={`resumen-${index}`} style={styles.description}>
              {dato}
            </AppText>
          ))}
        </View>

        <RusticButton
          title="Preparar receta"
          onPress={() =>
            router.push({ pathname: '/receta/[id]', params: { id: receta.id } })
          }
        />
      </View>
    </View>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    card: {
      marginTop: 18,
      borderRadius: 28,
      overflow: 'hidden',
      backgroundColor: theme.card,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      shadowColor: '#000',
      shadowOpacity: 0.38,
      shadowRadius: 18,
      shadowOffset: { width: 0, height: 10 },
      elevation: 10,
    },
    image: {
      height: 340,
      justifyContent: 'space-between',
    },
    imageOverlay: {
      ...StyleSheet.absoluteFill,
      backgroundColor: 'rgba(0,0,0,0.22)',
    },
    favoriteButton: {
      position: 'absolute',
      top: 16,
      right: 16,
      width: 44,
      height: 44,
      borderRadius: 22,
      backgroundColor: 'rgba(0,0,0,0.65)',
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.15)',
      alignItems: 'center',
      justifyContent: 'center',
    },
    favoriteIcon: {
      color: '#FFFFFF',
      fontSize: 28,
      fontWeight: '900',
    },
    compatibilityBadge: {
      position: 'absolute',
      left: 16,
      top: 12,
      zIndex: 10,
      paddingHorizontal: 16,
      paddingVertical: 10,
      borderRadius: 18,
      borderWidth: 1,
      alignItems: 'center',
    },
    compatibilityNumber: {
      fontSize: 24,
      fontWeight: '900',
    },
    compatibilityText: {
      fontSize: 11,
      fontWeight: '900',
      textTransform: 'uppercase',
    },
    content: {
      paddingHorizontal: 18,
      paddingTop: 8,
      paddingBottom: 18,
      gap: 12,
    },
    kicker: {
      color: theme.accent,
      fontSize: 13,
      fontWeight: '900',
      letterSpacing: 1.1,
    },
    title: {
      color: theme.text,
      fontSize: 28,
      fontWeight: '900',
      lineHeight: 34,
      marginTop: 10,
    },
    subtitle: {
      color: theme.textMuted,
      fontSize: 15,
      fontWeight: '700',
    },
    metaRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 10,
    },
    description: {
      color: theme.textMuted,
      fontSize: 15,
      lineHeight: 22,
    },
    chefDecision: {
      backgroundColor: theme.inputBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      borderRadius: 16,
      padding: 14,
      gap: 6,
    },
    decisionTitle: {
      color: theme.accent,
      fontSize: 16,
      fontWeight: '900',
    },
    scoreBadge: {
      alignSelf: 'flex-start',
      backgroundColor: theme.accent + '22',
      borderWidth: 1,
      borderColor: theme.accent,
      borderRadius: 999,
      paddingHorizontal: 12,
      paddingVertical: 6,
    },
    scoreText: {
      color: theme.accent,
      fontSize: 12,
      fontWeight: '900',
    },
    progressSection: {
      gap: 8,
      paddingTop: 8,
    },
    progressHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingTop: 8,
    },
    progressTitle: {
      color: theme.text,
      fontSize: 14,
      fontWeight: '800',
    },
    progressValue: {
      color: theme.accent,
      fontSize: 42,
      fontWeight: '900',
      lineHeight: 58,
      marginTop: 10,
    },
    summaryCard: {
      backgroundColor: theme.inputBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      borderRadius: 16,
      padding: 14,
      gap: 6,
    },
    summaryTitle: {
      color: theme.accent,
      fontSize: 16,
      fontWeight: '900',
    },
    chefBadge: {
      position: 'absolute',
      top: 12,
      left: 16,
      zIndex: 10,
      backgroundColor: 'rgba(0,0,0,0.72)',
      borderWidth: 1,
      borderColor: theme.accent,
      borderRadius: 18,
      paddingHorizontal: 16,
      paddingVertical: 10,
    },
  });