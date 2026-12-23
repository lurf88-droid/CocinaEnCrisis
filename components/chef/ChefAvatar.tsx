import { useMemo } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { AppText } from '@/components/ui/AppText';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import { Radius, Spacing } from '@/constants/theme';

type Props = {
  nombre?: string;
  estado?: string;
};

export function ChefAvatar({
  nombre = 'Chef Luna',
  estado = 'Lista para ayudarte',
}: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.container}>
      <View style={styles.avatarWrap}>
        <View style={styles.avatarRing}>
          <Image source={require('@/assets/images/chef-avatar.webp')} style={styles.avatar} />
        </View>
        <View style={styles.badge}>
          <MaterialCommunityIcons name="chef-hat" size={12} color={theme.primaryText} />
        </View>
      </View>

      <View style={styles.info}>
        <AppText style={styles.eyebrow}>TU CHEF PERSONAL</AppText>
        <AppText style={styles.nombre}>{nombre}</AppText>
        <View style={styles.statusRow}>
          <View style={styles.statusDot} />
          <AppText style={styles.subtitulo}>{estado}</AppText>
        </View>
      </View>
    </View>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    container: { flexDirection: 'row', alignItems: 'center' },
    avatarWrap: {
      width: 62,
      height: 62,
      position: 'relative',
      marginRight: Spacing.md,
    },
    avatarRing: {
      width: 62,
      height: 62,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      backgroundColor: theme.iconBg,
      padding: 3,
      alignItems: 'center',
      justifyContent: 'center',
    },
    avatar: { width: '100%', height: '100%', borderRadius: 16 },
    badge: {
      position: 'absolute',
      right: -3,
      bottom: -3,
      width: 26,
      height: 26,
      borderRadius: 9,
      backgroundColor: theme.accent,
      borderWidth: 3,
      borderColor: theme.card,
      alignItems: 'center',
      justifyContent: 'center',
    },
    info: { flex: 1 },
    eyebrow: {
      color: theme.accent,
      fontSize: 7,
      fontWeight: '900',
      letterSpacing: 1.2,
    },
    nombre: {
      color: theme.text,
      fontSize: 18,
      fontWeight: '900',
      marginTop: 2,
    },
    statusRow: { flexDirection: 'row', alignItems: 'center', marginTop: 5 },
    statusDot: {
      width: 6,
      height: 6,
      borderRadius: Radius.pill,
      backgroundColor: theme.success,
      marginRight: 6,
    },
    subtitulo: {
      color: theme.textMuted,
      fontSize: 10,
      fontWeight: '700',
    },
  });