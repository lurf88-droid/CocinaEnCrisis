import React, { useMemo } from 'react';
import {
  Pressable,
  StyleSheet,
  View,
} from 'react-native';

import { AppText } from '../AppText';
import { IngredientIcon } from '@/components/ingredients/IngredientIcon';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';

type PantryChipProps = {
  id: string;
  emoji?: string;
  nombre: string;
  cantidad?: string;
  agregar?: boolean;
  onPress?: () => void;
};

export function PantryChip({
  id,
  emoji,
  nombre,
  cantidad,
  onPress,
  agregar = false,
}: PantryChipProps) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.card,
        agregar && styles.addCard,
      ]}
    >
      <View style={styles.imageCircle}>
        {agregar ? (
          <AppText style={styles.icon}>
            {emoji ?? '+'}
          </AppText>
        ) : (
          <IngredientIcon
            id={id}
            size={42}
          />
        )}
      </View>

      <AppText style={styles.name}>
        {nombre}
      </AppText>

      {cantidad && (
        <AppText style={styles.amount}>
          {cantidad}
        </AppText>
      )}
    </Pressable>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    card: {
      width: 125,
      height: 135,
      borderRadius: 26,
      overflow: 'hidden',
      backgroundColor: theme.card,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 14,
      shadowColor: '#000',
      shadowOpacity: 0.35,
      shadowRadius: 12,
      shadowOffset: {
        width: 0,
        height: 8,
      },
      elevation: 10,
    },
    addCard: {
      borderStyle: 'dashed',
      borderColor: theme.accent,
    },
    name: {
      color: theme.text,
      fontWeight: '900',
      fontSize: 12,
      textAlign: 'center',
      paddingHorizontal: 6,
    },
    amount: {
      marginTop: 6,
      color: theme.success,
      fontSize: 11,
      fontWeight: '900',
    },
    imageCircle: {
      width: 62,
      height: 62,
      borderRadius: 31,
      backgroundColor: theme.iconBg,
      borderColor: theme.accent,
      borderWidth: 1,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 12,
    },
    icon: {
      fontSize: 30,
    },
  });