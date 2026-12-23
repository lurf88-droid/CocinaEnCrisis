import React, { Component, type ErrorInfo, type ReactNode } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as Sentry from '@sentry/react-native';

import { AppText } from '@/components/ui/AppText';
import { Screen } from '@/components/ui/Screen';
import { Spacing } from '@/constants/theme';

type Props = { children: ReactNode };
type State = { hasError: boolean; error?: Error };

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    Sentry.captureException(error, {
      contexts: { react: { componentStack: info.componentStack } },
    });
    if (__DEV__) console.error('💥 ErrorBoundary:', error, info);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: undefined });
  };

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <Screen style={styles.container}>
        <View style={styles.card}>
          <View style={styles.iconWrap}>
            <MaterialCommunityIcons name="alert-circle-outline" size={48} color="#EFA15F" />
          </View>

          <AppText style={styles.eyebrow}>ALGO SALIÓ MAL</AppText>
          <AppText style={styles.title}>La cocina se apagó</AppText>
          <AppText style={styles.text}>
            No te preocupes, tus datos están a salvo. Toca el botón para intentar de nuevo.
          </AppText>

          {__DEV__ && this.state.error && (
            <View style={styles.devBox}>
              <AppText style={styles.devText}>{this.state.error.message}</AppText>
            </View>
          )}

          <TouchableOpacity activeOpacity={0.86} style={styles.button} onPress={this.handleReset}>
            <MaterialCommunityIcons name="refresh" size={20} color="#24140A" />
            <AppText style={styles.buttonText}>Reintentar</AppText>
          </TouchableOpacity>
        </View>
      </Screen>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xl,
    backgroundColor: '#1D1410',
  },
  card: {
    width: '100%',
    backgroundColor: '#211510',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#5C3D2D',
    padding: 28,
    alignItems: 'center',
  },
  iconWrap: {
    width: 84,
    height: 84,
    borderRadius: 24,
    backgroundColor: '#352319',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  eyebrow: {
    color: '#C17D48',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1.6,
    marginBottom: 6,
  },
  title: {
    color: '#FFF3DD',
    fontSize: 24,
    fontWeight: '900',
    textAlign: 'center',
  },
  text: {
    color: '#A98D76',
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 10,
  },
  devBox: {
    backgroundColor: '#2A1B15',
    borderRadius: 10,
    padding: 12,
    marginTop: 16,
    width: '100%',
  },
  devText: {
    color: '#EFA15F',
    fontSize: 11,
    fontFamily: 'monospace',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#F2B35B',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 28,
    marginTop: 22,
    minWidth: 200,
  },
  buttonText: {
    color: '#24140A',
    fontSize: 14,
    fontWeight: '900',
  },
});