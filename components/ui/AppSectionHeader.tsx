import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { AppText } from './AppText';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/context/ThemeContext';

type Props = {
  title: string;
  subtitle?: string;
  iconName?: React.ComponentProps<typeof MaterialCommunityIcons>['name'];
};

export function AppSectionHeader({ title, subtitle, iconName }: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.container}>
      <View style={styles.headerLine} />

      <View style={styles.titleRow}>
        {iconName && (
          <View style={styles.iconContainer}>
            <MaterialCommunityIcons name={iconName} size={28} color={theme.accent} />
          </View>
        )}

        <AppText style={styles.title}>{title}</AppText>
      </View>

      {subtitle ? <AppText style={styles.subtitle}>{subtitle}</AppText> : null}
    </View>
  );
}

const createStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      marginBottom: Spacing.lg,
    },
    headerLine: {
      width: 70,
      height: 4,
      borderRadius: 99,
      backgroundColor: theme.accent,
      marginBottom: Spacing.sm,
    },
    titleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    iconContainer: {
      width: 44,
      height: 44,
      borderRadius: 14,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: theme.inputBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    title: {
      flex: 1,
      color: theme.text,
      fontSize: 26,
      fontWeight: '900',
      letterSpacing: 0.3,
    },
    subtitle: {
      marginTop: Spacing.xs,
      color: theme.textMuted,
      fontSize: 15,
      lineHeight: 22,
    },
  });