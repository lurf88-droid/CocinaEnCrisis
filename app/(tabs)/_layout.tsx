import React from 'react';
import { Tabs, router } from 'expo-router';
import { House, ShoppingBasket, BookOpen, CalendarDays, User } from 'lucide-react-native';
import { HapticTab } from '@/components/haptic-tab';
import { ChefButton } from '@/components/navigation/ChefButton';
import { useTheme } from '@/context/ThemeContext';
import { View } from 'react-native';
export default function TabLayout() {
  const { colors } = useTheme();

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
          left: 8,
          right: 8,
          bottom: 10,
          height: 76,
          paddingTop: 8,
          paddingBottom: 10,
          paddingHorizontal: 4,
          backgroundColor: colors.card,
          borderTopWidth: 0,
          borderWidth: 1,
          borderColor: colors.cardBorder,
          borderRadius: 24,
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
          tabBarLabel: () => null,
          tabBarIcon: () => null,
          tabBarButton: () => (
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
             <View style={{ position: 'absolute', top: 0, zIndex: 100 }}>
                <ChefButton onPress={() => router.navigate('/chef')} />
              </View>
            </View>
          ),
          tabBarItemStyle: {
            backgroundColor: 'transparent',
          },
          
          tabBarActiveBackgroundColor: 'transparent',
          tabBarInactiveBackgroundColor: 'transparent',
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

      <Tabs.Screen name="carrito" options={{ href: null }} />
     
    </Tabs>
  );
}