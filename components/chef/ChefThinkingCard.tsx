import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { AppText } from '@/components/ui/AppText';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import { Radius, Spacing } from '@/constants/theme';

export function ChefThinkingCard() {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.iconWrap}>
          <MaterialCommunityIcons name="chef-hat" size={27} color={theme.accent} />
        </View>
        <View style={styles.headerText}>
          <AppText style={styles.eyebrow}>CHEF LUNA</AppText>
          <AppText style={styles.title}>Estoy revisando tu cocina</AppText>
          <AppText style={styles.subtitle}>Buscando la mejor salida para hoy</AppText>
        </View>
      </View>

      <View style={styles.progressTrack}>
        <View style={styles.progressFill} />
      </View>

      <View style={styles.steps}>
        <ThinkingStep icon="basket-outline" title="Tu despensa" text="Revisando los ingredientes que tienes" />
        <ThinkingStep icon="cash" title="Tu presupuesto" text="Comparando costos y opciones" />
        <ThinkingStep icon="silverware-fork-knife" title="Tus recetas" text="Buscando la mejor combinación" />
      </View>

      <View style={styles.footer}>
        <MaterialCommunityIcons name="lightbulb-outline" size={17} color={theme.accent} />
        <AppText style={styles.footerText}>
          No necesitas decidir nada todavía. Chef Luna está comparando las opciones.
        </AppText>
      </View>
    </View>
  );
}

function ThinkingStep({
  icon,
  title,
  text,
}: {
  icon: React.ComponentProps<typeof MaterialCommunityIcons>['name'];
  title: string;
  text: string;
}) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.step}>
      <View style={styles.stepIcon}>
        <MaterialCommunityIcons name={icon} size={19} color={theme.accent} />
      </View>
      <View style={styles.stepContent}>
        <AppText style={styles.stepTitle}>{title}</AppText>
        <AppText style={styles.stepText}>{text}</AppText>
      </View>
      <MaterialCommunityIcons name="dots-horizontal" size={19} color={theme.textMuted} />
    </View>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    card: {
      backgroundColor: theme.card,
      borderRadius: 24,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 18,
    },
    header: { flexDirection: 'row', alignItems: 'center' },
    iconWrap: {
      width: 52,
      height: 52,
      borderRadius: 17,
      backgroundColor: theme.iconBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 12,
    },
    headerText: { flex: 1 },
    eyebrow: { color: theme.accent, fontSize: 7, fontWeight: '900', letterSpacing: 1.3 },
    title: { color: theme.text, fontSize: 18, fontWeight: '900', marginTop: 2 },
    subtitle: { color: theme.textMuted, fontSize: 10, marginTop: 3 },
    progressTrack: {
      height: 7,
      borderRadius: Radius.pill,
      backgroundColor: theme.divider,
      overflow: 'hidden',
      marginTop: 17,
    },
    progressFill: {
      width: '72%',
      height: '100%',
      borderRadius: Radius.pill,
      backgroundColor: theme.accent,
    },
    steps: { marginTop: 16, gap: 9 },
    step: {
      minHeight: 60,
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.inputBg,
      borderRadius: 15,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      paddingHorizontal: 11,
      paddingVertical: 9,
    },
    stepIcon: {
      width: 38,
      height: 38,
      borderRadius: 12,
      backgroundColor: theme.iconBg,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 10,
    },
    stepContent: { flex: 1 },
    stepTitle: { color: theme.text, fontSize: 11, fontWeight: '900' },
    stepText: { color: theme.textMuted, fontSize: 9, lineHeight: 14, marginTop: 2 },
    footer: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 8,
      marginTop: 14,
      paddingTop: 13,
      borderTopWidth: 1,
      borderTopColor: theme.divider,
    },
    footerText: { flex: 1, color: theme.textMuted, fontSize: 9, lineHeight: 15 },
  });