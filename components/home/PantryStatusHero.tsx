import { View, StyleSheet } from 'react-native';
import { ShoppingBasket, Flame } from 'lucide-react-native';
import { AppText } from '@/components/ui/AppText';
import { useTheme } from '@/context/ThemeContext';

type Props = {
  porcentaje: number;
  estado: string;
};

export function PantryStatusHero({ porcentaje, estado }: Props) {
  const { colors: theme } = useTheme();

  return (
    <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 }}>
        <ShoppingBasket size={18} color={theme.accent} strokeWidth={2.5} />
        <AppText style={[styles.title, { color: theme.accent }]}>TU COCINA</AppText>
      </View>

      <AppText style={[styles.number, { color: theme.text }]}>{porcentaje}%</AppText>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        <AppText style={[styles.subtitle, { color: theme.textMuted }]}>Tienes una gran base para crear</AppText>
        <Flame size={14} color={theme.accent} strokeWidth={2.5} />
      </View>

      <View style={[styles.progressBackground, { backgroundColor: theme.divider }]}>
        <View style={[styles.progressFill, { width: `${porcentaje}%`, backgroundColor: theme.accent }]} />
      </View>

      <AppText style={[styles.status, { color: theme.accent }]}>{estado}</AppText>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 8 }}>
        <AppText style={[styles.message, { color: theme.textMuted }]}>Hay algo increíble por cocinar</AppText>
        <Flame size={14} color={theme.accent} strokeWidth={2.5} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 20, borderRadius: 24, borderWidth: 1, marginTop: 16 },
  title: { fontWeight: '900', fontSize: 14 },
  subtitle: { fontSize: 13, fontWeight: '800', marginTop: 2 },
  number: { fontSize: 38, fontWeight: '900', marginTop: 16, lineHeight: 42 },
  status: { fontSize: 20, fontWeight: '900' },
  message: { fontSize: 14 },
  progressBackground: { height: 12, borderRadius: 20, overflow: 'hidden', marginTop: 12 },
  progressFill: { height: '100%', borderRadius: 20 },
});