// app/(tabs)/perfil.tsx
import React, { useEffect, useMemo, useState } from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  View,
  Switch,
  Linking,
  Image,
  Alert,
  TextInput,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';
import { router } from 'expo-router';
import {
  Wallet,
  Leaf,
  Sprout,
  Wheat,
  MilkOff,
  ChevronRight,
  Cloud,
  Star,
  Heart,
  History,
  ChefHat,
  User,
  ShoppingCart,
  GraduationCap,
  Lock,
  Palette,
  Target,
  TrendingUp,
  Sparkles,
  ShoppingBasket,
} from 'lucide-react-native';
import { AppText } from '@/components/ui/AppText';
import { Screen } from '@/components/ui/Screen';
import { useIngredientes } from '@/context/IngredientesContext';
import { formatearPrecio } from '@/data/recetas';
import { useTheme, THEMES } from '@/context/ThemeContext';
import { useUserPreferences } from '@/context/UserPreferencesContext';
import { usePremium } from '@/context/PremiumContext';
import { calcularProgresoGlobal } from '@/data/academia';
import { PREMIUM_COPY } from '@/constants/premium';
// 🥗 Nutrición
import { usePerfilNutricional } from '@/context/PerfilNutricionalContext';
import {
  OBJETIVOS,
  type ObjetivoNutricional,
} from '@/utils/objetivo-nutricional';

const RANGOS = [
  { min: 0, nombre: 'Aprendiz', estrellas: 1 },
  { min: 5, nombre: 'Cocinero', estrellas: 2 },
  { min: 15, nombre: 'Chef de casa', estrellas: 3 },
  { min: 30, nombre: 'Chef Experto', estrellas: 4 },
  { min: 60, nombre: 'Chef Maestro', estrellas: 5 },
] as const;

const OBJETIVOS_ORDEN: ObjetivoNutricional[] = [
  'bajar-peso',
  'mantener',
  'ganar-musculo',
  'saludable',
  'sin-objetivo',
];

