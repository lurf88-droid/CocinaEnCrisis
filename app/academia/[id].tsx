// app/academia/[id].tsx
import { useMemo, useState } from 'react';
import {
  ScrollView,
  TouchableOpacity,
  View,
  StyleSheet,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { Screen } from '@/components/ui/Screen';
import { AppText } from '@/components/ui/AppText';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import { useIngredientes } from '@/context/IngredientesContext';
import {
  obtenerLeccion,
  obtenerTrack,
  calcularEstadoLeccion,
} from '@/data/academia';
import { RECETAS_POR_ID } from '@/data/recetas';

export default function LeccionDetalle() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { tecnicasUsuario, marcarLeccionLeida } = useIngredientes();

  const leccion = obtenerLeccion(String(id));
  const track = leccion ? obtenerTrack(leccion.track) : undefined;

  const aprendidas = tecnicasUsuario?.aprendidas ?? [];
  const enProgreso = tecnicasUsuario?.enProgreso ?? {};

  const [marcando, setMarcando] = useState(false);

  if (!leccion) {
    return (
      <Screen style={styles.screen}>
        <View style={styles.center}>
          <MaterialCommunityIcons
            name="book-alert-outline"
            size={40}
            color={theme.textMuted}
          />
          <AppText style={styles.notFound}>
            Lección no encontrada
          </AppText>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <AppText style={styles.backButtonText}>Volver</AppText>
          </TouchableOpacity>
        </View>
      </Screen>
    );
  }

  const estado = calcularEstadoLeccion(
    leccion.id,
    aprendidas,
    enProgreso,
  );
  const bloqueada = estado === 'bloqueada';
  const dominada = estado === 'dominada';
  const enProgresoCount = enProgreso[leccion.id] ?? 0;

  // ✅ Marcable como leída si NO tiene recetas asociadas
  const puedeMarcarLeida =
    !leccion.recetasSugeridas ||
    leccion.recetasSugeridas.length === 0;

  const prerequisitosInfo = leccion.prerequisitos.map((p) => {
    const pre = obtenerLeccion(p);
    return {
      id: p,
      nombre: pre?.nombre ?? p,
      dominada: aprendidas.includes(p),
    };
  });

  const handleMarcarLeida = () => {
    if (marcando || dominada) return;
    setMarcando(true);
    marcarLeccionLeida(leccion.id);
    setTimeout(() => setMarcando(false), 600);
  };

  return (
    <Screen style={styles.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backRow}
        >
          <MaterialCommunityIcons
            name="arrow-left"
            size={20}
            color={theme.text}
          />
          <AppText style={styles.backText}>Volver</AppText>
        </TouchableOpacity>

        {/* Badges */}
        <View style={styles.badgesRow}>
          <View
            style={[
              styles.tipoBadge,
              { backgroundColor: theme.accent + '22' },
            ]}
          >
            <AppText style={[styles.tipoBadgeText, { color: theme.accent }]}>
              {leccion.tipo.toUpperCase()}
            </AppText>
          </View>
          <View
            style={[
              styles.nivelBadge,
              {
                backgroundColor: theme.inputBg,
                borderColor: theme.cardBorder,
              },
            ]}
          >
            <AppText style={styles.nivelBadgeText}>
              Nivel {leccion.nivelChef}/5
            </AppText>
          </View>
          {track && (
            <View
              style={[
                styles.nivelBadge,
                {
                  backgroundColor: track.color + '22',
                  borderColor: track.color + '44',
                },
              ]}
            >
              <AppText
                style={[styles.nivelBadgeText, { color: track.color }]}
              >
                {track.icono} {track.nombre}
              </AppText>
            </View>
          )}
        </View>

        <AppText style={styles.nombre}>{leccion.nombre}</AppText>
        <AppText style={styles.descripcion}>{leccion.descripcion}</AppText>

        {/* Estado */}
        <View
          style={[
            styles.estadoCard,
            {
              backgroundColor: dominada
                ? theme.success + '22'
                : bloqueada
                  ? theme.card
                  : theme.accent + '15',
              borderColor: dominada
                ? theme.success + '66'
                : bloqueada
                  ? theme.cardBorder
                  : theme.accent + '44',
            },
          ]}
        >
          <MaterialCommunityIcons
            name={
              dominada
                ? 'check-circle'
                : bloqueada
                  ? 'lock-outline'
                  : enProgresoCount > 0
                    ? 'progress-clock'
                    : 'creation'
            }
            size={22}
            color={
              dominada
                ? theme.success
                : bloqueada
                  ? theme.textMuted
                  : theme.accent
            }
          />
          <View style={styles.estadoTextWrap}>
            <AppText
              style={[
                styles.estadoTitle,
                {
                  color: dominada
                    ? theme.success
                    : bloqueada
                      ? theme.textMuted
                      : theme.accent,
                },
              ]}
            >
              {dominada
                ? 'Lección dominada'
                : bloqueada
                  ? 'Lección bloqueada'
                  : enProgresoCount > 0
                    ? `En progreso · ${enProgresoCount}/2 recetas`
                    : 'Nueva para ti'}
            </AppText>
            <AppText style={styles.estadoSubtitle}>
              {dominada
                ? puedeMarcarLeida
                  ? 'Ya leíste esta lección. Puedes releerla cuando quieras.'
                  : 'Ya practicaste esta técnica en tus recetas.'
                : bloqueada
                  ? 'Primero domina las técnicas previas para desbloquearla.'
                  : enProgresoCount > 0
                    ? `Te falta ${Math.max(0, 2 - enProgresoCount)} receta(s) para dominarla.`
                    : puedeMarcarLeida
                      ? 'Lección de lectura. Marca como leída al terminar.'
                      : 'Disponible para practicar cuando quieras.'}
            </AppText>
          </View>
        </View>

        {/* Prerrequisitos */}
        {bloqueada && prerequisitosInfo.length > 0 && (
          <View style={styles.card}>
            <AppText style={styles.cardLabel}>REQUISITOS PREVIOS</AppText>
            {prerequisitosInfo.map((pre) => (
              <TouchableOpacity
                key={pre.id}
                activeOpacity={0.82}
                style={styles.prereqRow}
                onPress={() =>
                  router.push({
                    pathname: '/academia/[id]',
                    params: { id: pre.id },
                  })
                }
              >
                <MaterialCommunityIcons
                  name={
                    pre.dominada ? 'check-circle' : 'lock-outline'
                  }
                  size={18}
                  color={
                    pre.dominada ? theme.success : theme.textMuted
                  }
                />
                <AppText style={styles.prereqName}>{pre.nombre}</AppText>
                <MaterialCommunityIcons
                  name="chevron-right"
                  size={18}
                  color={theme.textMuted}
                />
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Contenido */}
        {leccion.contenido && (
          <View style={styles.card}>
            <AppText style={styles.intro}>
              {leccion.contenido.introduccion}
            </AppText>
            {leccion.contenido.bloques.map((b, i) => (
              <View key={i} style={styles.bloque}>
                <AppText style={styles.bloqueTitulo}>{b.titulo}</AppText>
                <AppText style={styles.bloqueTexto}>{b.texto}</AppText>
              </View>
            ))}
            <AppText style={styles.cierre}>
              {leccion.contenido.cierre}
            </AppText>
            {leccion.contenido.datoCurioso && (
              <View style={styles.curiosoWrap}>
                <MaterialCommunityIcons
                  name="lightbulb-outline"
                  size={16}
                  color={theme.accent}
                />
                <AppText style={styles.curioso}>
                  {leccion.contenido.datoCurioso}
                </AppText>
              </View>
            )}
          </View>
        )}

        {/* Señal correcta */}
        {!!leccion.senalCorrecta && (
          <View style={styles.card}>
            <AppText style={styles.cardLabel}>SEÑAL CORRECTA</AppText>
            <AppText style={styles.bloqueTexto}>
              {leccion.senalCorrecta}
            </AppText>
          </View>
        )}

        {/* Errores comunes */}
        {!!leccion.erroresComunes &&
          leccion.erroresComunes.length > 0 && (
            <View style={styles.card}>
              <AppText style={styles.cardLabel}>ERRORES COMUNES</AppText>
              {leccion.erroresComunes.map((e, i) => (
                <View key={i} style={styles.errorRow}>
                  <MaterialCommunityIcons
                    name="alert-circle-outline"
                    size={15}
                    color={theme.danger}
                  />
                  <AppText style={styles.errorText}>{e}</AppText>
                </View>
              ))}
            </View>
          )}

        {/* Recetas sugeridas */}
        {!!leccion.recetasSugeridas &&
          leccion.recetasSugeridas.length > 0 && (
            <View style={styles.card}>
              <AppText style={styles.cardLabel}>PRACTICA CON</AppText>
              {leccion.recetasSugeridas.map((rid) => {
                const receta = RECETAS_POR_ID.get(rid);
                const titulo = receta?.titulo ?? rid;
                return (
                  <TouchableOpacity
                    key={rid}
                    activeOpacity={0.86}
                    style={styles.recipeButton}
                    onPress={() =>
                      router.push({
                        pathname: '/receta/[id]',
                        params: { id: rid },
                      })
                    }
                  >
                    <MaterialCommunityIcons
                      name="silverware-fork-knife"
                      size={16}
                      color={theme.primaryText}
                    />
                    <AppText style={styles.recipeButtonText}>
                      {titulo}
                    </AppText>
                    <MaterialCommunityIcons
                      name="arrow-right"
                      size={15}
                      color={theme.primaryText}
                    />
                  </TouchableOpacity>
                );
              })}
            </View>
          )}

        {/* ✅ Botón "Marcar como leída" */}
        {puedeMarcarLeida && !bloqueada && (
          <View style={styles.marcarWrap}>
            {dominada ? (
              <View style={styles.marcarDone}>
                <MaterialCommunityIcons
                  name="check-circle"
                  size={20}
                  color={theme.success}
                />
                <AppText style={styles.marcarDoneText}>
                  Lección leída
                </AppText>
              </View>
            ) : (
              <TouchableOpacity
                activeOpacity={0.86}
                style={[
                  styles.marcarButton,
                  marcando && { opacity: 0.7 },
                ]}
                onPress={handleMarcarLeida}
                disabled={marcando}
              >
                <MaterialCommunityIcons
                  name="check-circle-outline"
                  size={20}
                  color={theme.primaryText}
                />
                <AppText style={styles.marcarButtonText}>
                  {marcando ? 'Marcando...' : 'Marcar como leída'}
                </AppText>
              </TouchableOpacity>
            )}
          </View>
        )}
      </ScrollView>
    </Screen>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    screen: { backgroundColor: theme.background },
    content: { padding: 20, paddingBottom: 60 },
    center: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      gap: 12,
      padding: 20,
    },
    notFound: {
      color: theme.text,
      fontSize: 16,
      fontWeight: '800',
    },
    backButton: {
      marginTop: 8,
      paddingHorizontal: 20,
      paddingVertical: 12,
      borderRadius: 12,
      backgroundColor: theme.accent,
    },
    backButtonText: {
      color: theme.primaryText,
      fontWeight: '900',
      fontSize: 13,
    },

    backRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      marginBottom: 16,
    },
    backText: { color: theme.text, fontSize: 14, fontWeight: '700' },

    badgesRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 6,
      marginBottom: 12,
    },
    tipoBadge: {
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 8,
    },
    tipoBadgeText: {
      fontSize: 9,
      fontWeight: '900',
      letterSpacing: 1,
    },
    nivelBadge: {
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 8,
      borderWidth: 1,
    },
    nivelBadgeText: {
      color: theme.textMuted,
      fontSize: 10,
      fontWeight: '800',
    },

    nombre: {
      color: theme.text,
      fontSize: 26,
      fontWeight: '900',
      lineHeight: 32,
    },
    descripcion: {
      color: theme.textMuted,
      fontSize: 14,
      lineHeight: 20,
      marginTop: 8,
    },

    estadoCard: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      borderRadius: 16,
      borderWidth: 1,
      padding: 14,
      marginTop: 18,
    },
    estadoTextWrap: { flex: 1 },
    estadoTitle: { fontSize: 13, fontWeight: '900' },
    estadoSubtitle: {
      color: theme.textMuted,
      fontSize: 11,
      lineHeight: 16,
      marginTop: 2,
    },

    card: {
      backgroundColor: theme.card,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 16,
      marginTop: 14,
    },
    cardLabel: {
      color: theme.accent,
      fontSize: 8,
      fontWeight: '900',
      letterSpacing: 1.4,
      marginBottom: 8,
    },
    intro: {
      color: theme.text,
      fontSize: 14,
      lineHeight: 21,
      fontWeight: '700',
      marginBottom: 4,
    },
    bloque: { marginTop: 14 },
    bloqueTitulo: {
      color: theme.text,
      fontSize: 14,
      fontWeight: '900',
      marginBottom: 4,
    },
    bloqueTexto: {
      color: theme.textMuted,
      fontSize: 13,
      lineHeight: 19,
    },
    cierre: {
      color: theme.text,
      fontSize: 13,
      fontStyle: 'italic',
      lineHeight: 19,
      marginTop: 14,
    },
    curiosoWrap: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 8,
      backgroundColor: theme.inputBg,
      borderRadius: 12,
      padding: 10,
      marginTop: 12,
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    curioso: {
      flex: 1,
      color: theme.textMuted,
      fontSize: 12,
      lineHeight: 18,
      fontWeight: '600',
    },

    prereqRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      paddingVertical: 10,
    },
    prereqName: {
      flex: 1,
      color: theme.text,
      fontSize: 14,
      fontWeight: '800',
    },

    errorRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 8,
      marginTop: 8,
    },
    errorText: {
      flex: 1,
      color: theme.textMuted,
      fontSize: 13,
      lineHeight: 19,
    },

    recipeButton: {
      backgroundColor: theme.accent,
      borderRadius: 12,
      padding: 12,
      marginTop: 8,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 8,
    },
    recipeButtonText: {
      flex: 1,
      color: theme.primaryText,
      fontWeight: '900',
      fontSize: 12,
    },

    marcarWrap: { marginTop: 20 },
    marcarButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      backgroundColor: theme.accent,
      borderRadius: 14,
      paddingVertical: 14,
      paddingHorizontal: 20,
    },
    marcarButtonText: {
      color: theme.primaryText,
      fontSize: 14,
      fontWeight: '900',
    },
    marcarDone: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      backgroundColor: theme.success + '22',
      borderWidth: 1,
      borderColor: theme.success + '66',
      borderRadius: 14,
      paddingVertical: 14,
      paddingHorizontal: 20,
    },
    marcarDoneText: {
      color: theme.success,
      fontSize: 14,
      fontWeight: '900',
    },
  });