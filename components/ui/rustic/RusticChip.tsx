import { useMemo } from 'react';
import { TouchableOpacity, Text, StyleSheet, Image } from 'react-native';
import * as Haptics from 'expo-haptics';
import Animated, { ZoomIn } from 'react-native-reanimated';

import { INGREDIENT_IMAGES } from '@/constants/ingredientImages';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';

type Props = {
  label: string;
  selected?: boolean;
  onPress: () => void;
};

export function RusticChip({ label, selected, onPress }: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <Animated.View entering={ZoomIn.duration(180)}>
      <TouchableOpacity
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          onPress();
        }}
        style={[styles.chip, selected && styles.chipActive]}
      >
        <Image
          source={INGREDIENT_IMAGES[label]}
          style={{ width: 40, height: 40, marginBottom: 6 }}
          resizeMode="contain"
        />

        <Text style={[styles.text, selected && styles.textActive]}>{label}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    chip: {
      backgroundColor: theme.card,
      paddingHorizontal: 14,
      paddingVertical: 10,
      borderRadius: 999,
      marginRight: 8,
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    chipActive: {
      borderColor: theme.accent,
      shadowColor: theme.accent,
      shadowOpacity: 0.4,
      shadowRadius: 8,
      elevation: 6,
    },
    text: {
      color: theme.text,
      fontSize: 13,
      fontWeight: '700',
      textTransform: 'capitalize',
    },
    textActive: {
      color: theme.accent,
      fontWeight: '900',
    },
  });