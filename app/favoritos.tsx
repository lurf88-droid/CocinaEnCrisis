import React, { useMemo, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { formatearTiempo } from '@/data/recetas';
import { router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { useIngredientes } from '@/context/IngredientesContext';
import { useCiudad } from '@/hooks/use-ciudad';
import { CiudadSelector } from '@/components/ciudad-selector';
import { RecetaCard } from '@/components/receta-card';
import { AppText } from '@/components/ui/AppText';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';

import { Radius, Spacing } from '@/constants/theme';

export default function FavoritosScreen() {
  const { favoritos } = useIngredientes();
  const { recetasConCosto } = useCiudad();
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const [busqueda, setBusqueda] = useState('');

  const recetasFavoritas = useMemo(() => {
    return recetasConCosto.filter((receta) => favoritos.includes(receta.id));
  }, [favoritos, recetasConCosto]);

  const recetasFiltradas = useMemo(() => {
    const texto = busqueda.trim().toLowerCase();
    if (!texto) return recetasFavoritas;
    return recetasFavoritas.filter(
      (receta) =>
        receta.titulo.toLowerCase().includes(texto) ||
        receta.descripcion?.toLowerCase().includes(texto) ||
        receta.cocina?.toLowerCase().includes(texto),
    );
  }, [busqueda, recetasFavoritas]);

  const estadisticas = useMemo(() => {
    if (recetasFavoritas.length === 0) {
      return { masRapida: null, masBarata: null, promedio: 0 };
    }
    const masRapida = [...recetasFavoritas].sort(
      (a, b) => a.tiempoMinutos - b.tiempoMinutos,
    )[0];
    const masBarata = [...recetasFavoritas].sort(
      (a, b) => a.costoTotal - b.costoTotal,
    )[0];
    const promedio =
      recetasFavoritas.reduce((total, receta) => total + receta.costoTotal, 0) /
      recetasFavoritas.length;
    return { masRapida, masBarata, promedio };
  }, [recetasFavoritas]);

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {/* HERO */}
      <View style={styles.hero}>
        <View style={styles.heroTop}>
          <View style={styles.heroIcon}>
            <MaterialCommunityIcons name="heart" size={28} color={theme.accent} />
          </View>
          <View style={styles.heroContent}>
            <AppText style={styles.eyebrow}>TU RECETARIO</AppText>
            <AppText style={styles.heroTitle}>Mis favoritos</AppText>
          </View>
          <View style={styles.totalBadge}>
            <AppText style={styles.totalValue}>{recetasFavoritas.length}</AppText>
            <AppText style={styles.totalLabel}>GUARDADAS</AppText>
          </View>
        </View>

        <AppText style={styles.heroDescription}>
          Aquí viven las recetas que ya ganaron un lugar en tu cocina.
        </AppText>

        <View style={styles.regionRow}>
          <CiudadSelector />
        </View>
      </View>

      {/* STATS */}
      {recetasFavoritas.length > 0 && (
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <MaterialCommunityIcons name="heart-outline" size={20} color={theme.accent} />
            <AppText style={styles.statValue}>{recetasFavoritas.length}</AppText>
            <AppText style={styles.statLabel}>FAVORITAS</AppText>
          </View>

          <View style={styles.statCard}>
            <MaterialCommunityIcons name="clock-fast" size={20} color={theme.accent} />
            <AppText style={styles.statValue}>
              {estadisticas.masRapida ? `${formatearTiempo(estadisticas.masRapida.tiempoMinutos)}` : '—'}
            </AppText>
            <AppText style={styles.statLabel}>MÁS RÁPIDA</AppText>
          </View>

          <View style={styles.statCard}>
            <MaterialCommunityIcons name="cash" size={20} color={theme.success} />
            <AppText style={styles.statValue}>
              ${estadisticas.masBarata ? Math.round(estadisticas.masBarata.costoTotal) : 0}
            </AppText>
            <AppText style={styles.statLabel}>MÁS BARATA</AppText>
          </View>
        </View>
      )}

      {/* SEARCH */}
      {recetasFavoritas.length > 0 && (
        <View style={styles.searchSection}>
          <AppText style={styles.sectionEyebrow}>TU COLECCIÓN</AppText>
          <AppText style={styles.sectionTitle}>Encuentra una favorita</AppText>

          <View style={styles.searchBox}>
            <MaterialCommunityIcons name="magnify" size={21} color={theme.textMuted} />
            <TextInput
              value={busqueda}
              onChangeText={setBusqueda}
              placeholder="Buscar entre tus recetas..."
              placeholderTextColor={theme.textMuted}
              style={styles.searchInput}
            />
            {busqueda.length > 0 && (
              <TouchableOpacity onPress={() => setBusqueda('')}>
                <MaterialCommunityIcons name="close-circle" size={20} color={theme.textMuted} />
              </TouchableOpacity>
            )}
          </View>
        </View>
      )}

      {/* LIST HEADER */}
      {recetasFavoritas.length > 0 && (
        <View style={styles.listHeader}>
          <View>
            <AppText style={styles.sectionEyebrow}>GUARDADAS</AppText>
            <AppText style={styles.sectionTitle}>Recetas que quieres repetir</AppText>
          </View>
          <View style={styles.countBadge}>
            <AppText style={styles.countBadgeText}>{recetasFiltradas.length}</AppText>
          </View>
        </View>
      )}

      {/* RECETAS */}
      {recetasFiltradas.length > 0 && (
        <View style={styles.recipesList}>
          {recetasFiltradas.map((receta) => (
            <View key={receta.id} style={styles.recipeWrapper}>
              <RecetaCard receta={receta} />
            </View>
          ))}
        </View>
      )}

      {/* EMPTY SEARCH */}
      {recetasFavoritas.length > 0 && recetasFiltradas.length === 0 && (
        <View style={styles.searchEmpty}>
          <View style={styles.emptyIcon}>
            <MaterialCommunityIcons name="magnify-close" size={34} color={theme.accent} />
          </View>
          <AppText style={styles.emptyTitle}>No encontré esa favorita</AppText>
          <AppText style={styles.emptyText}>
            Prueba otro nombre o limpia la búsqueda.
          </AppText>
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => setBusqueda('')}
          >
            <AppText style={styles.secondaryButtonText}>Limpiar búsqueda</AppText>
          </TouchableOpacity>
        </View>
      )}

      {/* EMPTY FAVORITES */}
      {recetasFavoritas.length === 0 && (
        <View style={styles.emptyState}>
          <View style={styles.emptyIconLarge}>
            <MaterialCommunityIcons name="heart-outline" size={40} color={theme.accent} />
          </View>
          <AppText style={styles.emptyEyebrow}>TU RECETARIO ESTÁ VACÍO</AppText>
          <AppText style={styles.emptyTitleLarge}>
            Guarda las recetas que sí quieres volver a cocinar
          </AppText>
          <AppText style={styles.emptyDescription}>
            Cuando encuentres una receta que te guste, toca el corazón. Chef Luna
            la guardará aquí para que no tengas que buscarla otra vez.
          </AppText>
          <TouchableOpacity
            activeOpacity={0.86}
            style={styles.exploreButton}
            onPress={() => router.push('/(tabs)/explore')}
          >
            <MaterialCommunityIcons name="silverware-fork-knife" size={19} color={theme.primaryText} />
            <AppText style={styles.exploreButtonText}>Explorar recetas</AppText>
            <MaterialCommunityIcons name="arrow-right" size={18} color={theme.primaryText} />
          </TouchableOpacity>
        </View>
      )}

      {/* FOOTER */}
      {recetasFavoritas.length > 0 && (
        <View style={styles.footerCard}>
          <MaterialCommunityIcons name="book-heart-outline" size={24} color={theme.accent} />
          <View style={styles.footerContent}>
            <AppText style={styles.footerTitle}>Tu recetario está creciendo</AppText>
            <AppText style={styles.footerText}>
              Tienes {recetasFavoritas.length}{' '}
              {recetasFavoritas.length === 1 ? 'receta guardada' : 'recetas guardadas'}.
              Aquí puedes volver rápidamente a tus favoritas.
            </AppText>
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    container: {
      flexGrow: 1,
      paddingHorizontal: Spacing.xl,
      paddingTop: 28,
      paddingBottom: 150,
      backgroundColor: theme.background,
    },

    hero: {
      backgroundColor: theme.card,
      borderRadius: 28,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 22,
      shadowColor: '#000',
      shadowOpacity: 0.34,
      shadowRadius: 18,
      shadowOffset: { width: 0, height: 10 },
      elevation: 9,
    },
    heroTop: { flexDirection: 'row', alignItems: 'center' },
    heroIcon: {
      width: 54,
      height: 54,
      borderRadius: 18,
      backgroundColor: theme.inputBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 13,
    },
    heroContent: { flex: 1 },
    eyebrow: {
      color: theme.accent,
      fontSize: 10,
      fontWeight: '900',
      letterSpacing: 1.8,
    },
    heroTitle: { color: theme.text, fontSize: 28, fontWeight: '900', marginTop: 3 },
    totalBadge: {
      minWidth: 62,
      height: 56,
      borderRadius: 17,
      backgroundColor: theme.inputBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      alignItems: 'center',
      justifyContent: 'center',
    },
    totalValue: { color: theme.accent, fontSize: 20, fontWeight: '900' },
    totalLabel: {
      color: theme.textMuted,
      fontSize: 6,
      fontWeight: '900',
      letterSpacing: 1,
    },
    heroDescription: {
      color: theme.textMuted,
      fontSize: 15,
      lineHeight: 23,
      marginTop: 18,
    },
    regionRow: {
      marginTop: 20,
      backgroundColor: theme.inputBg,
      borderRadius: 17,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 12,
    },

    statsRow: { flexDirection: 'row', gap: 9, marginTop: 22 },
    statCard: {
      flex: 1,
      minHeight: 96,
      backgroundColor: theme.card,
      borderRadius: 17,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 13,
      justifyContent: 'space-between',
    },
    statValue: { color: theme.text, fontSize: 17, fontWeight: '900' },
    statLabel: {
      color: theme.textMuted,
      fontSize: 7,
      fontWeight: '900',
      letterSpacing: 1,
    },

    searchSection: { marginTop: 28 },
    sectionEyebrow: {
      color: theme.accent,
      fontSize: 9,
      fontWeight: '900',
      letterSpacing: 1.6,
    },
    sectionTitle: { color: theme.text, fontSize: 22, fontWeight: '900', marginTop: 3 },
    searchBox: {
      marginTop: 13,
      height: 54,
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.inputBg,
      borderRadius: 17,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      paddingHorizontal: 15,
      gap: 10,
    },
    searchInput: {
      flex: 1,
      color: theme.text,
      fontSize: 14,
      paddingVertical: 0,
    },

    listHeader: {
      marginTop: 30,
      marginBottom: 15,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
    },
    countBadge: {
      minWidth: 36,
      height: 30,
      borderRadius: 999,
      backgroundColor: theme.iconBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      alignItems: 'center',
      justifyContent: 'center',
    },
    countBadgeText: { color: theme.accent, fontSize: 11, fontWeight: '900' },
    recipesList: { gap: 14 },
    recipeWrapper: { marginBottom: 2 },

    emptyState: {
      marginTop: 34,
      backgroundColor: theme.card,
      borderRadius: 27,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 28,
      alignItems: 'center',
    },
    emptyIconLarge: {
      width: 78,
      height: 78,
      borderRadius: 25,
      backgroundColor: theme.inputBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      alignItems: 'center',
      justifyContent: 'center',
    },
    emptyEyebrow: {
      color: theme.accent,
      fontSize: 8,
      fontWeight: '900',
      letterSpacing: 1.6,
      marginTop: 18,
    },
    emptyTitleLarge: {
      color: theme.text,
      fontSize: 22,
      lineHeight: 28,
      fontWeight: '900',
      textAlign: 'center',
      marginTop: 7,
    },
    emptyDescription: {
      color: theme.textMuted,
      fontSize: 13,
      lineHeight: 20,
      textAlign: 'center',
      marginTop: 10,
    },
    exploreButton: {
      marginTop: 22,
      minHeight: 48,
      borderRadius: 16,
      paddingHorizontal: 18,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      backgroundColor: theme.accent,
    },
    exploreButtonText: { color: theme.primaryText, fontSize: 12, fontWeight: '900' },

    searchEmpty: {
      marginTop: 25,
      padding: 26,
      backgroundColor: theme.card,
      borderRadius: 24,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      alignItems: 'center',
    },
    emptyIcon: {
      width: 64,
      height: 64,
      borderRadius: 21,
      backgroundColor: theme.inputBg,
      alignItems: 'center',
      justifyContent: 'center',
    },
    emptyTitle: {
      color: theme.text,
      fontSize: 18,
      fontWeight: '900',
      marginTop: 14,
    },
    emptyText: {
      color: theme.textMuted,
      fontSize: 13,
      marginTop: 6,
      textAlign: 'center',
    },
    secondaryButton: {
      marginTop: 17,
      paddingHorizontal: 16,
      paddingVertical: 10,
      borderRadius: 999,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      backgroundColor: theme.inputBg,
    },
    secondaryButtonText: { color: theme.accent, fontSize: 11, fontWeight: '900' },

    footerCard: {
      marginTop: 30,
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 12,
      backgroundColor: theme.card,
      borderRadius: Radius.xl,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 17,
    },
    footerContent: { flex: 1 },
    footerTitle: { color: theme.text, fontSize: 14, fontWeight: '900' },
    footerText: {
      color: theme.textMuted,
      fontSize: 12,
      lineHeight: 18,
      marginTop: 4,
    },
  });