export default function PerfilScreen() {
  const { presupuesto, favoritos, preparaciones, carrito, tecnicasUsuario } =
    useIngredientes();
  const { mode, colors: theme } = useTheme();
  const { preferences, togglePreference, setNombreUsuario } = useUserPreferences();
    const { isPremium, esBeta, setPremiumDev } = usePremium();
  // 🥗 Perfil nutricional
  const { perfil, objetivo, setObjetivo } = usePerfilNutricional();

  const [nombreInput, setNombreInput] = useState(preferences.nombreUsuario ?? '');

  useEffect(() => {
    setNombreInput(preferences.nombreUsuario ?? '');
  }, [preferences.nombreUsuario]);

  const recetasCocinadas = preparaciones.length;

  // ============ ACADEMIA (gating correcto) ============
  const efectivoPremium = isPremium || esBeta;
  const academiaAprendidas = tecnicasUsuario?.aprendidas ?? [];

  const academiaProgreso = useMemo(
    () => calcularProgresoGlobal(academiaAprendidas, efectivoPremium),
    [academiaAprendidas, efectivoPremium],
  );

  // ============ RANGO ============
  const { rangoActual, siguienteRango, progreso, recetasParaSiguiente } = useMemo(() => {
    let actual: (typeof RANGOS)[number] = RANGOS[0];
    let siguiente: (typeof RANGOS)[number] | null = RANGOS[1] ?? null;

    for (let i = 0; i < RANGOS.length; i++) {
      if (recetasCocinadas >= RANGOS[i].min) {
        actual = RANGOS[i];
        siguiente = RANGOS[i + 1] ?? null;
      }
    }

    const prog = siguiente
      ? Math.min(1, Math.max(0, (recetasCocinadas - actual.min) / (siguiente.min - actual.min)))
      : 1;

    const faltan = siguiente ? Math.max(0, siguiente.min - recetasCocinadas) : 0;

    return {
      rangoActual: actual,
      siguienteRango: siguiente,
      progreso: prog,
      recetasParaSiguiente: faltan,
    };
  }, [recetasCocinadas]);

  const abrirPolitica = () => {
    Linking.openURL(
      'https://torch-asphalt-981.notion.site/Politica-de-Privacidad-de-Chef-Luna-3f159575e70d80d4ad9ddfb8dbbefc6b?pvs=143',
    );
  };

  const abrirTerminos = () => {
    Linking.openURL(
      'https://torch-asphalt-981.notion.site/T-rminos-y-Condiciones-Chef-Luna-42f59575e70d804da5bcc3a7a2cb119c?pvs=143',
    );
  };

  const guardarNombre = () => {
    if (nombreInput.trim() !== (preferences.nombreUsuario ?? '')) {
      setNombreUsuario(nombreInput);
    }
  };

  const resetearStorageDebug = async () => {
    try {
      await AsyncStorage.multiRemove([
        '@chef_luna_theme',
        '@chef_luna_unlocked_themes',
        '@chef_luna_progreso',
      ]);
      Alert.alert(
        '✅ Storage reseteado',
        'Cierra la app por completo (force close) y vuelve a abrirla para ver el estado inicial.',
      );
    } catch (e) {
      Alert.alert('Error', String(e));
    }
  };

  // 🥗 Handler del objetivo con gating
  const handleSeleccionarObjetivo = (o: ObjetivoNutricional) => {
    if (!efectivoPremium) {
    Alert.alert(
  '🎯 Objetivo personal es Premium',
  PREMIUM_COPY.alertaObjetivoPersonal(),
  [
    { text: 'Después', style: 'cancel' },
    { text: 'Ver Premium', onPress: () => router.push('/premium') },
  ],
);
      return;
    }
    setObjetivo(o);
  };

  const academiaSubtitle = efectivoPremium
    ? `${academiaProgreso.dominadas} de ${academiaProgreso.total} lecciones dominadas · ${academiaProgreso.porcentaje}%`
    : `${academiaProgreso.dominadas} de ${academiaProgreso.totalFree} gratuitas · ${academiaProgreso.porcentaje}%`;

  const mostrarBadgePremium =
    !efectivoPremium && academiaProgreso.premiumBloqueadas > 0;

  return (
    <Screen style={styles.container}>
      {/* 1. HEADER */}
      <View style={styles.header}>
        <View
          style={[
            styles.avatarWrapper,
            { borderColor: theme.accent, shadowColor: theme.accent },
          ]}
        >
          <Image
            source={require('../../assets/images/icon.png')}
            style={styles.avatarImage}
          />
        </View>
        <AppText style={[styles.title, { color: theme.text }]}>Mi Perfil</AppText>

        <View
          style={[
            styles.levelBadge,
            { borderColor: theme.accent, backgroundColor: theme.iconBg },
          ]}
        >
          <ChefHat size={14} color={theme.accent} strokeWidth={2.5} />
          <AppText style={[styles.levelText, { color: theme.accent }]}>
            {rangoActual.nombre}
          </AppText>
          <View style={styles.starsRow}>
            {Array.from({ length: rangoActual.estrellas }).map((_, i) => (
              <Star key={i} size={11} color={theme.accent} fill={theme.accent} />
            ))}
          </View>
        </View>

        <View style={styles.progressWrap}>
          <View style={[styles.progressTrack, { backgroundColor: theme.divider }]}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${Math.round(progreso * 100)}%`,
                  backgroundColor: theme.accent,
                },
              ]}
            />
          </View>
          <AppText style={[styles.progressText, { color: theme.textMuted }]}>
            {siguienteRango
              ? `${recetasCocinadas} ${
                  recetasCocinadas === 1 ? 'receta cocinada' : 'recetas cocinadas'
                } · Te faltan ${recetasParaSiguiente} para ${siguienteRango.nombre}`
              : `${recetasCocinadas} recetas cocinadas · ¡Nivel máximo!`}
          </AppText>
        </View>
      </View>

      {/* 2. STATS */}
      <View style={styles.statsRow}>
        <View
          style={[
            styles.statCard,
            { backgroundColor: theme.card, borderColor: theme.cardBorder },
          ]}
        >
          <Wallet size={24} color={theme.accent} strokeWidth={2} />
          <AppText style={[styles.statValue, { color: theme.text }]}>
            {formatearPrecio(presupuesto)}
          </AppText>
          <AppText style={[styles.statLabel, { color: theme.textMuted }]}>
            Presupuesto
          </AppText>
        </View>
        <View
          style={[
            styles.statCard,
            { backgroundColor: theme.card, borderColor: theme.cardBorder },
          ]}
        >
          <ChefHat size={24} color={theme.accent} strokeWidth={2} />
          <AppText style={[styles.statValue, { color: theme.text }]}>
            {recetasCocinadas}
          </AppText>
          <AppText style={[styles.statLabel, { color: theme.textMuted }]}>
            {recetasCocinadas === 1 ? 'Receta cocinada' : 'Recetas cocinadas'}
          </AppText>
        </View>
      </View>

      {/* 2.4 MI CARRITO */}
      <TouchableOpacity
        activeOpacity={0.8}
        style={[
          styles.cloudCard,
          { backgroundColor: theme.card, borderColor: theme.accent },
        ]}
        onPress={() => router.push('/carrito')}
      >
        <View
          style={[styles.cloudIconWrap, { backgroundColor: theme.accent + '20' }]}
        >
          <ShoppingCart size={24} color={theme.accent} />
        </View>
        <View style={styles.cloudTextWrap}>
          <AppText style={[styles.cloudTitle, { color: theme.text }]}>
            Mi carrito
          </AppText>
          <AppText style={[styles.cloudSubtitle, { color: theme.textMuted }]}>
            {carrito.length === 0
              ? 'Sin recetas agregadas'
              : `${carrito.length} ${carrito.length === 1 ? 'receta' : 'recetas'} en tu plan`}
          </AppText>
        </View>
        <ChevronRight size={20} color={theme.textMuted} />
      </TouchableOpacity>

      {/* 2.48 LISTA DE COMPRAS */}
      <TouchableOpacity
        activeOpacity={0.8}
        style={[
          styles.cloudCard,
          { backgroundColor: theme.card, borderColor: theme.accent },
        ]}
        onPress={() => router.push('/lista-compras')}
      >
        <View
          style={[styles.cloudIconWrap, { backgroundColor: theme.accent + '20' }]}
        >
          <ShoppingBasket size={24} color={theme.accent} />
        </View>
        <View style={styles.cloudTextWrap}>
          <AppText style={[styles.cloudTitle, { color: theme.text }]}>
            Lista de compras
          </AppText>
          <AppText style={[styles.cloudSubtitle, { color: theme.textMuted }]}>
            Generada de tu menú semanal · PDF con Premium
          </AppText>
        </View>
        <ChevronRight size={20} color={theme.textMuted} />
      </TouchableOpacity>

      {/* 2.45 MI ACADEMIA */}
      <TouchableOpacity
        activeOpacity={0.8}
        style={[
          styles.cloudCard,
          { backgroundColor: theme.card, borderColor: theme.accent },
        ]}
        onPress={() => router.push('/academia')}
      >
        <View
          style={[styles.cloudIconWrap, { backgroundColor: theme.accent + '20' }]}
        >
          <GraduationCap size={24} color={theme.accent} />
        </View>
        <View style={styles.cloudTextWrap}>
          <View style={styles.academiaTitleRow}>
            <AppText style={[styles.cloudTitle, { color: theme.text }]}>
              Mi Academia
            </AppText>
            {mostrarBadgePremium && (
              <View
                style={[
                  styles.academiaPremiumBadge,
                  { backgroundColor: theme.accent },
                ]}
              >
                <Lock size={9} color={theme.primaryText} strokeWidth={3} />
                <AppText
                  style={[
                    styles.academiaPremiumText,
                    { color: theme.primaryText },
                  ]}
                >
                  +{academiaProgreso.premiumBloqueadas} PREMIUM
                </AppText>
              </View>
            )}
          </View>
          <AppText style={[styles.cloudSubtitle, { color: theme.textMuted }]}>
            {academiaSubtitle}
          </AppText>
        </View>
        <ChevronRight size={20} color={theme.textMuted} />
      </TouchableOpacity>

      {/* 2.46 MI NEGOCIO */}
      <TouchableOpacity
        activeOpacity={0.8}
        style={[
          styles.cloudCard,
          { backgroundColor: theme.card, borderColor: theme.accent },
        ]}
        onPress={() => router.push('/mi-negocio')}
      >
        <View
          style={[styles.cloudIconWrap, { backgroundColor: theme.accent + '20' }]}
        >
          <TrendingUp size={24} color={theme.accent} />
        </View>
        <View style={styles.cloudTextWrap}>
          <View style={styles.academiaTitleRow}>
            <AppText style={[styles.cloudTitle, { color: theme.text }]}>
              Mi Negocio
            </AppText>
            {!efectivoPremium && (
              <View
                style={[
                  styles.academiaPremiumBadge,
                  { backgroundColor: theme.accent },
                ]}
              >
                <Lock size={9} color={theme.primaryText} strokeWidth={3} />
                <AppText
                  style={[
                    styles.academiaPremiumText,
                    { color: theme.primaryText },
                  ]}
                >
                  PREMIUM
                </AppText>
              </View>
            )}
          </View>
          <AppText style={[styles.cloudSubtitle, { color: theme.textMuted }]}>
            Ventas, costos, margen y ganancias para cocineros
          </AppText>
        </View>
        <ChevronRight size={20} color={theme.textMuted} />
      </TouchableOpacity>

      {/* 2.47 PRECIOS REALES */}
      <TouchableOpacity
        activeOpacity={0.8}
        style={[
          styles.cloudCard,
          { backgroundColor: theme.card, borderColor: theme.accent },
        ]}
        onPress={() => router.push('/precios-reales')}
      >
        <View
          style={[styles.cloudIconWrap, { backgroundColor: theme.accent + '20' }]}
        >
          <Sparkles size={24} color={theme.accent} />
        </View>
        <View style={styles.cloudTextWrap}>
          <View style={styles.academiaTitleRow}>
            <AppText style={[styles.cloudTitle, { color: theme.text }]}>
              Precios reales
            </AppText>
            {!efectivoPremium && (
              <View
                style={[
                  styles.academiaPremiumBadge,
                  { backgroundColor: theme.accent },
                ]}
              >
                <Lock size={9} color={theme.primaryText} strokeWidth={3} />
                <AppText
                  style={[
                    styles.academiaPremiumText,
                    { color: theme.primaryText },
                  ]}
                >
                  PREMIUM
                </AppText>
              </View>
            )}
          </View>
          <AppText style={[styles.cloudSubtitle, { color: theme.textMuted }]}>
            La app aprende de tus compras y ajusta los costos
          </AppText>
        </View>
        <ChevronRight size={20} color={theme.textMuted} />
      </TouchableOpacity>

      {/* 2.5 FAVORITOS */}
      <TouchableOpacity
        activeOpacity={0.8}
        style={[
          styles.cloudCard,
          { backgroundColor: theme.card, borderColor: theme.accent },
        ]}
        onPress={() => router.push('/favoritos')}
      >
        <View
          style={[styles.cloudIconWrap, { backgroundColor: theme.accent + '20' }]}
        >
          <Heart size={24} color={theme.accent} />
        </View>
        <View style={styles.cloudTextWrap}>
          <AppText style={[styles.cloudTitle, { color: theme.text }]}>
            Mis favoritos
          </AppText>
          <AppText style={[styles.cloudSubtitle, { color: theme.textMuted }]}>
            {favoritos.length}{' '}
            {favoritos.length === 1 ? 'receta guardada' : 'recetas guardadas'}
          </AppText>
        </View>
        <ChevronRight size={20} color={theme.textMuted} />
      </TouchableOpacity>

      {/* 2.6 HISTORIAL */}
      <TouchableOpacity
        activeOpacity={0.8}
        style={[
          styles.cloudCard,
          { backgroundColor: theme.card, borderColor: theme.accent },
        ]}
        onPress={() => router.push('/historial')}
      >
        <View
          style={[styles.cloudIconWrap, { backgroundColor: theme.accent + '20' }]}
        >
          <History size={24} color={theme.accent} />
        </View>
        <View style={styles.cloudTextWrap}>
          <AppText style={[styles.cloudTitle, { color: theme.text }]}>
            Historial de preparaciones
          </AppText>
          <AppText style={[styles.cloudSubtitle, { color: theme.textMuted }]}>
            {preparaciones.length}{' '}
            {preparaciones.length === 1 ? 'receta cocinada' : 'recetas cocinadas'}
          </AppText>
        </View>
        <ChevronRight size={20} color={theme.textMuted} />
      </TouchableOpacity>

      {/* 3. NUBE */}
      <TouchableOpacity
        activeOpacity={0.8}
        style={[
          styles.cloudCard,
          { backgroundColor: theme.card, borderColor: theme.accent },
        ]}
        onPress={() =>
          Alert.alert(
            'Próximamente ☁️',
            'Muy pronto podrás guardar tus recetas en la nube y acceder a ellas desde cualquier dispositivo.',
          )
        }
      >
        <View
          style={[styles.cloudIconWrap, { backgroundColor: theme.accent + '20' }]}
        >
          <Cloud size={24} color={theme.accent} />
        </View>
        <View style={styles.cloudTextWrap}>
          <AppText style={[styles.cloudTitle, { color: theme.text }]}>
            Sincronización en la nube
          </AppText>
          <AppText style={[styles.cloudSubtitle, { color: theme.textMuted }]}>
            Próximamente: No pierdas tus recetas al cambiar de teléfono.
          </AppText>
        </View>
        <ChevronRight size={20} color={theme.textMuted} />
      </TouchableOpacity>

      {/* 3.5 PERSONALIZACIÓN */}
      <AppText style={[styles.sectionTitle, { color: theme.accent }]}>
        PERSONALIZACIÓN
      </AppText>
      <View
        style={[
          styles.listContainer,
          { backgroundColor: theme.card, borderColor: theme.cardBorder },
        ]}
      >
        <View style={styles.listItem}>
          <View style={[styles.iconBox, { backgroundColor: theme.iconBg }]}>
            <User size={20} color={theme.accent} strokeWidth={2.5} />
          </View>
          <View style={styles.listTexts}>
            <AppText style={[styles.itemTitle, { color: theme.text }]}>
              ¿Cómo te llamas?
            </AppText>
            <AppText style={[styles.itemDesc, { color: theme.textMuted }]}>
              Opcional. Chef Luna te saludará por tu nombre.
            </AppText>
          </View>
        </View>
        <View style={{ paddingHorizontal: 16, paddingBottom: 16 }}>
          <TextInput
            value={nombreInput}
            onChangeText={setNombreInput}
            onBlur={guardarNombre}
            onSubmitEditing={guardarNombre}
            placeholder="Tu nombre (opcional)"
            placeholderTextColor={theme.textMuted}
            maxLength={20}
            style={{
              borderWidth: 1,
              borderColor: theme.cardBorder,
              backgroundColor: theme.inputBg,
              color: theme.text,
              borderRadius: 12,
              paddingHorizontal: 14,
              paddingVertical: 12,
              fontSize: 15,
              fontWeight: '700',
            }}
          />
        </View>
      </View>

      {/* 3.6 OBJETIVO NUTRICIONAL */}
      <AppText
        style={[styles.sectionTitle, { color: theme.accent, marginTop: 24 }]}
      >
        OBJETIVO NUTRICIONAL
      </AppText>

      <View
        style={[
          styles.listContainer,
          { backgroundColor: theme.card, borderColor: theme.cardBorder },
        ]}
      >
        <View style={styles.listItem}>
          <View style={[styles.iconBox, { backgroundColor: theme.iconBg }]}>
            <Target size={20} color={theme.accent} strokeWidth={2.5} />
          </View>
          <View style={styles.listTexts}>
            <View style={styles.academiaTitleRow}>
              <AppText style={[styles.itemTitle, { color: theme.text }]}>
                Tu objetivo
              </AppText>
              {!efectivoPremium && (
                <View
                  style={[
                    styles.academiaPremiumBadge,
                    { backgroundColor: theme.accent },
                  ]}
                >
                  <Lock size={9} color={theme.primaryText} strokeWidth={3} />
                  <AppText
                    style={[
                      styles.academiaPremiumText,
                      { color: theme.primaryText },
                    ]}
                  >
                    PREMIUM
                  </AppText>
                </View>
              )}
            </View>
            <AppText style={[styles.itemDesc, { color: theme.textMuted }]}>
              {efectivoPremium
                ? 'Chef Luna adapta tu menú y recetas a este objetivo.'
                : 'Desbloquea tu objetivo personal, calorías y macros diarios.'}
            </AppText>
          </View>
        </View>

        <View style={{ paddingHorizontal: 16, paddingBottom: 8, gap: 8 }}>
          {OBJETIVOS_ORDEN.map((o) => {
            const info = OBJETIVOS[o];
            const activo = objetivo === o;
            const bloqueado = !efectivoPremium;
            return (
              <TouchableOpacity
                key={o}
                onPress={() => handleSeleccionarObjetivo(o)}
                activeOpacity={0.8}
                style={[
                  styles.objetivoPill,
                  {
                    borderColor: activo ? theme.accent : theme.cardBorder,
                    backgroundColor: activo ? theme.iconBg : 'transparent',
                    opacity: bloqueado ? 0.6 : 1,
                  },
                ]}
              >
                <AppText style={styles.objetivoEmoji}>{info.emoji}</AppText>
                <View style={{ flex: 1 }}>
                  <AppText
                    style={[
                      styles.objetivoLabel,
                      { color: activo ? theme.accent : theme.text },
                    ]}
                  >
                    {info.label}
                  </AppText>
                  <AppText
                    style={[styles.objetivoDesc, { color: theme.textMuted }]}
                    numberOfLines={1}
                  >
                    {info.descripcion}
                  </AppText>
                </View>
                {bloqueado ? (
                  <Lock size={16} color={theme.textMuted} strokeWidth={2.5} />
                ) : activo ? (
                  <View
                    style={[
                      styles.objetivoCheck,
                      { backgroundColor: theme.accent },
                    ]}
                  />
                ) : null}
              </TouchableOpacity>
            );
          })}
        </View>

        {efectivoPremium && perfil && objetivo !== 'sin-objetivo' && (
          <View
            style={[
              styles.objetivoResumen,
              { borderTopColor: theme.cardBorder },
            ]}
          >
            <AppText style={[styles.objetivoResumenLabel, { color: theme.textMuted }]}>
              Tus metas diarias
            </AppText>
            <View style={styles.objetivoResumenRow}>
              <View style={styles.objetivoResumenItem}>
                <AppText style={[styles.objetivoResumenValor, { color: theme.text }]}>
                  {perfil.caloriasDiariasObjetivo}
                </AppText>
                <AppText style={[styles.objetivoResumenUnidad, { color: theme.textMuted }]}>
                  kcal
                </AppText>
              </View>
              <View style={styles.objetivoResumenItem}>
                <AppText style={[styles.objetivoResumenValor, { color: theme.text }]}>
                  {perfil.proteinaDiariaObjetivo}g
                </AppText>
                <AppText style={[styles.objetivoResumenUnidad, { color: theme.textMuted }]}>
                  proteína
                </AppText>
              </View>
              <View style={styles.objetivoResumenItem}>
                <AppText style={[styles.objetivoResumenValor, { color: theme.text }]}>
                  {perfil.carbosDiariosObjetivo}g
                </AppText>
                <AppText style={[styles.objetivoResumenUnidad, { color: theme.textMuted }]}>
                  carbos
                </AppText>
              </View>
              <View style={styles.objetivoResumenItem}>
                <AppText style={[styles.objetivoResumenValor, { color: theme.text }]}>
                  {perfil.grasaDiariaObjetivo}g
                </AppText>
                <AppText style={[styles.objetivoResumenUnidad, { color: theme.textMuted }]}>
                  grasa
                </AppText>
              </View>
            </View>
          </View>
        )}

        {!efectivoPremium && (
          <TouchableOpacity
            style={[styles.objetivoCta, { borderTopColor: theme.cardBorder }]}
            onPress={() => router.push('/premium')}
            activeOpacity={0.85}
          >
            <AppText style={[styles.objetivoCtaText, { color: theme.accent }]}>
              Ver Premium →
            </AppText>
          </TouchableOpacity>
        )}
      </View>

      {/* 4. PREFERENCIAS */}
      <AppText
        style={[styles.sectionTitle, { color: theme.accent, marginTop: 24 }]}
      >
        PREFERENCIAS ALIMENTICIAS
      </AppText>

      <View
        style={[
          styles.listContainer,
          { backgroundColor: theme.card, borderColor: theme.cardBorder },
        ]}
      >
        <View style={styles.listItem}>
          <View style={[styles.iconBox, { backgroundColor: theme.iconBg }]}>
            <Leaf size={20} color={theme.accent} strokeWidth={2.5} />
          </View>
          <View style={styles.listTexts}>
            <AppText style={[styles.itemTitle, { color: theme.text }]}>
              Vegetariano
            </AppText>
            <AppText style={[styles.itemDesc, { color: theme.textMuted }]}>
              No carnes ni pescados
            </AppText>
          </View>
          <Switch
            value={preferences.vegetariano}
            onValueChange={() => togglePreference('vegetariano')}
            trackColor={{ false: theme.divider, true: theme.accent }}
            thumbColor={preferences.vegetariano ? theme.primaryText : theme.textMuted}
          />
        </View>

        <View style={[styles.divider, { backgroundColor: theme.cardBorder }]} />

        <View style={styles.listItem}>
          <View style={[styles.iconBox, { backgroundColor: theme.iconBg }]}>
            <Sprout size={20} color={theme.accent} strokeWidth={2.5} />
          </View>
          <View style={styles.listTexts}>
            <AppText style={[styles.itemTitle, { color: theme.text }]}>
              Vegano
            </AppText>
            <AppText style={[styles.itemDesc, { color: theme.textMuted }]}>
              Sin productos de origen animal
            </AppText>
          </View>
          <Switch
            value={preferences.vegano}
            onValueChange={() => togglePreference('vegano')}
            trackColor={{ false: theme.divider, true: theme.accent }}
            thumbColor={preferences.vegano ? theme.primaryText : theme.textMuted}
          />
        </View>

        <View style={[styles.divider, { backgroundColor: theme.cardBorder }]} />

        <View style={styles.listItem}>
          <View style={[styles.iconBox, { backgroundColor: theme.iconBg }]}>
            <Wheat size={20} color={theme.accent} strokeWidth={2.5} />
          </View>
          <View style={styles.listTexts}>
            <AppText style={[styles.itemTitle, { color: theme.text }]}>
              Sin Gluten
            </AppText>
            <AppText style={[styles.itemDesc, { color: theme.textMuted }]}>
              Sin trigo, cebada ni centeno
            </AppText>
          </View>
          <Switch
            value={preferences.sinGluten}
            onValueChange={() => togglePreference('sinGluten')}
            trackColor={{ false: theme.divider, true: theme.accent }}
            thumbColor={preferences.sinGluten ? theme.primaryText : theme.textMuted}
          />
        </View>

        <View style={[styles.divider, { backgroundColor: theme.cardBorder }]} />

        <View style={styles.listItem}>
          <View style={[styles.iconBox, { backgroundColor: theme.iconBg }]}>
            <MilkOff size={20} color={theme.accent} strokeWidth={2.5} />
          </View>
          <View style={styles.listTexts}>
            <AppText style={[styles.itemTitle, { color: theme.text }]}>
              Sin Lácteos
            </AppText>
            <AppText style={[styles.itemDesc, { color: theme.textMuted }]}>
              Sin leche ni queso
            </AppText>
          </View>
          <Switch
            value={preferences.sinLacteos}
            onValueChange={() => togglePreference('sinLacteos')}
            trackColor={{ false: theme.divider, true: theme.accent }}
            thumbColor={preferences.sinLacteos ? theme.primaryText : theme.textMuted}
          />
        </View>
      </View>

      {/* 5. APARIENCIA */}
      <AppText
        style={[styles.sectionTitle, { color: theme.accent, marginTop: 24 }]}
      >
        APARIENCIA
      </AppText>
      <View
        style={[
          styles.listContainer,
          { backgroundColor: theme.card, borderColor: theme.cardBorder },
        ]}
      >
        <TouchableOpacity
          style={styles.linkItem}
          activeOpacity={0.8}
          onPress={() => router.push('/temas')}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
            <View style={[styles.iconBox, { backgroundColor: theme.iconBg }]}>
              <Palette size={20} color={theme.accent} strokeWidth={2.5} />
            </View>
            <View style={styles.listTexts}>
              <AppText style={[styles.itemTitle, { color: theme.text }]}>
                Tema de la app
              </AppText>
             <AppText style={[styles.itemDesc, { color: theme.textMuted }]}>
  {THEMES[mode].emoji} {THEMES[mode].label} · Desbloquea con logros o con Premium
</AppText>
            </View>
          </View>
          <ChevronRight size={20} color={theme.textMuted} />
        </TouchableOpacity>
      </View>

      {/* 6. ACERCA DE */}
      <AppText
        style={[styles.sectionTitle, { color: theme.accent, marginTop: 24 }]}
      >
        ACERCA DE
      </AppText>
      <View
        style={[
          styles.listContainer,
          { backgroundColor: theme.card, borderColor: theme.cardBorder },
        ]}
      >
        <TouchableOpacity style={styles.linkItem} onPress={abrirPolitica}>
          <AppText style={[styles.itemTitle, { color: theme.text }]}>
            Política de Privacidad
          </AppText>
          <ChevronRight size={20} color={theme.textMuted} />
        </TouchableOpacity>

        <View style={[styles.divider, { backgroundColor: theme.cardBorder }]} />

        <TouchableOpacity style={styles.linkItem} onPress={abrirTerminos}>
          <AppText style={[styles.itemTitle, { color: theme.text }]}>
            Términos y Condiciones
          </AppText>
          <ChevronRight size={20} color={theme.textMuted} />
        </TouchableOpacity>

        <View style={[styles.divider, { backgroundColor: theme.cardBorder }]} />

        <View style={styles.linkItem}>
          <AppText style={[styles.itemTitle, { color: theme.text }]}>
            Versión de la App
          </AppText>
          <AppText style={{ color: theme.textMuted, fontSize: 13 }}>
            v{Constants.expoConfig?.version || '1.0.8'}
          </AppText>
        </View>
      </View>

      {__DEV__ && (
        <>
          <AppText
            style={[styles.sectionTitle, { color: '#FF3B5C', marginTop: 24 }]}
          >
            DEBUG (solo dev)
          </AppText>
          <TouchableOpacity
            onPress={resetearStorageDebug}
            activeOpacity={0.8}
            style={styles.debugResetButton}
          >
            <AppText style={styles.debugResetText}>
              🧹 RESET STORAGE
            </AppText>
            <AppText style={styles.debugResetSubtext}>
              Borra tema, logros y progreso
            </AppText>
          </TouchableOpacity>
        </>
      )}
      {__DEV__ && (
        <>
          <AppText
            style={[styles.sectionTitle, { color: '#FF3B5C', marginTop: 24 }]}
          >
            DEBUG (solo dev)
          </AppText>
          <TouchableOpacity
            onPress={resetearStorageDebug}
            activeOpacity={0.8}
            style={styles.debugResetButton}
          >
            <AppText style={styles.debugResetText}>
              🧹 RESET STORAGE
            </AppText>
            <AppText style={styles.debugResetSubtext}>
              Borra tema, logros y progreso
            </AppText>
          </TouchableOpacity>
        </>
      )}
      <View style={{ height: 120 }} />
    </Screen>
  );
  
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 24, paddingTop: 60, paddingBottom: 120 },
  header: { alignItems: 'center', marginBottom: 30 },
  avatarWrapper: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    shadowOpacity: 0.3,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 0 },
    elevation: 8,
  },
  avatarImage: { width: '100%', height: '100%', borderRadius: 50, resizeMode: 'cover' },
  title: { fontSize: 28, fontWeight: '900', letterSpacing: -0.5 },
  levelBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 10,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
  },
  levelText: { fontSize: 12, fontWeight: '900' },
  starsRow: { flexDirection: 'row', alignItems: 'center', gap: 2 },

  progressWrap: {
    width: '100%',
    marginTop: 14,
    alignItems: 'center',
  },
  progressTrack: {
    width: '100%',
    height: 7,
    borderRadius: 999,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
  },
  progressText: {
    fontSize: 11,
    fontWeight: '700',
    marginTop: 8,
    textAlign: 'center',
  },

  statsRow: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  statCard: {
    flex: 1,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statValue: { fontSize: 18, fontWeight: '900', marginTop: 8 },
  statLabel: { fontSize: 12, fontWeight: '600', marginTop: 4 },
  cloudCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    marginBottom: 24,
  },
  cloudIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  cloudTextWrap: { flex: 1 },
  cloudTitle: { fontSize: 15, fontWeight: '800' },
  cloudSubtitle: { fontSize: 11, marginTop: 2, lineHeight: 15 },

  academiaTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
  },
  academiaPremiumBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  academiaPremiumText: {
    fontSize: 8,
    fontWeight: '900',
    letterSpacing: 0.5,
  },

  objetivoPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 14,
    borderWidth: 1,
  },
  objetivoEmoji: { fontSize: 20 },
  objetivoLabel: { fontSize: 14, fontWeight: '900' },
  objetivoDesc: { fontSize: 11, fontWeight: '600', marginTop: 2 },
  objetivoCheck: {
    width: 18,
    height: 18,
    borderRadius: 9,
  },
  objetivoResumen: {
    borderTopWidth: 1,
    marginTop: 8,
    paddingTop: 12,
    paddingBottom: 14,
    paddingHorizontal: 16,
  },
  objetivoResumenLabel: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.2,
    marginBottom: 8,
  },
  objetivoResumenRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  objetivoResumenItem: {
    flex: 1,
    minWidth: '22%',
    alignItems: 'center',
  },
  objetivoResumenValor: { fontSize: 15, fontWeight: '900' },
  objetivoResumenUnidad: { fontSize: 10, fontWeight: '700', marginTop: 2 },
  objetivoCta: {
    borderTopWidth: 1,
    paddingVertical: 14,
    alignItems: 'center',
  },
  objetivoCtaText: { fontSize: 13, fontWeight: '900' },

  sectionTitle: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.5,
    marginBottom: 12,
    marginLeft: 4,
  },
  listContainer: { borderRadius: 20, borderWidth: 1, overflow: 'hidden' },
  listItem: { flexDirection: 'row', alignItems: 'center', padding: 16 },
  linkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  listTexts: { flex: 1, paddingRight: 10 },
  itemTitle: { fontSize: 15, fontWeight: '800' },
  itemDesc: { fontSize: 12, fontWeight: '500', marginTop: 2 },
  divider: { height: 1, marginLeft: 68 },

  debugResetButton: {
    padding: 18,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#FF3B5C',
    backgroundColor: '#FF3B5C15',
    alignItems: 'center',
    marginBottom: 10,
  },
  debugResetText: {
    color: '#FF3B5C',
    fontWeight: '900',
    fontSize: 15,
  },
  debugResetSubtext: {
    color: '#FF3B5C',
    fontWeight: '600',
    fontSize: 11,
    marginTop: 4,
    opacity: 0.7,
  },
});