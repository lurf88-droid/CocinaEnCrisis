import React from 'react';
import { Modal, View, TouchableOpacity } from 'react-native';
import { useLogros } from '@/context/LogrosContext';
import { useTheme } from '@/context/ThemeContext';
import { AppText } from '@/components/ui/AppText';

export function LogroUnlockModal() {
  const { recompensaPendiente, limpiarRecompensa } = useLogros();
  const { colors } = useTheme();

  if (!recompensaPendiente) return null;

  const { logro, temaDesbloqueado } = recompensaPendiente;

  return (
    <Modal transparent visible animationType="fade">
      <View
        style={{
          flex: 1,
          backgroundColor: 'rgba(0,0,0,0.7)',
          justifyContent: 'center',
          alignItems: 'center',
          padding: 24,
        }}
      >
        <View
          style={{
            backgroundColor: colors.card,
            borderRadius: 24,
            padding: 24,
            alignItems: 'center',
            borderWidth: 1,
            borderColor: colors.accent,
          }}
        >
          <AppText style={{ fontSize: 48 }}>{logro.emoji}</AppText>

          <AppText style={{ color: colors.accent, fontWeight: '900', marginTop: 8 }}>
            ¡LOGRO DESBLOQUEADO!
          </AppText>

          <AppText style={{ color: colors.text, fontSize: 20, fontWeight: '900', marginTop: 4 }}>
            {logro.titulo}
          </AppText>

          <AppText style={{ color: colors.textMuted, textAlign: 'center', marginTop: 6 }}>
            {logro.descripcion}
          </AppText>

          {temaDesbloqueado && (
            <AppText style={{ color: colors.accent, fontWeight: '800', marginTop: 12 }}>
              🎨 Tema desbloqueado: {temaDesbloqueado.toUpperCase()}
            </AppText>
          )}

          <TouchableOpacity
            onPress={limpiarRecompensa}
            style={{
              marginTop: 18,
              backgroundColor: colors.primary,
              paddingHorizontal: 24,
              paddingVertical: 12,
              borderRadius: 14,
            }}
          >
            <AppText style={{ color: colors.primaryText, fontWeight: '900' }}>
              ¡Va!
            </AppText>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}