// app/temas.tsx
import React from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  View,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { ArrowLeft, Check, Crown, FlaskConical } from 'lucide-react-native';

import { AppText } from '@/components/ui/AppText';
import { Screen } from '@/components/ui/Screen';
import { useTheme, THEMES, ThemeId } from '@/context/ThemeContext';
import { usePremium } from '@/context/PremiumContext';

// 🎨 TEMAS GRATIS — los primeros 4 de `allThemes` son gratis.
// Si quieres otros, reordena `allThemes` en ThemeContext o ajusta
// el conteo aquí.
const TEMAS_GRATIS_COUNT = 4;

export default function TemasScreen() {
  const {
    mode,
    colors: theme,
    unlockedThemes,
    setTheme,
    unlockTheme,
    allThemes,
  } = useTheme();
  const { isPremium, esBeta } = usePremium();
  const efectivoPremium = isPremium || esBeta;

  // ¿Es uno de los 4 temas gratis (por posición)?
  const esTemaGratis = (temaId: ThemeId): boolean => {
    const idx = allThemes.findIndex((t) => t.id === temaId);
    return idx >= 0 && idx < TEMAS_GRATIS_COUNT;
  };

  // ¿Está desbloqueado? Premium desbloquea todo; si no, los 4 gratis
  // y los que ya se hubieran desbloqueado antes (compat con logros).
  const estaDesbloqueado = (temaId: ThemeId): boolean => {
    if (efectivoPremium) return true;
    if (esTemaGratis(temaId)) return true;
    if (unlockedThemes.includes(temaId)) return true;
    return false;
  };

  // 🧪 Solo dev: desbloquea todos los temas
  const desbloquearTodoDev = async () => {
    for (const t of allThemes) {
      if (!unlockedThemes.includes(t.id as ThemeId)) {
        await unlockTheme(t.id as ThemeId);
      }
    }
    Alert.alert('Modo prueba', 'Todos los temas han sido desbloqueados.');
  };

  const gratisCount = Math.min(TEMAS_GRATIS_COUNT, allThemes.length);
  const bloqueados = allThemes.filter((t) => !estaDesbloqueado(t.id as ThemeId)).length;

  return (
    <Screen style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity
          activeOpacity={0.8}
          style={[
            styles.backButton,
            { backgroundColor: theme.iconBg, borderColor: theme.cardBorder },
          ]}
          onPress={() => router.back()}
        >
          <ArrowLeft size={22} color={theme.text} strokeWidth={2.5} />
        </TouchableOpacity>

        <AppText style={[styles.title, { color: theme.text }]}>Temas</AppText>

        <View style={{ width: 44 }} />
      </View>

      <AppText style={[styles.subtitle, { color: theme.textMuted }]}>
        {efectivoPremium
          ? 'Tienes todos los temas desbloqueados con Premium. Elige el que más te guste.'
          : `Tienes ${gratisCount} temas gratis disponibles. Desbloquea los ${bloqueados} restantes con Premium.`}
      </AppText>

      {/* 🧪 BOTÓN SOLO DEV */}
      {__DEV__ && (
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={desbloquearTodoDev}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            backgroundColor: theme.iconBg,
            borderWidth: 1,
            borderColor: theme.accent,
            borderRadius: 14,
            paddingVertical: 12,
            marginBottom: 18,
          }}
        >
          <FlaskConical size={16} color={theme.accent} />
          <AppText style={{ color: theme.accent, fontWeight: '900', fontSize: 12 }}>
            MODO PRUEBA: Desbloquear todos los temas
          </AppText>
        </TouchableOpacity>
      )}

      {/* TARJETAS */}
      <View style={{ gap: 16 }}>
        {allThemes.map((t) => {
          const tColors = THEMES[t.id];
          const unlocked = estaDesbloqueado(t.id as ThemeId);
          const active = mode === t.id;
          const gratis = esTemaGratis(t.id as ThemeId);

          return (
            <View
              key={t.id}
              style={[
                styles.card,
                {
                  backgroundColor: tColors.card,
                  borderColor: active ? tColors.accent : tColors.cardBorder,
                },
              ]}
            >
              {/* Preview multicolor joya */}
              <View
                style={{
                  height: 132,
                  borderRadius: 16,
                  backgroundColor: tColors.background,
                  marginBottom: 14,
                  padding: 14,
                  justifyContent: 'space-between',
                }}
              >
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <View style={{ flexDirection: 'row', gap: 5 }}>
                    <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: tColors.accent }} />
                    <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: tColors.accent2 }} />
                    <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: tColors.accent3 }} />
                  </View>

                  <View
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: 15,
                      backgroundColor: tColors.iconBg,
                      borderWidth: 1,
                      borderColor: tColors.cardBorder,
                    }}
                  />
                </View>

                <View style={{ flexDirection: 'row', gap: 8 }}>
                  {[tColors.accent, tColors.accent2, tColors.accent3].map((c, i) => (
                    <View
                      key={i}
                      style={{
                        flex: 1,
                        height: 42,
                        borderRadius: 10,
                        backgroundColor: tColors.card,
                        borderWidth: 1,
                        borderColor: c,
                        borderBottomWidth: 3,
                        padding: 6,
                        justifyContent: 'space-between',
                      }}
                    >
                      <View
                        style={{
                          width: 14,
                          height: 14,
                          borderRadius: 4,
                          backgroundColor: c + '33',
                        }}
                      />
                      <View
                        style={{
                          width: '65%',
                          height: 5,
                          borderRadius: 3,
                          backgroundColor: tColors.text,
                          opacity: 0.75,
                        }}
                      />
                    </View>
                  ))}
                </View>

                <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
                  <View style={{ width: 26, height: 26, borderRadius: 8, backgroundColor: tColors.accent }} />
                  <View style={{ width: 26, height: 26, borderRadius: 8, backgroundColor: tColors.accent2 }} />
                  <View style={{ width: 26, height: 26, borderRadius: 8, backgroundColor: tColors.accent3 }} />
                </View>
              </View>

              {/* Nombre + emoji */}
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <AppText style={{ fontSize: 28 }}>{t.emoji}</AppText>
                <View style={{ flex: 1 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                    <AppText style={{ color: tColors.text, fontSize: 17, fontWeight: '900' }}>
                      {t.label}
                    </AppText>
                    {gratis && !efectivoPremium && (
                      <View
                        style={{
                          paddingHorizontal: 6,
                          paddingVertical: 2,
                          borderRadius: 6,
                          borderWidth: 1,
                          borderColor: tColors.success,
                          backgroundColor: tColors.successBg,
                        }}
                      >
                        <AppText
                          style={{
                            color: tColors.success,
                            fontSize: 8,
                            fontWeight: '900',
                            letterSpacing: 0.5,
                          }}
                        >
                          GRATIS
                        </AppText>
                      </View>
                    )}
                  </View>

                  {active && (
                    <AppText style={{ color: tColors.accent, fontSize: 11, marginTop: 2, fontWeight: '800' }}>
                      Tema actual
                    </AppText>
                  )}
                  {!active && unlocked && (
                    <AppText style={{ color: tColors.textMuted, fontSize: 11, marginTop: 2, fontWeight: '600' }}>
                      {efectivoPremium
                        ? 'Desbloqueado con Premium'
                        : gratis
                          ? 'Incluido gratis'
                          : 'Disponible para ti'}
                    </AppText>
                  )}
                  {!unlocked && (
                    <AppText style={{ color: tColors.textMuted, fontSize: 11, marginTop: 2, fontWeight: '600' }}>
                      🔒 Bloqueado · Premium
                    </AppText>
                  )}
                </View>
              </View>

              {/* Botones */}
              {active ? (
                <View
                  style={[
                    styles.button,
                    {
                      backgroundColor: tColors.accent + '20',
                      borderColor: tColors.accent,
                      borderWidth: 1,
                    },
                  ]}
                >
                  <Check size={16} color={tColors.accent} strokeWidth={3} />
                  <AppText style={{ color: tColors.accent, fontWeight: '900', fontSize: 13 }}>
                    Tema actual
                  </AppText>
                </View>
              ) : unlocked ? (
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[styles.button, { backgroundColor: tColors.accent }]}
                  onPress={() => setTheme(t.id as ThemeId)}
                >
                  <AppText style={{ color: tColors.primaryText, fontWeight: '900', fontSize: 13 }}>
                    Usar este tema
                  </AppText>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[styles.button, { backgroundColor: tColors.accent }]}
                  onPress={() => router.push('/premium')}
                >
                  <Crown size={15} color={tColors.primaryText} strokeWidth={2.5} />
                  <AppText style={{ color: tColors.primaryText, fontWeight: '900', fontSize: 13 }}>
                    Desbloquear con Premium
                  </AppText>
                </TouchableOpacity>
              )}
            </View>
          );
        })}
      </View>

      <View style={{ height: 120 }} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 20, paddingTop: 50, paddingBottom: 120 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontSize: 22, fontWeight: '900' },
  subtitle: {
    fontSize: 12,
    lineHeight: 17,
    marginBottom: 16,
    paddingHorizontal: 4,
  },
  card: {
    borderRadius: 22,
    borderWidth: 2,
    padding: 14,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    height: 46,
    borderRadius: 14,
  },
});