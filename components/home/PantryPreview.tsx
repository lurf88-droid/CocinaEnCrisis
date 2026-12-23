import React, { useMemo } from 'react';
import {
  StyleSheet,
  View,
  Pressable,
  ScrollView,
} from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { PantryChip } from '@/components/ui/pantry/PantryChip';
import { obtenerIngrediente } from '@/data/catalogo-ingredientes';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';

type Props = {
  ingredientes: string[];
  onAgregar: () => void;
};

export function PantryPreview({ ingredientes, onAgregar }: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View>
          <AppText style={styles.kicker}>🧺 TU DESPENSA</AppText>
          <AppText style={styles.title}>Lo que tienes</AppText>
        </View>

        <AppText style={styles.count}>{ingredientes.length}</AppText>
      </View>

      {ingredientes.length === 0 ? (
        <View style={styles.empty}>
          <AppText style={styles.emptyEmoji}>🧺</AppText>
          <AppText style={styles.emptyTitle}>Tu despensa está vacía</AppText>
          <AppText style={styles.emptyText}>
            Agrega ingredientes para que Chef Luna pueda ayudarte.
          </AppText>
        </View>
      ) : (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.ingredientsScroll}
        >
          {ingredientes.slice(0, 10).map((item) => {
            const info = obtenerIngrediente(item);
            const idCanonico = info?.id ?? item;

            return (
              <PantryChip
                key={item}
                id={idCanonico}
                nombre={info?.nombre ?? item}
                cantidad="🟢 En casa"
              />
            );
          })}
        </ScrollView>
      )}

      <Pressable onPress={onAgregar} style={styles.button}>
        <AppText style={styles.buttonText}>🧺 Abrir mi despensa</AppText>
      </Pressable>
    </View>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    card: {
      backgroundColor: theme.card,
      borderRadius: 28,
      padding: 20,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      marginBottom: 20,
    },

    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
    },

    kicker: {
      color: theme.accent,
      fontSize: 12,
      fontWeight: '900',
      letterSpacing: 1,
    },

    title: {
      color: theme.text,
      fontSize: 26,
      fontWeight: '900',
      marginTop: 8,
    },

    count: {
      color: theme.accent,
      fontSize: 32,
      fontWeight: '900',
      lineHeight: 38,
      marginTop: 10,
      marginRight: 8,
    },

    ingredientsScroll: {
      marginTop: 20,
      paddingRight: 10,
      gap: 12,
    },

    button: {
      marginTop: 20,
      backgroundColor: theme.iconBg,
      borderRadius: 18,
      paddingVertical: 12,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: theme.accent,
    },

    buttonText: {
      color: theme.accent,
      fontSize: 16,
      fontWeight: '900',
    },

    empty: {
      marginTop: 25,
      alignItems: 'center',
      paddingVertical: 20,
    },

    emptyEmoji: {
      fontSize: 40,
    },

    emptyTitle: {
      marginTop: 10,
      color: theme.text,
      fontSize: 20,
      fontWeight: '900',
    },

    emptyText: {
      marginTop: 8,
      color: theme.textMuted,
      fontSize: 14,
      textAlign: 'center',
      lineHeight: 20,
    },
  });