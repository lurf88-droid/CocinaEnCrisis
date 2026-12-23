import { useEffect, useState } from 'react';
import { Redirect } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ActivityIndicator, View } from 'react-native';

import { useTheme } from '@/context/ThemeContext';

export default function Index() {
  const { colors: theme } = useTheme();
  const [destino, setDestino] = useState<'/intro' | '/(tabs)' | null>(null);

  useEffect(() => {
    let activo = true;

    const revisarIntro = async () => {
      try {
        const introVista = await AsyncStorage.getItem('@cocina_intro_vista');
        if (activo) setDestino(introVista === 'true' ? '/(tabs)' : '/intro');
      } catch {
        if (activo) setDestino('/intro');
      }
    };

    revisarIntro();
    return () => { activo = false; };
  }, []);

  if (!destino) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: theme.background,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <ActivityIndicator color={theme.accent} accessibilityLabel="Abriendo tu cocina" />
      </View>
    );
  }

  return <Redirect href={destino} />;
}