import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from './AppText';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';

type Props = {
  icon: string;
  value: string;
};

export function InfoChip({ icon, value }: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.container}>
      <AppText style={styles.text}>
        {icon} {value}
      </AppText>
    </View>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    container: {
      backgroundColor: theme.accent + '22',
      borderWidth: 1,
      borderColor: theme.accent + '66',
      borderRadius: 999,
      paddingHorizontal: 14,
      paddingVertical: 8,
    },
    text: {
      color: theme.text,
      fontSize: 13,
      fontWeight: '800',
    },
  });