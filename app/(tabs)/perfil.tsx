import React from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  View,
  Switch,
  Linking,
  Image,
  Alert,
} from 'react-native';
import Constants from 'expo-constants';
import { 
  Wallet, 
  CalendarCheck, 
  Leaf, 
  Sprout, 
  Wheat, 
  MilkOff, 
  Moon, 
  Sun, 
  ChevronRight,
  Cloud,
  Star
} from 'lucide-react-native';
import { AppText } from '@/components/ui/AppText';
import { Screen } from '@/components/ui/Screen';
import { useIngredientes } from '@/context/IngredientesContext';
import { useWeeklyMenu } from '@/context/WeeklyMenuContext';
import { formatearPrecio } from '@/data/recetas';
import { useTheme } from '@/context/ThemeContext';
import { useUserPreferences } from '@/context/UserPreferencesContext';

export default function PerfilScreen() {
  const { presupuesto } = useIngredientes();
  const { menu } = useWeeklyMenu();
  const { mode, colors: theme, toggleTheme } = useTheme();
  const { preferences, togglePreference } = useUserPreferences();

  const recetasPlanificadas = Object.keys(menu).filter(k => menu[k as keyof typeof menu] !== null).length;
  const isDark = mode === 'dark';

  // 👇 Lógica del Nivel de Chef (Gamificación)
  const nivelChef = recetasPlanificadas > 15 
    ? 'Chef Maestro ⭐⭐⭐' 
    : recetasPlanificadas > 5 
      ? 'Chef Experto ⭐⭐' 
      : 'Chef Aprendiz ⭐';

  const abrirPolitica = () => {
    Linking.openURL('https://torch-asphalt-981.notion.site/Politica-de-Privacidad-de-Chef-Luna-3f159575e70d80d4ad9ddfb8dbbefc6b?pvs=143');
  };

  const abrirTerminos = () => {
    Linking.openURL('https://torch-asphalt-981.notion.site/T-rminos-y-Condiciones-Chef-Luna-42f59575e70d804da5bcc3a7a2cb119c?pvs=143');
  };

  return (
    <Screen style={styles.container}>
      
      {/* 1. HEADER PREMIUM CON LOGO Y NIVEL */}
      <View style={styles.header}>
        <View style={[styles.avatarWrapper, { borderColor: theme.accent, shadowColor: theme.accent }]}>
          <Image 
            source={require('../../assets/images/icon.png')} 
            style={styles.avatarImage} 
          />
        </View>
        <AppText style={[styles.title, { color: theme.text }]}>Mi Perfil</AppText>
        
        {/* Badge de Nivel */}
        <View style={[styles.levelBadge, { borderColor: theme.accent, backgroundColor: theme.iconBg }]}>
          <Star size={12} color={theme.accent} fill={theme.accent} />
          <AppText style={[styles.levelText, { color: theme.accent }]}>
            {nivelChef}
          </AppText>
        </View>
      </View>

      {/* 2. TARJETAS DE STATS */}
      <View style={styles.statsRow}>
        <View style={[styles.statCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <Wallet size={24} color={theme.accent} strokeWidth={2} />
          <AppText style={[styles.statValue, { color: theme.text }]}>
            {formatearPrecio(presupuesto)}
          </AppText>
          <AppText style={[styles.statLabel, { color: theme.textMuted }]}>Presupuesto</AppText>
        </View>
        <View style={[styles.statCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <CalendarCheck size={24} color={theme.accent} strokeWidth={2} />
          <AppText style={[styles.statValue, { color: theme.text }]}>
            {recetasPlanificadas} días
          </AppText>
          <AppText style={[styles.statLabel, { color: theme.textMuted }]}>Planificados</AppText>
        </View>
      </View>

      {/* 3. TARJETA DE SINCRONIZACIÓN (PRÓXIMAMENTE) */}
      <TouchableOpacity 
        activeOpacity={0.8} 
        style={[styles.cloudCard, { backgroundColor: theme.card, borderColor: theme.accent }]}
        onPress={() => Alert.alert('Próximamente ☁️', 'Muy pronto podrás guardar tus recetas en la nube y acceder a ellas desde cualquier dispositivo.')}
      >
        <View style={[styles.cloudIconWrap, { backgroundColor: theme.accent + '20' }]}>
          <Cloud size={24} color={theme.accent} />
        </View>
        <View style={styles.cloudTextWrap}>
          <AppText style={[styles.cloudTitle, { color: theme.text }]}>Sincronización en la nube</AppText>
          <AppText style={[styles.cloudSubtitle, { color: theme.textMuted }]}>Próximamente: No pierdas tus recetas al cambiar de teléfono.</AppText>
        </View>
        <ChevronRight size={20} color={theme.textMuted} />
      </TouchableOpacity>

      {/* 4. PREFERENCIAS ALIMENTICIAS */}
      <AppText style={[styles.sectionTitle, { color: theme.accent }]}>
        PREFERENCIAS ALIMENTICIAS
      </AppText>
      
      <View style={[styles.listContainer, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
        <View style={styles.listItem}>
          <View style={[styles.iconBox, { backgroundColor: theme.iconBg }]}>
            <Leaf size={20} color={theme.accent} strokeWidth={2.5} />
          </View>
          <View style={styles.listTexts}>
            <AppText style={[styles.itemTitle, { color: theme.text }]}>Vegetariano</AppText>
            <AppText style={[styles.itemDesc, { color: theme.textMuted }]}>No carnes ni pescados</AppText>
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
            <AppText style={[styles.itemTitle, { color: theme.text }]}>Vegano</AppText>
            <AppText style={[styles.itemDesc, { color: theme.textMuted }]}>Sin productos de origen animal</AppText>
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
            <AppText style={[styles.itemTitle, { color: theme.text }]}>Sin Gluten</AppText>
            <AppText style={[styles.itemDesc, { color: theme.textMuted }]}>Sin trigo, cebada ni centeno</AppText>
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
            <AppText style={[styles.itemTitle, { color: theme.text }]}>Sin Lácteos</AppText>
            <AppText style={[styles.itemDesc, { color: theme.textMuted }]}>Sin leche ni queso</AppText>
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
      <AppText style={[styles.sectionTitle, { color: theme.accent, marginTop: 24 }]}>
        APARIENCIA
      </AppText>
      <View style={[styles.listContainer, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
        <View style={styles.listItem}>
          <View style={[styles.iconBox, { backgroundColor: theme.iconBg }]}>
            {isDark ? (
              <Moon size={20} color={theme.accent} strokeWidth={2.5} />
            ) : (
              <Sun size={20} color={theme.accent} strokeWidth={2.5} />
            )}
          </View>
          <View style={styles.listTexts}>
            <AppText style={[styles.itemTitle, { color: theme.text }]}>Modo Crema</AppText>
            <AppText style={[styles.itemDesc, { color: theme.textMuted }]}>Fondo claro, ideal para el día</AppText>
          </View>
          <Switch
            value={!isDark}
            onValueChange={(val) => toggleTheme(val)}
            trackColor={{ false: theme.divider, true: theme.accent }}
            thumbColor={!isDark ? theme.primaryText : theme.textMuted}
          />
        </View>
      </View>

      {/* 6. ACERCA DE */}
      <AppText style={[styles.sectionTitle, { color: theme.accent, marginTop: 24 }]}>
        ACERCA DE
      </AppText>
      <View style={[styles.listContainer, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
        <TouchableOpacity style={styles.linkItem} onPress={abrirPolitica}>
          <AppText style={[styles.itemTitle, { color: theme.text }]}>Política de Privacidad</AppText>
          <ChevronRight size={20} color={theme.textMuted} />
        </TouchableOpacity>
        
        <View style={[styles.divider, { backgroundColor: theme.cardBorder }]} />
        
        <TouchableOpacity style={styles.linkItem} onPress={abrirTerminos}>
          <AppText style={[styles.itemTitle, { color: theme.text }]}>Términos y Condiciones</AppText>
          <ChevronRight size={20} color={theme.textMuted} />
        </TouchableOpacity>
        
        <View style={[styles.divider, { backgroundColor: theme.cardBorder }]} />
        
        <View style={styles.linkItem}>
          <AppText style={[styles.itemTitle, { color: theme.text }]}>Versión de la App</AppText>
          <AppText style={{ color: theme.textMuted, fontSize: 13 }}>
            v{Constants.expoConfig?.version || '1.0.6'}
          </AppText>
        </View>
      </View>

      <View style={{ height: 120 }} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 120,
  },
  header: { alignItems: 'center', marginBottom: 30 },
  avatarWrapper: {
    width: 100, height: 100, borderRadius: 50,
    borderWidth: 2, justifyContent: 'center', alignItems: 'center', marginBottom: 16,
    shadowOpacity: 0.3, shadowRadius: 15, shadowOffset: { width: 0, height: 0 }, elevation: 8,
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
  statsRow: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  statCard: {
    flex: 1, borderRadius: 16, padding: 16, borderWidth: 1,
    alignItems: 'center', justifyContent: 'center',
  },
  statValue: { fontSize: 18, fontWeight: '900', marginTop: 8 },
  statLabel: { fontSize: 12, fontWeight: '600', marginTop: 4 },
  
  // Estilos de la tarjeta Cloud
  cloudCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    marginBottom: 24,
  },
  cloudIconWrap: {
    width: 44, height: 44, borderRadius: 12,
    justifyContent: 'center', alignItems: 'center', marginRight: 12,
  },
  cloudTextWrap: { flex: 1 },
  cloudTitle: { fontSize: 15, fontWeight: '800' },
  cloudSubtitle: { fontSize: 11, marginTop: 2, lineHeight: 15 },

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