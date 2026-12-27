// components/sesion/HistorialComprasButton.tsx

import { useMemo } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { useTheme, type ThemeColors } from '@/context/ThemeContext';

export function HistorialComprasButton() {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <TouchableOpacity
      style={styles.btn}
      onPress={() => router.push('/historial-compras')}
      activeOpacity={0.86}
    >
      <View style={styles.iconWrap}>
        <MaterialCommunityIcons name="history" size={20} color={theme.accent} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>Historial de compras</Text>
        <Text style={styles.sub}>Ver gastos y tickets anteriores</Text>
      </View>
      <MaterialCommunityIcons name="chevron-right" size={20} color={theme.accent} />
    </TouchableOpacity>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    btn: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      backgroundColor: theme.card,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      paddingVertical: 14,
      paddingHorizontal: 16,
    },
    iconWrap: {
      width: 40,
      height: 40,
      borderRadius: 12,
      backgroundColor: theme.iconBg,
      alignItems: 'center',
      justifyContent: 'center',
    },
    title: { color: theme.text, fontSize: 14, fontWeight: '900' },
    sub: {
      color: theme.textMuted,
      fontSize: 11,
      fontWeight: '700',
      marginTop: 2,
    },
  });