import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  Switch,
  Alert,
  Platform,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { AppText } from '@/components/ui/AppText';
import { Screen } from '@/components/ui/Screen';
import { useIngredientes } from '@/context/IngredientesContext';
import { useWeeklyMenu } from '@/context/WeeklyMenuContext';
import { formatearPrecio } from '@/data/recetas';

// 🎨 DEFINIMOS LAS PALETAS DE COLORES
const THEMES = {
  dark: {
    bg: '#1D1410',
    card: '#251A14',
    cardBorder: '#493126',
    text: '#FFF3DD',
    textMuted: '#9D806B',
    accent: '#F2B35B',
    iconBg: '#2A1D15',
  },
  cream: {
    bg: '#FDF8F2',
    card: '#FFFFFF',
    cardBorder: '#E8D3BE',
    text: '#2B1D14',
    textMuted: '#7A6352',
    accent: '#C17D48',
    iconBg: '#F2E4D5',
  }
};

export default function PerfilScreen() {
  const { presupuesto } = useIngredientes();
  const { menu } = useWeeklyMenu();

  // Estado local para el tema (en producción deberías usar un Context global)
  const [isDark, setIsDark] = useState(true);
  const theme = isDark ? THEMES.dark : THEMES.cream;

  // Estados de preferencias
  const [prefs, setPrefs] = useState({
    vegetariano: true,
    vegano: false,
    sinGluten: false,
    sinLacteos: true,
  });

  const togglePref = (key: keyof typeof prefs) => {
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const recetasPlanificadas = Object.keys(menu).length;

  return (
    <Screen style={[styles.container, { backgroundColor: theme.bg }]}>
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* HEADER PERFIL */}
        <View style={styles.header}>
          <View style={[styles.avatarWrapper, { borderColor: theme.accent }]}>
            <MaterialCommunityIcons name="account" size={60} color={theme.accent} />
          </View>
          <AppText style={[styles.title, { color: theme.text }]}>Mi Perfil</AppText>
          <AppText style={[styles.subtitle, { color: theme.textMuted }]}>
            Chef Luna usará esto para personalizar tus recetas.
          </AppText>
        </View>

        {/* TARJETAS DE STATS PREMIUM */}
        <View style={styles.statsRow}>
          <View style={[styles.statCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
            <MaterialCommunityIcons name="wallet-outline" size={24} color={theme.accent} />
            <AppText style={[styles.statValue, { color: theme.text }]}>
              {formatearPrecio(presupuesto)}
            </AppText>
            <AppText style={[styles.statLabel, { color: theme.textMuted }]}>Presupuesto</AppText>
          </View>
          <View style={[styles.statCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
            <MaterialCommunityIcons name="calendar-check" size={24} color={theme.accent} />
            <AppText style={[styles.statValue, { color: theme.text }]}>
              {recetasPlanificadas} días
            </AppText>
            <AppText style={[styles.statLabel, { color: theme.textMuted }]}>Planificados</AppText>
          </View>
        </View>

        {/* PREFERENCIAS ALIMENTICIAS */}
        <AppText style={[styles.sectionTitle, { color: theme.accent }]}>
          PREFERENCIAS ALIMENTICIAS
        </AppText>
        
        <View style={[styles.listContainer, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <View style={styles.listItem}>
            <View style={[styles.iconBox, { backgroundColor: theme.iconBg }]}>
              <MaterialCommunityIcons name="leaf" size={20} color={theme.accent} />
            </View>
            <View style={styles.listTexts}>
              <AppText style={[styles.itemTitle, { color: theme.text }]}>Vegetariano</AppText>
              <AppText style={[styles.itemDesc, { color: theme.textMuted }]}>No carnes ni pescados</AppText>
            </View>
            <Switch
              value={prefs.vegetariano}
              onValueChange={() => togglePref('vegetariano')}
              trackColor={{ false: '#3A281E', true: theme.accent }}
              thumbColor={prefs.vegetariano ? '#1D1410' : '#9D806B'}
            />
          </View>

          <View style={[styles.divider, { backgroundColor: theme.cardBorder }]} />

          <View style={styles.listItem}>
            <View style={[styles.iconBox, { backgroundColor: theme.iconBg }]}>
              <MaterialCommunityIcons name="sprout" size={20} color={theme.accent} />
            </View>
            <View style={styles.listTexts}>
              <AppText style={[styles.itemTitle, { color: theme.text }]}>Vegano</AppText>
              <AppText style={[styles.itemDesc, { color: theme.textMuted }]}>Sin productos de origen animal</AppText>
            </View>
            <Switch
              value={prefs.vegano}
              onValueChange={() => togglePref('vegano')}
              trackColor={{ false: '#3A281E', true: theme.accent }}
              thumbColor={prefs.vegano ? '#1D1410' : '#9D806B'}
            />
          </View>

          <View style={[styles.divider, { backgroundColor: theme.cardBorder }]} />

          <View style={styles.listItem}>
            <View style={[styles.iconBox, { backgroundColor: theme.iconBg }]}>
              <MaterialCommunityIcons name="barley" size={20} color={theme.accent} />
            </View>
            <View style={styles.listTexts}>
              <AppText style={[styles.itemTitle, { color: theme.text }]}>Sin Gluten</AppText>
              <AppText style={[styles.itemDesc, { color: theme.textMuted }]}>Sin trigo, cebada ni centeno</AppText>
            </View>
            <Switch
              value={prefs.sinGluten}
              onValueChange={() => togglePref('sinGluten')}
              trackColor={{ false: '#3A281E', true: theme.accent }}
              thumbColor={prefs.sinGluten ? '#1D1410' : '#9D806B'}
            />
          </View>

          <View style={[styles.divider, { backgroundColor: theme.cardBorder }]} />

          <View style={styles.listItem}>
            <View style={[styles.iconBox, { backgroundColor: theme.iconBg }]}>
              <MaterialCommunityIcons name="cup-off" size={20} color={theme.accent} />
            </View>
            <View style={styles.listTexts}>
              <AppText style={[styles.itemTitle, { color: theme.text }]}>Sin Lácteos</AppText>
              <AppText style={[styles.itemDesc, { color: theme.textMuted }]}>Sin leche ni queso</AppText>
            </View>
            <Switch
              value={prefs.sinLacteos}
              onValueChange={() => togglePref('sinLacteos')}
              trackColor={{ false: '#3A281E', true: theme.accent }}
              thumbColor={prefs.sinLacteos ? '#1D1410' : '#9D806B'}
            />
          </View>
        </View>

        {/* APARIENCIA (MODO OSCURO / CREMA) */}
        <AppText style={[styles.sectionTitle, { color: theme.accent, marginTop: 24 }]}>
          APARIENCIA
        </AppText>
        <View style={[styles.listContainer, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <View style={styles.listItem}>
            <View style={[styles.iconBox, { backgroundColor: theme.iconBg }]}>
              <MaterialCommunityIcons name={isDark ? 'moon-waning-crescent' : 'white-balance-sunny'} size={20} color={theme.accent} />
            </View>
            <View style={styles.listTexts}>
              <AppText style={[styles.itemTitle, { color: theme.text }]}>Modo Crema</AppText>
              <AppText style={[styles.itemDesc, { color: theme.textMuted }]}>Fondo claro, ideal para el día</AppText>
            </View>
            <Switch
              value={!isDark}
              onValueChange={() => setIsDark(!isDark)}
              trackColor={{ false: '#3A281E', true: theme.accent }}
              thumbColor={!isDark ? '#1D1410' : '#9D806B'}
            />
          </View>
        </View>

        {/* AJUSTES Y LEGALES */}
        <AppText style={[styles.sectionTitle, { color: theme.accent, marginTop: 24 }]}>
          ACERCA DE
        </AppText>
        <View style={[styles.listContainer, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <TouchableOpacity style={styles.linkItem}>
            <AppText style={[styles.itemTitle, { color: theme.text }]}>Política de Privacidad</AppText>
            <MaterialCommunityIcons name="chevron-right" size={20} color={theme.textMuted} />
          </TouchableOpacity>
          <View style={[styles.divider, { backgroundColor: theme.cardBorder }]} />
          <TouchableOpacity style={styles.linkItem}>
            <AppText style={[styles.itemTitle, { color: theme.text }]}>Términos y Condiciones</AppText>
            <MaterialCommunityIcons name="chevron-right" size={20} color={theme.textMuted} />
          </TouchableOpacity>
          <View style={[styles.divider, { backgroundColor: theme.cardBorder }]} />
          <View style={styles.linkItem}>
            <AppText style={[styles.itemTitle, { color: theme.text }]}>Versión de la App</AppText>
            <AppText style={{ color: theme.textMuted, fontSize: 13 }}>v1.0.0</AppText>
          </View>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingHorizontal: 24, paddingTop: 60, paddingBottom: 120 },
  
  header: { alignItems: 'center', marginBottom: 30 },
  avatarWrapper: {
    width: 100, height: 100, borderRadius: 50,
    borderWidth: 2, justifyContent: 'center', alignItems: 'center', marginBottom: 16,
  },
  title: { fontSize: 28, fontWeight: '900', letterSpacing: -0.5 },
  subtitle: { fontSize: 14, fontWeight: '500', textAlign: 'center', marginTop: 8, paddingHorizontal: 20 },

  statsRow: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  statCard: {
    flex: 1, borderRadius: 16, padding: 16, borderWidth: 1,
    alignItems: 'center', justifyContent: 'center',
  },
  statValue: { fontSize: 18, fontWeight: '900', marginTop: 8 },
  statLabel: { fontSize: 12, fontWeight: '600', marginTop: 4 },

  sectionTitle: { fontSize: 11, fontWeight: '900', letterSpacing: 1.5, marginBottom: 12, marginLeft: 4 },
  
  listContainer: { borderRadius: 20, borderWidth: 1, overflow: 'hidden' },
  listItem: { flexDirection: 'row', alignItems: 'center', padding: 16 },
  linkItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16 },
  
  iconBox: { width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  listTexts: { flex: 1, paddingRight: 10 },
  itemTitle: { fontSize: 15, fontWeight: '800' },
  itemDesc: { fontSize: 12, fontWeight: '500', marginTop: 2 },
  
  divider: { height: 1, marginLeft: 68 },
});