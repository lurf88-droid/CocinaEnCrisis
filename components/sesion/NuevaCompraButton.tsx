// components/sesion/NuevaCompraButton.tsx

import { useMemo } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import { useSesionCompra } from '@/context/SesionCompraContext';

export function NuevaCompraButton() {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { sesion, cargando } = useSesionCompra();

  if (cargando) return null;

  const enCurso = sesion !== null && sesion.tickets.length > 0;

  return (
    <TouchableOpacity
      style={[styles.btn, enCurso && styles.btnActive]}
      onPress={() => router.push('/sesion-compra')}
      activeOpacity={0.86}
    >
      <View style={styles.iconWrap}>
        <MaterialCommunityIcons
          name={enCurso ? 'play' : 'cart-plus'}
          size={22}
          color={enCurso ? theme.primaryText : theme.accent}
        />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[styles.title, enCurso && styles.titleActive]}>
          {enCurso ? 'Continuar compra' : 'Nueva compra'}
        </Text>
        <Text style={[styles.sub, enCurso && styles.subActive]}>
          {enCurso
            ? `${sesion.tickets.length} ticket${sesion.tickets.length === 1 ? '' : 's'} en curso`
            : 'Agrega tickets, arma tu despensa'}
        </Text>
      </View>
      <MaterialCommunityIcons
        name="chevron-right"
        size={22}
        color={enCurso ? theme.primaryText : theme.accent}
      />
    </TouchableOpacity>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    btn: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      padding: 14,
      borderRadius: 18,
      backgroundColor: theme.card,
      borderWidth: 1.5,
      borderColor: theme.accent,
      marginBottom: 16,
    },
    btnActive: {
      backgroundColor: theme.accent,
      borderColor: theme.accent,
    },
    iconWrap: {
      width: 42,
      height: 42,
      borderRadius: 14,
      backgroundColor: 'rgba(0,0,0,0.15)',
      alignItems: 'center',
      justifyContent: 'center',
    },
    title: {
      color: theme.text,
      fontSize: 15,
      fontWeight: '900',
    },
    titleActive: {
      color: theme.primaryText,
    },
    sub: {
      color: theme.textMuted,
      fontSize: 12,
      fontWeight: '700',
      marginTop: 2,
    },
    subActive: {
      color: theme.primaryText,
      opacity: 0.85,
    },
  });