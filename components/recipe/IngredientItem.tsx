import { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { Radius, Spacing } from '@/constants/theme';
import { getEmojiIngrediente } from '@/constants/emoji-ingredientes';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';

type Props = {
  nombre: string;
  cantidad: string;
};

export function IngredienteItem({ nombre, cantidad }: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const emoji = getEmojiIngrediente(nombre);

  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <View style={styles.imageCircle}>
          <AppText style={styles.image}>{emoji}</AppText>
        </View>
        <AppText style={styles.name}>{nombre}</AppText>
      </View>

      <AppText style={styles.amount}>{cantidad}</AppText>
    </View>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: theme.card,
      borderRadius: Radius.lg,
      padding: Spacing.md,
      marginBottom: Spacing.sm,
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    left: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    imageCircle: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: theme.iconBg,
      borderWidth: 1.5,
      borderColor: theme.cardBorder,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: Spacing.md,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.15,
      shadowRadius: 4,
      elevation: 2,
    },
    image: {
      fontSize: 26,
      lineHeight: 32,
      textAlign: 'center',
      includeFontPadding: false,
    },
    name: {
      color: theme.text,
      fontSize: 16,
      fontWeight: '900',
      textTransform: 'capitalize',
      flex: 1,
    },
    amount: {
      color: theme.accent,
      fontWeight: '900',
      marginLeft: Spacing.md,
      fontSize: 14,
    },
  });