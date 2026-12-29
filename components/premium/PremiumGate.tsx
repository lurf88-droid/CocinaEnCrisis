// components/premium/PremiumGate.tsx
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { usePremium } from '@/context/PremiumContext';
import { useTheme } from '@/context/ThemeContext';
import { FEATURE_COPY, type PremiumFeature } from '@/lib/premium/features';

export function PremiumGate({
  feature,
  children,
  variant = 'card',
}: {
  feature: PremiumFeature;
  children: React.ReactNode;
  variant?: 'card' | 'inline';
}) {
  const { isPremium, esBeta } = usePremium();
  const { colors: theme } = useTheme();

  if (isPremium || esBeta) return <>{children}</>;

  const copy = FEATURE_COPY[feature];

  if (variant === 'inline') {
    return (
      <TouchableOpacity
        onPress={() =>
          router.push({ pathname: '/premium', params: { feature } })
        }
        activeOpacity={0.85}
        style={[
          styles.inlineCard,
          { backgroundColor: theme.inputBg, borderColor: theme.cardBorder },
        ]}
      >
        <MaterialCommunityIcons
          name="lock"
          size={16}
          color={theme.accent}
        />
        <Text
          style={[styles.inlineText, { color: theme.text }]}
          numberOfLines={1}
        >
          {copy.titulo} ·{' '}
          <Text style={{ color: theme.accent }}>Premium</Text>
        </Text>
        <MaterialCommunityIcons
          name="chevron-right"
          size={16}
          color={theme.accent}
        />
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={() => router.push({ pathname: '/premium', params: { feature } })}
      activeOpacity={0.85}
      style={[styles.card, { backgroundColor: theme.card, borderColor: theme.accent }]}
    >
      <View style={[styles.iconWrap, { backgroundColor: theme.accent + '20' }]}>
        <MaterialCommunityIcons
          name="lock"
          size={20}
          color={theme.accent}
        />
      </View>
      <View style={{ flex: 1 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <MaterialCommunityIcons
            name="crown"
            size={11}
            color={theme.accent}
          />
          <Text style={[styles.eyebrow, { color: theme.accent }]}>
            PREMIUM
          </Text>
        </View>
        <Text style={[styles.title, { color: theme.text }]}>{copy.titulo}</Text>
        <Text
          style={[styles.copy, { color: theme.textMuted }]}
          numberOfLines={2}
        >
          {copy.beneficio}
        </Text>
      </View>
      <MaterialCommunityIcons
        name="chevron-right"
        size={18}
        color={theme.accent}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderRadius: 18,
    borderWidth: 1.5,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  eyebrow: { fontSize: 9, fontWeight: '900', letterSpacing: 1.5 },
  title: { fontSize: 15, fontWeight: '900', marginTop: 3 },
  copy: { fontSize: 12, fontWeight: '700', marginTop: 2, lineHeight: 16 },
  inlineCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
  },
  inlineText: { flex: 1, fontSize: 12, fontWeight: '800' },
});