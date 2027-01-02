// app/(tabs)/_layout.tsx
import React from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { House, ShoppingBasket, BookOpen, CalendarDays, User } from 'lucide-react-native';

import { HapticTab } from '@/components/haptic-tab';
import { ChefButton } from '@/components/navigation/ChefButton';
import { useTheme } from '@/context/ThemeContext';

const MAX_TAB_BAR_WIDTH = 520; // ancho máximo en tablets/landscape

export default function TabLayout() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  const maxWidth = Math.min(width - 16, MAX_TAB_BAR_WIDTH);
  const sideMargin = Math.max(8, (width - maxWidth) / 2);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarHideOnKeyboard: true,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.textMuted,
       tabBarStyle: {
  position: 'absolute',
  left: sideMargin,
  right: sideMargin,
  bottom: 0,
  // 👇 más delgada: 72 → 64
  height: 64 + insets.bottom,
  paddingTop: 4,
  // 👇 baja los íconos ~6px
  paddingBottom: insets.bottom + 2,
  paddingHorizontal: 4,
  backgroundColor: colors.card,
  borderTopWidth: 0,
  borderWidth: 1,
  borderColor: colors.cardBorder,
  borderTopLeftRadius: 22,
  borderTopRightRadius: 22,
  borderBottomLeftRadius: 0,
  borderBottomRightRadius: 0,
  overflow: 'visible',
  shadowColor: '#000',
  shadowOpacity: 0.4,
  shadowRadius: 18,
  shadowOffset: { width: 0, height: -6 },
  elevation: 22,
},
        tabBarLabelStyle: {
          fontSize: 8,
          fontWeight: '900',
          letterSpacing: 0.3,
          marginTop: 2,
        },
        tabBarItemStyle: {
          borderRadius: 18,
          marginHorizontal: 1,
          backgroundColor: 'transparent',
        },
        tabBarIconStyle: {
          marginBottom: 1,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Inicio',
          tabBarLabel: 'Inicio',
          tabBarIcon: ({ color, focused }) => (
            <House size={24} color={color} strokeWidth={focused ? 2.5 : 2} />
          ),
        }}
      />

      <Tabs.Screen
        name="despensa"
        options={{
          title: 'Despensa',
          tabBarLabel: 'Despensa',
          tabBarIcon: ({ color, focused }) => (
            <ShoppingBasket size={24} color={color} strokeWidth={focused ? 2.5 : 2} />
          ),
        }}
      />

      <Tabs.Screen
        name="chef"
        options={{
          title: 'Chef Luna',
           tabBarLabel: 'CHEF LUNA', 
          tabBarShowLabel: false,
          tabBarIcon: () => null,
          tabBarAccessibilityLabel: 'Chef Luna',
          tabBarButton: ({ onPress }) => (
            <View style={styles.chefSlot}>
              <View style={styles.chefFabWrap}>
                <ChefButton
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    onPress?.(undefined as any);
                  }}
                  accessibilityLabel="Abrir Chef Luna"
                  accessibilityRole="tab"
                />
              </View>
            </View>
          ),
        }}
      />

      <Tabs.Screen
        name="explore"
        options={{
          title: 'Recetas',
          tabBarLabel: 'Recetas',
          tabBarIcon: ({ color, focused }) => (
            <BookOpen size={24} color={color} strokeWidth={focused ? 2.5 : 2} />
          ),
        }}
      />

      <Tabs.Screen
        name="menu-semanal"
        options={{
          title: 'Menú',
          tabBarLabel: 'Menú',
          tabBarIcon: ({ color, focused }) => (
            <CalendarDays size={24} color={color} strokeWidth={focused ? 2.5 : 2} />
          ),
        }}
      />

      <Tabs.Screen
        name="perfil"
        options={{
          title: 'Perfil',
          tabBarLabel: 'Perfil',
          tabBarIcon: ({ color, focused }) => (
            <User size={24} color={color} strokeWidth={focused ? 2.5 : 2} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  chefSlot: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  
  chefFabWrap: { position: 'absolute', top: 6, zIndex: 100 },
});