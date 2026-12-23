import { useMemo } from 'react';
import {
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { AppText } from '@/components/ui/AppText';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';

type Props = {
  nombre?: string;
};

export function HomeHero({ nombre = 'Fernando' }: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const hora = new Date().getHours();
  let saludo = 'Buenas noches';
  if (hora >= 6 && hora < 12) saludo = 'Buenos días';
  else if (hora >= 12 && hora < 19) saludo = 'Buenas tardes';

  return (
    <View style={styles.hero}>
      <ImageBackground
        source={require('@/assets/home/hero.webp')}
        style={styles.image}
        resizeMode="cover"
      >
        <LinearGradient
          colors={[
            'rgba(27, 19, 15, 0.20)',
            'rgba(27, 19, 15, 0.55)',
            'rgba(27, 19, 15, 0.92)',
          ]}
          locations={[0, 0.5, 1]}
          style={styles.gradient}
        />

        <View style={styles.bell}>
          <Image
            source={require('@/assets/images/chef-avatar.webp')}
            style={styles.chef}
            resizeMode="contain"
          />
        </View>

        <View style={styles.content}>
          <AppText style={styles.subtitle}>TU COCINA HOY</AppText>

          <Text
            style={styles.name}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.75}
            allowFontScaling={false}
          >
            {nombre}
          </Text>

          <Text
            style={styles.question}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.65}
            allowFontScaling={false}
          >
            Convierte lo que tienes{'\n'}en algo increíble 🔥
          </Text>
        </View>
      </ImageBackground>
    </View>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    hero: {
      height: 420,
      borderRadius: 28,
      overflow: 'hidden',
      marginBottom: 24,
      backgroundColor: theme.card,
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    image: { flex: 1 },
    gradient: { ...StyleSheet.absoluteFill },
    content: {
      flex: 1,
      justifyContent: 'flex-end',
      paddingHorizontal: 24,
      paddingBottom: 80,
    },
    subtitle: {
      color: theme.accent,
      fontSize: 12,
      fontWeight: '900',
      letterSpacing: 1.5,
      textShadowColor: 'rgba(0,0,0,0.45)',
      textShadowOffset: { width: 0, height: 2 },
      textShadowRadius: 4,
    },
    name: {
      color: theme.accent,
      fontSize: 40,
      fontWeight: '900',
      letterSpacing: 1,
      textShadowColor: 'rgba(0,0,0,0.45)',
      textShadowOffset: { width: 0, height: 3 },
      textShadowRadius: 5,
    },
    question: {
      marginTop: 18,
      color: '#FFFFFF',
      fontSize: 32,
      fontWeight: '900',
      lineHeight: 38,
      textShadowColor: 'rgba(0,0,0,0.45)',
      textShadowOffset: { width: 0, height: 2 },
      textShadowRadius: 5,
    },
    chef: { width: 55, height: 55 },
    bell: {
      position: 'absolute',
      top: 35,
      right: 18,
      width: 65,
      height: 65,
      borderRadius: 32.5,
      backgroundColor: 'rgba(0,0,0,0.55)',
      borderWidth: 1,
      borderColor: theme.accent + '55',
      alignItems: 'center',
      justifyContent: 'center',
    },
  });