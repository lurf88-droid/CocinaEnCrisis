// app/temas.tsx
import React from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { ArrowLeft, Check, Crown } from 'lucide-react-native';

import { AppText } from '@/components/ui/AppText';
import { Screen } from '@/components/ui/Screen';
import { useTheme, THEMES, ThemeId } from '@/context/ThemeContext';
import { usePremium } from '@/context/PremiumContext';

// 👇 Los únicos temas gratis de base. El resto se desbloquea con
// logros (unlockTheme desde LogrosProvider) o con Premium.
const TEMAS_BASE_GRATIS: ThemeId[] = ['dark', 'cream'];

export default function TemasScreen() {
  const {
    mode,
    colors: theme,
    unlockedThemes,
    setTheme,
    allThemes,
  } = useTheme();
  const { isPremium, esBeta } = usePremium();
  const efectivoPremium = isPremium || esBeta;

  // 👇 Igual que en ThemeContext: la fuente de verdad es unlockedThemes
  const estaDesbloqueado = (temaId: ThemeId): boolean => {
    if (efectivoPremium) return true;
    return unlockedThemes.includes(temaId);
  };

  const esTemaBaseGratis = (temaId: ThemeId): boolean =>
    TEMAS_BASE_GRATIS.includes(temaId);

  const esTemaLogro = (temaId: ThemeId): boolean =>
    !esTemaBaseGratis(temaId) && unlockedThemes.includes(temaId);

  const gratisCount = TEMAS_BASE_GRATIS.length;
  const logroCount = unlockedThemes.filter(
    (id) => !TEMAS_BASE_GRATIS.includes(id),
  ).length;
  const bloqueados = allThemes.filter(
    (t) => !estaDesbloqueado(t.id as ThemeId),
  ).length;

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
          : `Tienes ${gratisCount} temas gratis${logroCount > 0 ? ` y ${logroCount} desbloqueados por logros` : ''}. Cocina recetas para desbloquear más o desbloquea los ${bloqueados} restantes con Premium.`}
      </AppText>

      {/* TARJETAS */}
      <View style={{ gap: 16 }}>
        {allThemes.map((t) => {
          const tColors = THEMES[t.id];
          const unlocked = estaDesbloqueado(t.id as ThemeId);
          const active = mode === t.id;
          const baseGratis = esTemaBaseGratis(t.id as ThemeId);
          const porLogro = esTemaLogro(t.id as ThemeId);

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
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                    <AppText style={{ color: tColors.text, fontSize: 17, fontWeight: '900' }}>
                      {t.label}
                    </AppText>
                    {baseGratis && !efectivoPremium && (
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
                    {porLogro && !efectivoPremium && (
                      <View
                        style={{
                          paddingHorizontal: 6,
                          paddingVertical: 2,
                          borderRadius: 6,
                          borderWidth: 1,
                          borderColor: tColors.accent,
                          backgroundColor: tColors.iconBg,
                        }}
                      >
                        <AppText
                          style={{
                            color: tColors.accent,
                            fontSize: 8,
                            fontWeight: '900',
                            letterSpacing: 0.5,
                          }}
                        >
                          LOGRO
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
                        : baseGratis
                          ? 'Incluido gratis'
                          : 'Desbloqueado por logro'}
                    </AppText>
                  )}
                  {!unlocked && (
                    <AppText style={{ color: tColors.textMuted, fontSize: 11, marginTop: 2, fontWeight: '600' }}>
                      🔒 Bloqueado · Logro o Premium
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