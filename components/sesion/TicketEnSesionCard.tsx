// components/sesion/TicketEnSesionCard.tsx

import { useMemo } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import type { TicketEnSesion } from '@/types/sesion';

interface Props {
  ticket: TicketEnSesion;
  onEditar?: () => void;
  onEliminar?: () => void;
}

// Tipo "laxo" para leer el precio total sin depender de la forma exacta
// de los items. Si el item trae `precioTotal`, se usa; si no, se intenta
// con `precioUnitario * cantidad`.
type ItemLoose = {
  precioTotal?: number;
  precioUnitario?: number;
  cantidad?: number;
};

function precioTotalDeItem(it: unknown): number {
  const x = it as ItemLoose;
  if (typeof x.precioTotal === 'number') return x.precioTotal;
  if (typeof x.precioUnitario === 'number' && typeof x.cantidad === 'number') {
    return x.precioUnitario * x.cantidad;
  }
  return 0;
}

export function TicketEnSesionCard({ ticket, onEditar, onEliminar }: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const items = ticket.items ?? [];
  const numItems = items.length;
  const total = items.reduce<number>((acc, it) => acc + precioTotalDeItem(it), 0);

  const fuenteIcono: Record<string, string> = {
    manual: 'pencil',
    barcode: 'barcode-scan',
    pack: 'package-variant',
  };
  const icono = fuenteIcono[ticket.fuente ?? 'manual'] ?? 'receipt';

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onEditar}
      activeOpacity={0.86}
      disabled={!onEditar}
    >
      <View style={styles.iconWrap}>
        <MaterialCommunityIcons name={icono as any} size={22} color={theme.accent} />
      </View>

      <View style={{ flex: 1 }}>
        <Text style={styles.tienda} numberOfLines={1}>
          {ticket.tienda ?? 'Ticket'}
        </Text>
        <Text style={styles.meta}>
          {numItems} {numItems === 1 ? 'ingrediente' : 'ingredientes'} ·{' '}
          {ticket.fuente === 'manual'
            ? 'Manual'
            : ticket.fuente === 'barcode'
              ? 'Escaneado'
              : ticket.fuente === 'pack'
                ? 'Pack'
                : 'Ticket'}
        </Text>
      </View>

      <View style={styles.right}>
        <Text style={styles.total}>${total.toFixed(0)}</Text>
        {onEliminar && (
          <TouchableOpacity onPress={onEliminar} hitSlop={10}>
            <MaterialCommunityIcons
              name="trash-can-outline"
              size={18}
              color={theme.textMuted}
            />
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      backgroundColor: theme.card,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 14,
      marginBottom: 10,
    },
    iconWrap: {
      width: 44,
      height: 44,
      borderRadius: 12,
      backgroundColor: theme.iconBg,
      alignItems: 'center',
      justifyContent: 'center',
    },
    tienda: { color: theme.text, fontSize: 14, fontWeight: '900' },
    meta: {
      color: theme.textMuted,
      fontSize: 11,
      fontWeight: '700',
      marginTop: 3,
    },
    right: { alignItems: 'flex-end', gap: 6 },
    total: { color: theme.accent, fontSize: 16, fontWeight: '900' },
  });