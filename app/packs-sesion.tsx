// app/packs-sesion.tsx

import { useMemo } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import { useSesionCompra } from '@/context/SesionCompraContext';
import { resolverPacks } from '@/data/packs';
import { crearItem, crearTicket } from '@/lib/sesion';

export default function PacksSesionScreen() {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { sesion, agregarTicket } = useSesionCompra();

  const packs = useMemo(() => resolverPacks(), []);

  const handleAgregarPack = (packId: string) => {
    if (!sesion) {
      // Sin sesión activa → no debería llegar aquí, pero defensivo
      router.replace('/sesion-compra');
      return;
    }

    const pack = packs.find((p) => p.id === packId);
    if (!pack || pack.ingredientes.length === 0) return;

    const items = pack.ingredientes.map((ing) =>
      crearItem({
        ingredienteId: ing.id,
        nombre: ing.nombre,
        cantidad: 1,
        unidad: ing.unidad,
        fuente: 'pack',
      }),
    );

    agregarTicket(
      crearTicket({
        tienda: pack.nombre,
        items,
        fuente: 'pack',
      }),
    );

    void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    router.back();
  };

  return (
    <View style={styles.root}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backBtn}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <MaterialCommunityIcons
              name="arrow-left"
              size={22}
              color={theme.text}
            />
          </TouchableOpacity>
          <View style={{ flex: 1 }}>
            <Text style={styles.eyebrow}>PACKS RÁPIDOS</Text>
            <Text style={styles.title}>Agrega un pack completo</Text>
          </View>
        </View>

        <Text style={styles.subtitle}>
          Cada pack agrega varios ingredientes a tu sesión de una sola vez.
          Después puedes editar cantidades y precios como cualquier ticket.
        </Text>

        {/* LISTA DE PACKS */}
        {packs.map((pack) => {
          const vacio = pack.ingredientes.length === 0;
          return (
            <TouchableOpacity
              key={pack.id}
              style={[styles.packCard, vacio && { opacity: 0.4 }]}
              disabled={vacio}
              onPress={() => handleAgregarPack(pack.id)}
              activeOpacity={0.86}
            >
              <View style={styles.packHeader}>
                <Text style={styles.packEmoji}>{pack.emoji}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={styles.packNombre}>{pack.nombre}</Text>
                  <Text style={styles.packDesc}>{pack.descripcion}</Text>
                </View>
                <View style={styles.countBadge}>
                  <Text style={styles.countText}>
                    {pack.ingredientes.length}
                  </Text>
                </View>
              </View>

              <View style={styles.chipsRow}>
                {pack.ingredientes.slice(0, 4).map((ing) => (
                  <View key={ing.id} style={styles.chip}>
                    <Text style={styles.chipText} numberOfLines={1}>
                      {ing.nombre}
                    </Text>
                  </View>
                ))}
                {pack.ingredientes.length > 4 && (
                  <View style={styles.chip}>
                    <Text style={styles.chipText}>
                      +{pack.ingredientes.length - 4}
                    </Text>
                  </View>
                )}
              </View>

              <View style={styles.addRow}>
                <MaterialCommunityIcons
                  name="plus"
                  size={16}
                  color={theme.accent}
                />
                <Text style={styles.addRowText}>Agregar a la sesión</Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    root: { flex: 1, backgroundColor: theme.background },
    container: { flex: 1 },
    content: { paddingHorizontal: 16, paddingBottom: 60 },

    header: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      paddingTop: 20,
      paddingBottom: 16,
    },
    backBtn: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: theme.card,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      alignItems: 'center',
      justifyContent: 'center',
    },
    eyebrow: {
      color: theme.accent,
      fontSize: 11,
      fontWeight: '800',
      letterSpacing: 2,
      marginBottom: 4,
    },
    title: {
      color: theme.text,
      fontSize: 22,
      fontWeight: '900',
    },
    subtitle: {
      color: theme.textMuted,
      fontSize: 13,
      fontWeight: '700',
      lineHeight: 19,
      marginBottom: 20,
    },

    packCard: {
      backgroundColor: theme.card,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 16,
      marginBottom: 12,
    },
    packHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      marginBottom: 12,
    },
    packEmoji: { fontSize: 32 },
    packNombre: {
      color: theme.text,
      fontSize: 16,
      fontWeight: '900',
    },
    packDesc: {
      color: theme.textMuted,
      fontSize: 12,
      fontWeight: '700',
      marginTop: 2,
    },
    countBadge: {
      minWidth: 34,
      height: 34,
      paddingHorizontal: 8,
      borderRadius: 12,
      backgroundColor: theme.accent,
      alignItems: 'center',
      justifyContent: 'center',
    },
    countText: {
      color: theme.primaryText,
      fontSize: 14,
      fontWeight: '900',
    },

    chipsRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 6,
      marginBottom: 12,
    },
    chip: {
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: 999,
      backgroundColor: theme.inputBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    chipText: {
      color: theme.text,
      fontSize: 11,
      fontWeight: '800',
    },

    addRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
      paddingVertical: 10,
      borderTopWidth: 1,
      borderTopColor: theme.cardBorder,
    },
    addRowText: {
      color: theme.accent,
      fontSize: 13,
      fontWeight: '900',
    },
  });