// app/temas.tsx
import React from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  View,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { ArrowLeft, Check, Lock, ShoppingBag, FlaskConical } from 'lucide-react-native';

import { AppText } from '@/components/ui/AppText';
import { Screen } from '@/components/ui/Screen';
import { useTheme, THEMES, ThemeId } from '@/context/ThemeContext';
import { useLogros } from '@/context/LogrosContext';
import { LOGROS } from '@/services/logros';

const PRECIO_TEMA: Partial<Record<ThemeId, number>> = {
  brasa: 29,
  neon: 39,
  jade: 39,
  vitral: 39,
  cyber: 49,
  aurora: 49,
};

export default function TemasScreen() {
  const {
    mode,
    colors: theme,
    unlockedThemes,
    setTheme,
    purchaseTheme,
    allThemes,
  } = useTheme();
  const { progreso } = useLogros();

  const handleComprar = (tema: ThemeId, label: string) => {
    const precio = PRECIO_TEMA[tema] ?? 39;

    Alert.alert(
      `Comprar ${label}`,
      `Se desbloqueará el tema por $${precio} MXN (pago único).`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: `Pagar $${precio}`,
          onPress: async () => {
            await purchaseTheme(tema);
            Alert.alert('¡Listo!', `El tema ${label} ya es tuyo.`);
          },
        },
      ],
    );
  };

  // 🧪 Solo en desarrollo: desbloquea los 8 temas en 1 toque
  const desbloquearTodoDev = async () => {
    for (const t of allThemes) {
      if (!unlockedThemes.includes(t.id as ThemeId)) {
        await purchaseTheme(t.id as ThemeId);
      }
    }
    Alert.alert('Modo prueba', 'Todos los temas han sido desbloqueados.');
  };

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
        Cocina recetas para desbloquear temas o cómpralos cuando quieras.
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
          const unlocked = unlockedThemes.includes(t.id);
          const active = mode === t.id;

          const logro = LOGROS.find((l) => l.desbloqueaTema === t.id);
          const prog = logro ? Math.min(logro.meta, logro.progreso(progreso)) : 0;
          const porcentaje = logro && logro.meta > 0 ? prog / logro.meta : 0;
          const logroCumplido = logro ? prog >= logro.meta : false;
          const precio = PRECIO_TEMA[t.id];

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
                  <AppText style={{ color: tColors.text, fontSize: 17, fontWeight: '900' }}>
                    {t.label}
                  </AppText>
                  {active && (
                    <AppText style={{ color: tColors.accent, fontSize: 11, marginTop: 2, fontWeight: '800' }}>
                      Tema actual
                    </AppText>
                  )}
                  {!active && unlocked && (
                    <AppText style={{ color: tColors.textMuted, fontSize: 11, marginTop: 2, fontWeight: '600' }}>
                      Disponible para ti
                    </AppText>
                  )}
                  {!unlocked && (
                    <AppText style={{ color: tColors.textMuted, fontSize: 11, marginTop: 2, fontWeight: '600' }}>
                      🔒 Bloqueado
                    </AppText>
                  )}
                </View>
              </View>

              {/* Progreso si hay logro */}
              {!unlocked && logro && (
                <View style={{ marginBottom: 12 }}>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      marginBottom: 6,
                    }}
                  >
                    <AppText style={{ color: tColors.textMuted, fontSize: 10, fontWeight: '700' }}>
                      Desbloquea: {logro.titulo}
                    </AppText>
                    <AppText style={{ color: tColors.accent, fontSize: 11, fontWeight: '900' }}>
                      {prog}/{logro.meta}
                    </AppText>
                  </View>
                  <View
                    style={{
                      height: 6,
                      borderRadius: 3,
                      backgroundColor: tColors.divider,
                      overflow: 'hidden',
                    }}
                  >
                    <View
                      style={{
                        width: `${porcentaje * 100}%`,
                        height: '100%',
                        backgroundColor: tColors.accent,
                      }}
                    />
                  </View>
                </View>
              )}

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
              ) : logroCumplido ? (
                <View
                  style={[
                    styles.button,
                    {
                      backgroundColor: tColors.successBg,
                      borderColor: tColors.success,
                      borderWidth: 1,
                    },
                  ]}
                >
                  <Check size={16} color={tColors.success} strokeWidth={3} />
                  <AppText style={{ color: tColors.success, fontWeight: '900', fontSize: 13 }}>
                    Logro completado
                  </AppText>
                </View>
              ) : (
                <View style={{ gap: 8 }}>
                  {precio && (
                    <TouchableOpacity
                      activeOpacity={0.8}
                      style={[styles.button, { backgroundColor: tColors.accent }]}
                      onPress={() => handleComprar(t.id as ThemeId, t.label)}
                    >
                      <ShoppingBag size={15} color={tColors.primaryText} strokeWidth={2.5} />
                      <AppText style={{ color: tColors.primaryText, fontWeight: '900', fontSize: 13 }}>
                        Comprar por ${precio} MXN
                      </AppText>
                    </TouchableOpacity>
                  )}

                  <View
                    style={[
                      styles.button,
                      {
                        backgroundColor: tColors.divider,
                        borderColor: tColors.cardBorder,
                        borderWidth: 1,
                      },
                    ]}
                  >
                    <Lock size={14} color={tColors.textMuted} strokeWidth={2.5} />
                    <AppText style={{ color: tColors.textMuted, fontWeight: '800', fontSize: 12 }}>
                      {logro ? 'O desbloquéalo con logro' : 'Disponible por compra'}
                    </AppText>
                  </View>
                </View>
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