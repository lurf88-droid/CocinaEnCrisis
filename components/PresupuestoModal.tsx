import React, { useEffect, useState, useMemo } from 'react';
import {
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Platform,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { Minus, Plus } from 'lucide-react-native';
import { AppText } from '@/components/ui/AppText';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import { formatearPrecio } from '@/data/recetas';

type Props = {
  visible: boolean;
  presupuesto: number;
  onClose: () => void;
  onSave: (nuevo: number) => void;
  titulo?: string;
  subtitulo?: string;
  costoReferencia?: number;
};

export function PresupuestoModal({
  visible,
  presupuesto,
  onClose,
  onSave,
  titulo = 'Ajustar presupuesto',
  subtitulo,
  costoReferencia,
}: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const [input, setInput] = useState(String(Math.round(presupuesto)));

  useEffect(() => {
    if (visible) {
      setInput(String(Math.round(presupuesto)));
    }
  }, [visible, presupuesto]);

  const ajustar = (delta: number) => {
    const actual = parseInt(input, 10);
    const base = Number.isFinite(actual) ? actual : presupuesto;
    const nuevo = Math.max(0, base + delta);
    setInput(String(nuevo));
  };

  const guardar = () => {
    const nuevo = parseInt(input, 10);
    if (!Number.isFinite(nuevo) || nuevo < 1) {
      Alert.alert('Monto inválido', 'Ingresa un presupuesto mayor a $0.');
      return;
    }
    onSave(nuevo);
    Keyboard.dismiss();
    onClose();
  };

  const n = parseInt(input, 10);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <TouchableWithoutFeedback onPress={onClose}>
          <View style={styles.backdrop} />
        </TouchableWithoutFeedback>

        <View style={[styles.modal, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <AppText style={[styles.title, { color: theme.text }]}>{titulo}</AppText>
          {subtitulo ? (
            <AppText style={[styles.subtitle, { color: theme.textMuted }]}>{subtitulo}</AppText>
          ) : null}

          <View style={[styles.inputRow, { backgroundColor: theme.inputBg, borderColor: theme.cardBorder }]}>
            <TouchableOpacity
              onPress={() => ajustar(-50)}
              style={[styles.stepBtn, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}
              activeOpacity={0.8}
            >
              <Minus size={18} color={theme.accent} strokeWidth={2.5} />
            </TouchableOpacity>

            <View style={styles.inputCenter}>
              <AppText style={[styles.currency, { color: theme.textMuted }]}>$</AppText>
              <TextInput
                style={[styles.input, { color: theme.text }]}
                keyboardType="number-pad"
                value={input}
                onChangeText={(t) => setInput(t.replace(/[^0-9]/g, ''))}
                maxLength={6}
                selectTextOnFocus
              />
              <AppText style={[styles.currency, { color: theme.textMuted }]}>MXN</AppText>
            </View>

            <TouchableOpacity
              onPress={() => ajustar(50)}
              style={[styles.stepBtn, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}
              activeOpacity={0.8}
            >
              <Plus size={18} color={theme.accent} strokeWidth={2.5} />
            </TouchableOpacity>
          </View>

          {Number.isFinite(n) && typeof costoReferencia === 'number' && (
            (() => {
              const diff = n - costoReferencia;
              return (
                <AppText style={[styles.preview, { color: diff < 0 ? theme.danger : theme.success }]}>
                  {diff < 0
                    ? `Faltarían ${formatearPrecio(-diff)}`
                    : `Quedarían ${formatearPrecio(diff)}`}
                </AppText>
              );
            })()
          )}

          <View style={styles.actions}>
            <TouchableOpacity
              style={[styles.actionBtn, { backgroundColor: theme.inputBg, borderColor: theme.cardBorder }]}
              onPress={onClose}
            >
              <AppText style={[styles.cancelText, { color: theme.text }]}>Cancelar</AppText>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionBtn, { backgroundColor: theme.accent, borderColor: theme.accent }]}
              onPress={guardar}
            >
              <AppText style={[styles.saveText, { color: theme.primaryText }]}>Guardar</AppText>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    overlay: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    backdrop: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(0,0,0,0.75)' },
    modal: { width: '88%', borderRadius: 24, padding: 24, borderWidth: 1 },
    title: { fontSize: 22, fontWeight: '900', marginBottom: 6 },
    subtitle: { fontSize: 12, fontWeight: '700', marginBottom: 18 },
    inputRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      borderRadius: 16,
      borderWidth: 1,
      paddingHorizontal: 10,
      paddingVertical: 10,
      gap: 8,
    },
    stepBtn: {
      width: 38,
      height: 38,
      borderRadius: 12,
      borderWidth: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    inputCenter: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
    currency: { fontSize: 16, fontWeight: '900' },
    input: { fontSize: 28, fontWeight: '900', textAlign: 'center', minWidth: 80, padding: 0 },
    preview: { fontSize: 12, fontWeight: '800', textAlign: 'center', marginTop: 12 },
    actions: { flexDirection: 'row', gap: 10, marginTop: 20 },
    actionBtn: {
      flex: 1,
      paddingVertical: 14,
      borderRadius: 14,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
    },
    cancelText: { fontSize: 15, fontWeight: '900' },
    saveText: { fontSize: 15, fontWeight: '900' },
  });