import React, { useMemo, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import { Radius, Spacing } from '@/constants/theme';
import { REGIONES, etiquetaRegion, type RegionId } from '@/data/regiones-mexico';
import { useCiudad } from '@/hooks/use-ciudad';

export function CiudadSelector() {
  const { region, regionId, setRegionId } = useCiudad();
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const [visible, setVisible] = useState(false);

  const elegir = async (id: RegionId) => {
    await setRegionId(id);
    setVisible(false);
  };

  return (
    <>
      <TouchableOpacity style={styles.selector} onPress={() => setVisible(true)} activeOpacity={0.8}>
        <MaterialCommunityIcons name="map-marker" size={20} color={theme.accent} style={styles.selectorIcon} />
        <View style={styles.selectorTextos}>
          <Text style={styles.selectorLabel}>Tu ciudad</Text>
          <Text style={styles.selectorValor} numberOfLines={1}>{etiquetaRegion(region)}</Text>
        </View>
        <MaterialCommunityIcons name="chevron-down" size={20} color={theme.accent} />
      </TouchableOpacity>

      <Modal visible={visible} animationType="slide" transparent onRequestClose={() => setVisible(false)}>
        <Pressable style={styles.overlay} onPress={() => setVisible(false)}>
          <Pressable style={styles.sheet} onPress={(e) => e.stopPropagation()}>
            <Text style={styles.sheetTitulo}>Elige tu ciudad</Text>
            <Text style={styles.sheetSubtitulo}>
              Los precios de tortilla, jitomate y canasta básica se ajustan por región.
            </Text>

            <ScrollView style={styles.lista} keyboardShouldPersistTaps="handled">
              {REGIONES.map((item) => {
                const activo = item.id === regionId;
                return (
                  <TouchableOpacity
                    key={item.id}
                    style={[styles.opcion, activo && styles.opcionActiva]}
                    onPress={() => elegir(item.id)}
                  >
                    <View style={styles.opcionTextos}>
                      <Text style={[styles.opcionNombre, activo && styles.opcionNombreActivo]}>
                        {item.nombre}
                      </Text>
                      <Text style={styles.opcionMeta}>{item.estado} · {item.zona}</Text>
                      <Text style={styles.opcionPrecios}>
                        Tortilla ${item.tortillaKg}/kg · Jitomate ~${item.jitomateKg}/kg
                      </Text>
                    </View>
                    {activo && <Text style={styles.check}>✓</Text>}
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            <TouchableOpacity style={styles.cerrar} onPress={() => setVisible(false)}>
              <Text style={styles.cerrarTexto}>Cerrar</Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    selector: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: 'transparent',
      paddingVertical: 4,
      gap: 10,
    },
    selectorIcon: { marginRight: 4 },
    selectorTextos: { flex: 1 },
    selectorLabel: { color: theme.accent, fontSize: 11, fontWeight: '800', letterSpacing: 0.5 },
    selectorValor: { color: theme.text, fontSize: 18, fontWeight: '900', marginTop: 3 },
    selectorChevron: { color: theme.accent, fontSize: 18 },
    overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.72)', justifyContent: 'flex-end' },
    sheet: {
      backgroundColor: theme.background,
      borderTopLeftRadius: Radius.xl,
      borderTopRightRadius: Radius.xl,
      maxHeight: '85%',
      paddingTop: Spacing.xl,
      paddingHorizontal: Spacing.xl,
      paddingBottom: Spacing.xxl,
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    sheetTitulo: { color: theme.text, fontSize: 22, fontWeight: '900' },
    sheetSubtitulo: {
      color: theme.textMuted,
      fontSize: 13,
      marginTop: Spacing.sm,
      marginBottom: Spacing.lg,
      lineHeight: 19,
    },
    lista: { maxHeight: 420 },
    opcion: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.card,
      borderRadius: Radius.lg,
      padding: Spacing.lg,
      marginBottom: Spacing.sm,
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    opcionActiva: {
      borderColor: theme.accent,
      backgroundColor: theme.iconBg,
    },
    opcionTextos: { flex: 1 },
    opcionNombre: { color: theme.text, fontSize: 16, fontWeight: '900' },
    opcionNombreActivo: { color: theme.accent },
    opcionMeta: { color: theme.accent, fontSize: 12, marginTop: 2 },
    opcionPrecios: { color: theme.textMuted, fontSize: 11, marginTop: 4 },
    check: {
      color: theme.accent,
      fontSize: 20,
      fontWeight: '900',
      marginLeft: Spacing.sm,
    },
    cerrar: {
      marginTop: Spacing.md,
      backgroundColor: theme.accent,
      padding: Spacing.lg,
      borderRadius: Radius.pill,
      alignItems: 'center',
    },
    cerrarTexto: { color: theme.primaryText, fontWeight: '900' },
  });