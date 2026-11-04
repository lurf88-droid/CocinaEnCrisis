import { ReactNode, Ref } from 'react';
import { ScrollView, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/context/ThemeContext'; // 👈 Asegúrate de tener esta línea

type ScreenProps = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  scrollRef?: Ref<any>; 
};

export function Screen({ children, style, scrollRef }: ScreenProps) {
  const { colors } = useTheme(); // 👈 Lee el tema

  return (
    // 👇 Aplica el color dinámico al SafeAreaView
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <ScrollView
        ref={scrollRef}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[styles.container, style]}
      >
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 }, // 👈 NO TIENE COLOR FIJO AQUÍ
  container: {
    flexGrow: 1,
    paddingHorizontal: Spacing.xl,
    paddingTop: 0,
    paddingBottom: 80,
  },
});