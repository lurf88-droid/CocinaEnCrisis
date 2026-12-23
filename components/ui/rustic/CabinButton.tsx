import { useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { AppText } from '../AppText';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';

type Props = {
  title: string;
  onPress: () => void;
};

export function CabinButton({ title, onPress }: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.wrapper, pressed && styles.pressed]}
    >
      <LinearGradient
        colors={[theme.accent, theme.cardBorder, theme.card]}
        locations={[0, 0.48, 1]}
        style={styles.button}
      >
        <View style={styles.innerBorder}>
          <View style={styles.woodLineTop} />
          <View style={styles.woodLineBottom} />

          <AppText style={styles.decor}>❧</AppText>
          <AppText style={styles.title}>{title}</AppText>
          <AppText style={styles.decor}>❧</AppText>
        </View>
      </LinearGradient>
    </Pressable>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    wrapper: {
      width: '100%',
      height: 64,
      borderRadius: 32,
      shadowColor: '#000',
      shadowOpacity: 0.55,
      shadowRadius: 18,
      shadowOffset: { width: 0, height: 10 },
      elevation: 12,
    },
    button: {
      flex: 1,
      borderRadius: 32,
      padding: 4,
      borderWidth: 1,
      borderColor: theme.accent,
      overflow: 'hidden',
    },
    innerBorder: {
      flex: 1,
      borderRadius: 28,
      borderWidth: 1,
      borderColor: theme.accent + '88',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
      gap: 16,
      overflow: 'hidden',
    },
    woodLineTop: {
      position: 'absolute',
      top: 10,
      left: 22,
      right: 22,
      height: 1,
      backgroundColor: theme.accent + '55',
    },
    woodLineBottom: {
      position: 'absolute',
      bottom: 10,
      left: 22,
      right: 22,
      height: 1,
      backgroundColor: theme.card + '99',
    },
    title: {
      color: '#FFFFFF',
      fontSize: 22,
      fontWeight: '900',
      letterSpacing: 0.4,
      textShadowColor: 'rgba(0,0,0,0.45)',
      textShadowOffset: { width: 0, height: 2 },
      textShadowRadius: 4,
    },
    decor: {
      color: theme.accent,
      fontSize: 22,
      opacity: 0.9,
    },
    pressed: {
      transform: [{ scale: 0.985 }],
      opacity: 0.96,
    },
  });