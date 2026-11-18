import React from 'react';
import { View, StyleSheet } from 'react-native';
import { SkeletonLoader } from '@/components/ui/SkeletonLoader';
import { useTheme } from '@/context/ThemeContext';

export function RecipeCardSkeleton() {
  const { colors: theme } = useTheme();

  return (
    <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
      <SkeletonLoader height={220} borderRadius={0} />
      <View style={styles.info}>
        <SkeletonLoader height={22} width="70%" borderRadius={6} />
        <View style={styles.row}>
          <SkeletonLoader height={16} width={90} borderRadius={4} />
          <SkeletonLoader height={16} width={120} borderRadius={4} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: 16,
  },
  info: {
    padding: 16,
    gap: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});