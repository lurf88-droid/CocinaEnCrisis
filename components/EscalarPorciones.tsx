import { useMemo, useState } from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { AppText } from '@/components/ui/AppText';
import { useTheme } from '@/context/ThemeContext';
import { porcionesParaSelector } from '@/utils/escalarReceta';

type Props = {
  /** Porciones con las que la receta fue escrita (receta.porciones) */
  porcionesBase: number;
  /** Porciones actualmente seleccionadas */
  porcionesActuales: number;
  /** Callback cuando el usuario cambia */
  onChange: (porciones: number) => void;
};

export function EscalarPorciones({
  porcionesBase,
  porcionesActuales,
  onChange,
}: Props) {
  const { colors: theme } = useTheme();
  const [modalVisible, setModalVisible] = useState(false);
  const [custom, setCustom] = useState('');

  const opciones = useMemo(
    () => porcionesParaSelector(porcionesBase),
    [porcionesBase],
  );

  const aplicarCustom = () => {
    const num = parseInt(custom, 10);
    if (Number.isFinite(num) && num > 0 && num <= 500) {
      onChange(num);
      setCustom('');
      setModalVisible(false);
    }
  };

  return (
    <>
      <View style={styles.container}>
        <AppText style={[styles.label, { color: theme.textMuted }]}>
          PORCIONES
        </AppText>
        <View style={styles.pills}>
          {opciones.map((p) => {
            const activo = porcionesActuales === p;
            const esBase = p === porcionesBase;
            return (
              <TouchableOpacity
                key={p}
                activeOpacity={0.8}
                onPress={() => onChange(p)}
                style={[
                  styles.pill,
                  {
                    backgroundColor: activo ? theme.accent : theme.inputBg,
                    borderColor: activo ? theme.accent : theme.cardBorder,
                  },
                ]}
              >
                <AppText
                  style={[
                    styles.pillText,
                    { color: activo ? theme.primaryText : theme.text },
                  ]}
                >
                  {p}
                </AppText>
                {esBase && (
                  <AppText
                    style={[
                      styles.pillBase,
                      { color: activo ? theme.primaryText : theme.textMuted },
                    ]}
                  >
                    base
                  </AppText>
                )}
              </TouchableOpacity>
            );
          })}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setModalVisible(true)}
            style={[
              styles.pill,
              {
                backgroundColor: theme.inputBg,
                borderColor: theme.cardBorder,
              },
            ]}
          >
            <MaterialCommunityIcons
              name="pencil"
              size={13}
              color={theme.accent}
            />
          </TouchableOpacity>
        </View>
      </View>

      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <Pressable
          style={styles.backdrop}
          onPress={() => setModalVisible(false)}
        >
          <Pressable
            style={[styles.modal, { backgroundColor: theme.card }]}
            onPress={() => {}}
          >
            <AppText style={[styles.modalTitle, { color: theme.text }]}>
              Otra cantidad
            </AppText>
            <AppText style={[styles.modalSub, { color: theme.textMuted }]}>
              ¿Para cuántas porciones quieres cocinar?
            </AppText>
            <View style={styles.inputRow}>
              <TextInput
                style={[
                  styles.input,
                  {
                    color: theme.text,
                    borderColor: theme.cardBorder,
                    backgroundColor: theme.inputBg,
                  },
                ]}
                placeholder="Ej. 30"
                placeholderTextColor={theme.textMuted}
                keyboardType="number-pad"
                value={custom}
                onChangeText={setCustom}
                maxLength={3}
              />
              <TouchableOpacity
                style={[styles.okBtn, { backgroundColor: theme.accent }]}
                onPress={aplicarCustom}
              >
                <AppText
                  style={[styles.okBtnText, { color: theme.primaryText }]}
                >
                  Aplicar
                </AppText>
              </TouchableOpacity>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 10 },
  label: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.4,
    marginBottom: 8,
  },
  pills: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  pill: {
    minWidth: 50,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 4,
  },
  pillText: { fontSize: 14, fontWeight: '900' },
  pillBase: { fontSize: 9, fontWeight: '800', letterSpacing: 0.6 },

  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  modal: { padding: 22, borderRadius: 22, width: '100%', maxWidth: 360 },
  modalTitle: { fontSize: 20, fontWeight: '900' },
  modalSub: { fontSize: 13, marginTop: 4, marginBottom: 16 },
  inputRow: { flexDirection: 'row', gap: 10 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 18,
    fontWeight: '800',
  },
  okBtn: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  okBtnText: { fontSize: 13, fontWeight: '900' },
});