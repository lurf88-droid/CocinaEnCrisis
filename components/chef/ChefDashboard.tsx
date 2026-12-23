import { useMemo } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { AppText } from '@/components/ui/AppText';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import { Radius, Spacing } from '@/constants/theme';

type Props = {
  nombre?: string;
  mensaje: string;
};

export function ChefDashboard({ nombre = 'Chef Luna', mensaje }: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.header}>
          <View style={styles.avatarWrap}>
            <Image source={require('@/assets/images/chef-avatar.png')} style={styles.avatar} />
            <View style={styles.avatarBadge}>
              <MaterialCommunityIcons name="chef-hat" size={11} color={theme.primaryText} />
            </View>
          </View>

          <View style={styles.identity}>
            <AppText style={styles.eyebrow}>ANÁLISIS DE TU COCINA</AppText>
            <AppText style={styles.title}>Consejo de {nombre}</AppText>
          </View>

          <View style={styles.statusBadge}>
            <MaterialCommunityIcons
              name="check-circle-outline"
              size={13}
              color={theme.success}
            />
            <AppText style={styles.statusText}>LISTO</AppText>
          </View>
        </View>

        <View style={styles.messageCard}>
          <View style={styles.quoteIcon}>
            <MaterialCommunityIcons name="format-quote-open" size={21} color={theme.accent} />
          </View>
          <AppText style={styles.message}>{mensaje}</AppText>
        </View>

        <View style={styles.footer}>
          <MaterialCommunityIcons name="chef-hat" size={16} color={theme.accent} />
          <AppText style={styles.footerText}>
            Basado en tu despensa, presupuesto y opciones disponibles.
          </AppText>
        </View>
      </View>
    </View>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    container: { width: '100%', marginBottom: Spacing.sm },
    card: {
      width: '100%',
      backgroundColor: theme.card,
      borderRadius: 23,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 16,
    },
    header: { width: '100%', flexDirection: 'row', alignItems: 'center' },
    avatarWrap: {
      width: 58,
      height: 58,
      borderRadius: 18,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      backgroundColor: theme.inputBg,
      padding: 3,
      marginRight: 11,
      position: 'relative',
      flexShrink: 0,
    },
    avatar: { width: '100%', height: '100%', borderRadius: 14 },
    avatarBadge: {
      position: 'absolute',
      right: -4,
      bottom: -4,
      width: 25,
      height: 25,
      borderRadius: 9,
      backgroundColor: theme.accent,
      borderWidth: 3,
      borderColor: theme.card,
      alignItems: 'center',
      justifyContent: 'center',
    },
    identity: { flex: 1, minWidth: 0 },
    eyebrow: { color: theme.accent, fontSize: 7, fontWeight: '900', letterSpacing: 1.2 },
    title: {
      color: theme.text,
      fontSize: 16,
      lineHeight: 21,
      fontWeight: '900',
      marginTop: 2,
    },
    statusBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      marginLeft: 8,
      paddingHorizontal: 8,
      paddingVertical: 6,
      borderRadius: Radius.pill,
      backgroundColor: theme.success + '22',
      borderWidth: 1,
      borderColor: theme.success + '55',
      flexShrink: 0,
    },
    statusText: {
      color: theme.success,
      fontSize: 6,
      fontWeight: '900',
      letterSpacing: 0.8,
    },
    messageCard: {
      width: '100%',
      marginTop: 15,
      backgroundColor: theme.inputBg,
      borderRadius: 17,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 14,
    },
    quoteIcon: {
      width: 34,
      height: 34,
      borderRadius: 11,
      backgroundColor: theme.card,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 9,
    },
    message: {
      color: theme.text,
      fontSize: 13,
      lineHeight: 21,
      fontWeight: '700',
    },
    footer: {
      width: '100%',
      marginTop: 13,
      paddingTop: 12,
      borderTopWidth: 1,
      borderTopColor: theme.divider,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 7,
    },
    footerText: {
      flex: 1,
      color: theme.textMuted,
      fontSize: 8,
      lineHeight: 13,
      fontWeight: '700',
    },
  });