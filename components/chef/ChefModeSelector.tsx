import { useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { AppText } from '@/components/ui/AppText';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import type { ChefMode } from '@/utils/chefMode';

type Props = {
  modo: ChefMode;
  cambiarModo: (modo: ChefMode) => void;
};

type ModoConfig = {
  id: ChefMode;
  titulo: string;
  descripcion: string;
  microcopy: string;
  icono: React.ComponentProps<typeof MaterialCommunityIcons>['name'];
};

const MODOS: ModoConfig[] = [
  {
    id: 'crisis',
    titulo: 'Resuélveme la comida',
    descripcion: 'No quiero seguir pensando. Elige por mí con lo que ya tengo.',
    microcopy: 'DECISIÓN TOTAL',
    icono: 'fire',
  },
  {
    id: 'ahorro',
    titulo: 'No quiero gastar de más',
    descripcion: 'Aprovecha mi despensa y evita compras innecesarias.',
    microcopy: 'CUIDAR EL BOLSILLO',
    icono: 'piggy-bank-outline',
  },
  {
    id: 'rapido',
    titulo: 'Tengo poco tiempo',
    descripcion: 'Busca algo que pueda resolver rápido y sin complicarme.',
    microcopy: 'SALIDA RÁPIDA',
    icono: 'clock-fast',
  },
  {
    id: 'antojo',
    titulo: 'Quiero algo que se me antoje',
    descripcion: 'Dame una opción rica y disfrutable sin ignorar mi despensa.',
    microcopy: 'DARME UN GUSTO',
    icono: 'heart-outline',
  },
];

export function ChefModeSelector({ modo, cambiarModo }: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.container}>
      <View style={styles.intro}>
        <AppText style={styles.introEyebrow}>¿CUÁL ES TU CRISIS HOY?</AppText>
        <AppText style={styles.introText}>
          Dime qué necesitas resolver y Chef Luna ajustará su decisión.
        </AppText>
      </View>

      <View style={styles.grid}>
        {MODOS.map((item) => {
          const activo = modo === item.id;

          return (
            <Pressable
              key={item.id}
              onPress={() => cambiarModo(item.id)}
              style={({ pressed }) => [
                styles.card,
                activo && styles.cardActive,
                pressed && styles.cardPressed,
              ]}
            >
              <View style={styles.topRow}>
                <View style={[styles.iconBox, activo && styles.iconBoxActive]}>
                  <MaterialCommunityIcons
                    name={item.icono}
                    size={22}
                    color={activo ? theme.primaryText : theme.accent}
                  />
                </View>

                {activo && (
                  <View style={styles.activeBadge}>
                    <MaterialCommunityIcons name="check" size={11} color={theme.primaryText} />
                    <AppText style={styles.activeBadgeText}>ELEGIDO</AppText>
                  </View>
                )}
              </View>

              <AppText style={[styles.microcopy, activo && styles.microcopyActive]}>
                {item.microcopy}
              </AppText>

              <AppText style={[styles.name, activo && styles.nameActive]}>
                {item.titulo}
              </AppText>

              <AppText style={[styles.description, activo && styles.descriptionActive]}>
                {item.descripcion}
              </AppText>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.note}>
        <MaterialCommunityIcons name="chef-hat" size={15} color={theme.accent} />
        <AppText style={styles.noteText}>
          Chef Luna usa el mismo recetario, pero cambia la estrategia según tu situación.
        </AppText>
      </View>
    </View>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    container: { marginTop: Spacing.sm },
    intro: { marginBottom: 12 },
    introEyebrow: {
      color: theme.accent,
      fontSize: 7,
      fontWeight: '900',
      letterSpacing: 1.4,
    },
    introText: {
      marginTop: 4,
      color: theme.textMuted,
      fontSize: 10,
      lineHeight: 15,
    },
    grid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      rowGap: 10,
    },
    card: {
      width: '48.5%',
      minHeight: 166,
      backgroundColor: theme.card,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      borderRadius: Radius.xl,
      padding: 14,
    },
    cardActive: {
      backgroundColor: theme.iconBg,
      borderColor: theme.accent,
      borderWidth: 1.5,
      shadowColor: '#000',
      shadowOpacity: 0.20,
      shadowRadius: 10,
      shadowOffset: { width: 0, height: 6 },
      elevation: 5,
    },
    cardPressed: {
      opacity: 0.84,
      transform: [{ scale: 0.985 }],
    },
    topRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    iconBox: {
      width: 42,
      height: 42,
      borderRadius: 14,
      backgroundColor: theme.iconBg,
      alignItems: 'center',
      justifyContent: 'center',
    },
    iconBoxActive: {
      backgroundColor: theme.accent,
    },
    activeBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 3,
      backgroundColor: theme.accent,
      paddingHorizontal: 7,
      paddingVertical: 5,
      borderRadius: 999,
    },
    activeBadgeText: {
      color: theme.primaryText,
      fontSize: 5.5,
      fontWeight: '900',
      letterSpacing: 0.7,
    },
    microcopy: {
      marginTop: 12,
      color: theme.textMuted,
      fontSize: 6,
      fontWeight: '900',
      letterSpacing: 1.1,
    },
    microcopyActive: {
      color: theme.accent,
    },
    name: {
      marginTop: 5,
      fontSize: 14,
      lineHeight: 18,
      fontWeight: '900',
      color: theme.text,
    },
    nameActive: {
      color: theme.accent,
    },
    description: {
      marginTop: 7,
      fontSize: 9.5,
      lineHeight: 15,
      color: theme.textMuted,
    },
    descriptionActive: {
      color: theme.text,
    },
    note: {
      marginTop: 11,
      padding: 11,
      borderRadius: 14,
      backgroundColor: theme.inputBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 7,
    },
    noteText: {
      flex: 1,
      color: theme.textMuted,
      fontSize: 8.5,
      lineHeight: 13,
    },
  });