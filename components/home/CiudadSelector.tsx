import { useMemo } from 'react';
import {
  Pressable,
  StyleSheet,
  View,
} from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';

type Props = {
  ciudad: string;
  onPress: () => void;
};

export function CiudadSelector({ ciudad, onPress }: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <Pressable onPress={onPress} style={styles.card}>
      <View style={styles.row}>
        <AppText style={styles.icon}>📍</AppText>
        <AppText style={styles.text}>{ciudad}</AppText>
        <AppText style={styles.arrow}>›</AppText>
      </View>
    </Pressable>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    card: {
      backgroundColor: theme.card,
      borderRadius: 20,
      padding: 18,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      marginBottom: 20,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    icon: {
      fontSize: 22,
      marginRight: 12,
    },
    text: {
      flex: 1,
      color: theme.text,
      fontSize: 17,
      fontWeight: '800',
    },
    arrow: {
      color: theme.accent,
      fontSize: 32,
      fontWeight: '900',
    },
  });