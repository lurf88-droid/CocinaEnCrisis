// app/lista-compras.tsx
import { useMemo, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  Alert,
  Platform,
} from 'react-native';
import { router } from 'expo-router';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import {
  ArrowLeft,
  ShoppingBasket,
  Printer,
  Share2,
  Lock,
} from 'lucide-react-native';
import { PREMIUM_COPY } from '@/constants/premium';
import { AppText } from '@/components/ui/AppText';
import { Screen } from '@/components/ui/Screen';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import { usePremium } from '@/context/PremiumContext';
import { useWeeklyMenu } from '@/context/WeeklyMenuContext';
import { useIngredientes } from '@/context/IngredientesContext';
import { useCiudad } from '@/hooks/use-ciudad';
import { useUserPreferences } from '@/context/UserPreferencesContext';
import { Spacing } from '@/constants/theme';
import { formatearPrecio } from '@/data/recetas';
import {
  generarListaCompras,
  generarHtmlLista,
  type ListaCompras,
} from '@/utils/lista-compras';

const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'] as const;

export default function ListaComprasScreen() {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { isPremium, esBeta } = usePremium();
  const efectivoPremium = isPremium || esBeta;

  const { menu, bebidas } = useWeeklyMenu();
  const { presupuesto } = useIngredientes();
  const { recetasConCosto } = useCiudad();
  const { preferences } = useUserPreferences();

  const [generandoPdf, setGenerandoPdf] = useState(false);

  // ============ GENERAR LISTA ============
  const lista: ListaCompras = useMemo(() => {
    const recetasSemana: Array<{
      id: string;
      titulo?: string;
      porciones?: number;
      ingredientes: Array<{ id: string; cantidad: number; unidad: string }>;
    }> = [];

    for (const dia of DIAS) {
      const idComida = menu[dia];
      const idBebida = bebidas[dia];
      if (idComida) {
        const r = recetasConCosto.find((x) => x?.id === idComida);
        if (r) recetasSemana.push(r as any);
      }
      if (idBebida) {
        const rb = recetasConCosto.find((x) => x?.id === idBebida);
        if (rb) recetasSemana.push(rb as any);
      }
    }

    return generarListaCompras(recetasSemana);
  }, [menu, bebidas, recetasConCosto]);

  // ============ EXPORTAR PDF ============
  const handleExportarPdf = async () => {
    if (!efectivoPremium) {
     Alert.alert(
  '📤 Compartir lista es Premium',
  PREMIUM_COPY.alertaCompartirLista(),
  [
    { text: 'Después', style: 'cancel' },
    { text: 'Ver Premium', onPress: () => router.push('/premium') },
  ],
);
      return;
    }

    if (lista.totalItems === 0) {
      Alert.alert('Lista vacía', 'Agrega recetas a tu menú semanal para generar la lista.');
      return;
    }

    try {
      setGenerandoPdf(true);
      const html = generarHtmlLista(lista, {
        presupuesto,
        nombreUsuario: preferences.nombreUsuario ?? undefined,
      });
      const { uri } = await Print.printToFileAsync({ html });

      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(uri, {
          mimeType: 'application/pdf',
          dialogTitle: 'Compartir lista de compras',
          UTI: 'com.adobe.pdf',
        });
      } else {
        Alert.alert('PDF generado', `Guardado en: ${uri}`);
      }
    } catch (e) {
      if (__DEV__) console.error('Error generando PDF:', e);
      Alert.alert('Error', 'No se pudo generar el PDF. Intenta de nuevo.');
    } finally {
      setGenerandoPdf(false);
    }
  };

  // ============ COMPARTIR TEXTO ============
  const handleCompartirTexto = async () => {
    if (lista.totalItems === 0) return;
    const texto = lista.categorias
      .map(
        (cat) =>
          `${cat.emoji} ${cat.categoria}\n${cat.items
            .map((i) => `  • ${i.nombre}: ${i.cantidad} ${i.unidad}`)
            .join('\n')}`,
      )
      .join('\n\n');

    try {
      Alert.alert('Lista de compras', texto, [{ text: 'OK' }]);
    } catch (e) {
      if (__DEV__) console.error('Error compartiendo:', e);
    }
  };

  return (
    <Screen style={styles.container}>
      <Header theme={theme} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        {lista.totalItems === 0 ? (
          <View style={styles.emptyBox}>
            <View style={[styles.emptyIcon, { backgroundColor: theme.iconBg }]}>
              <ShoppingBasket size={40} color={theme.accent} strokeWidth={2} />
            </View>
            <AppText style={[styles.emptyTitle, { color: theme.text }]}>
              Tu lista está vacía
            </AppText>
            <AppText style={[styles.emptyDesc, { color: theme.textMuted }]}>
              Agrega recetas a tu menú semanal y la lista se genera sola.
            </AppText>
            <TouchableOpacity
              style={[styles.ctaBtn, { backgroundColor: theme.accent }]}
              onPress={() => router.push('/(tabs)/menu-semanal')}
              activeOpacity={0.86}
            >
              <AppText style={[styles.ctaBtnText, { color: theme.primaryText }]}>
                Ir al menú semanal
              </AppText>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            {/* RESUMEN */}
            <View style={[styles.resumenCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
              <View style={styles.resumenRow}>
                <View>
                  <AppText style={[styles.resumenLabel, { color: theme.textMuted }]}>
                    Ingredientes
                  </AppText>
                  <AppText style={[styles.resumenValue, { color: theme.text }]}>
                    {lista.totalItems}
                  </AppText>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <AppText style={[styles.resumenLabel, { color: theme.textMuted }]}>
                    Costo estimado
                  </AppText>
                  <AppText style={[styles.resumenValue, { color: theme.accent }]}>
                    {formatearPrecio(lista.totalEstimado)}
                  </AppText>
                </View>
              </View>
              {presupuesto > 0 && (
                <View style={styles.presupuestoRow}>
                  <AppText style={[styles.presupuestoLabel, { color: theme.textMuted }]}>
                    Presupuesto semanal: {formatearPrecio(presupuesto)}
                  </AppText>
                  <View
                    style={[
                      styles.presupuestoBadge,
                      {
                        backgroundColor:
                          lista.totalEstimado <= presupuesto
                            ? theme.success + '20'
                            : theme.danger + '20',
                      },
                    ]}
                  >
                    <AppText
                      style={[
                        styles.presupuestoBadgeText,
                        {
                          color:
                            lista.totalEstimado <= presupuesto
                              ? theme.success
                              : theme.danger,
                        },
                      ]}
                    >
                      {lista.totalEstimado <= presupuesto ? '✅ Dentro' : '⚠️ Excedido'}
                    </AppText>
                  </View>
                </View>
              )}
            </View>

            {/* LISTA POR CATEGORÍA */}
            {lista.categorias.map((cat) => (
              <View
                key={cat.categoria}
                style={[styles.categoriaCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}
              >
                <View style={styles.categoriaHeader}>
                  <AppText style={styles.categoriaEmoji}>{cat.emoji}</AppText>
                  <AppText style={[styles.categoriaTitle, { color: theme.text }]}>
                    {cat.categoria}
                  </AppText>
                </View>
                {cat.items.map((item, i) => (
                  <View
                    key={item.ingredienteId}
                    style={[
                      styles.itemRow,
                      { borderTopWidth: i > 0 ? 1 : 0, borderTopColor: theme.divider },
                    ]}
                  >
                    <AppText style={[styles.itemNombre, { color: theme.text }]} numberOfLines={1}>
                      {item.nombre}
                    </AppText>
                    <AppText style={[styles.itemCantidad, { color: theme.textMuted }]}>
                      {item.cantidad} {item.unidad}
                    </AppText>
                    <AppText style={[styles.itemPrecio, { color: theme.accent }]}>
                      {formatearPrecio(item.precioEstimado)}
                    </AppText>
                  </View>
                ))}
                <View style={[styles.categoriaSubtotal, { borderTopColor: theme.divider }]}>
                  <AppText style={[styles.subtotalLabel, { color: theme.textMuted }]}>
                    Subtotal
                  </AppText>
                  <AppText style={[styles.subtotalValue, { color: theme.text }]}>
                    {formatearPrecio(cat.subtotal)}
                  </AppText>
                </View>
              </View>
            ))}

            {/* BOTONES */}
            <TouchableOpacity
              style={[styles.pdfBtn, { backgroundColor: theme.accent }]}
              onPress={handleExportarPdf}
              activeOpacity={0.86}
              disabled={generandoPdf}
            >
              {efectivoPremium ? (
                <Printer size={18} color={theme.primaryText} strokeWidth={2.5} />
              ) : (
                <Lock size={18} color={theme.primaryText} strokeWidth={2.5} />
              )}
              <AppText style={[styles.pdfBtnText, { color: theme.primaryText }]}>
                {generandoPdf
                  ? 'Generando PDF...'
                  : efectivoPremium
                    ? 'Exportar a PDF'
                    : 'Exportar a PDF · Premium'}
              </AppText>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.shareBtn, { backgroundColor: theme.iconBg, borderColor: theme.cardBorder }]}
              onPress={handleCompartirTexto}
              activeOpacity={0.86}
            >
              <Share2 size={18} color={theme.textMuted} strokeWidth={2.5} />
              <AppText style={[styles.shareBtnText, { color: theme.textMuted }]}>
                Ver lista como texto
              </AppText>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
    </Screen>
  );
}

// ======================================================
// SUBCOMPONENTES
// ======================================================

function Header({ theme }: { theme: ThemeColors }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}>
      <TouchableOpacity
        onPress={() => router.back()}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        style={{ padding: 8, marginLeft: -8 }}
      >
        <ArrowLeft size={24} color={theme.text} strokeWidth={2.5} />
      </TouchableOpacity>
      <View style={{ flex: 1 }}>
        <AppText
          style={{
            color: theme.accent,
            fontSize: 10,
            fontWeight: '900',
            letterSpacing: 1.8,
          }}
        >
          MENÚ SEMANAL
        </AppText>
        <AppText style={{ color: theme.text, fontSize: 26, fontWeight: '900' }}>
          Lista de compras
        </AppText>
      </View>
    </View>
  );
}

// ======================================================
// ESTILOS
// ======================================================

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: Spacing.xl,
      paddingTop: Platform.OS === 'ios' ? 60 : 40,
    },
    resumenCard: {
      padding: 16,
      borderRadius: 18,
      borderWidth: 1,
      marginBottom: 14,
    },
    resumenRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    resumenLabel: { fontSize: 11, fontWeight: '700' },
    resumenValue: { fontSize: 22, fontWeight: '900', marginTop: 4 },
    presupuestoRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 12,
      paddingTop: 12,
      borderTopWidth: 1,
      borderTopColor: theme.divider,
    },
    presupuestoLabel: { fontSize: 11, fontWeight: '700', flex: 1 },
    presupuestoBadge: {
      paddingHorizontal: 8,
      paddingVertical: 3,
      borderRadius: 6,
    },
    presupuestoBadgeText: { fontSize: 10, fontWeight: '900' },
    categoriaCard: {
      padding: 14,
      borderRadius: 16,
      borderWidth: 1,
      marginBottom: 12,
    },
    categoriaHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      marginBottom: 8,
    },
    categoriaEmoji: { fontSize: 18 },
    categoriaTitle: { fontSize: 14, fontWeight: '900' },
    itemRow: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 8,
      gap: 8,
    },
    itemNombre: { flex: 2, fontSize: 13, fontWeight: '700' },
    itemCantidad: { flex: 1, fontSize: 12, fontWeight: '700', textAlign: 'right' },
    itemPrecio: { flex: 1, fontSize: 12, fontWeight: '900', textAlign: 'right' },
    categoriaSubtotal: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 8,
      paddingTop: 8,
      borderTopWidth: 1,
    },
    subtotalLabel: { fontSize: 11, fontWeight: '700' },
    subtotalValue: { fontSize: 13, fontWeight: '900' },
    pdfBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      minHeight: 54,
      borderRadius: 18,
      marginTop: 6,
    },
    pdfBtnText: { fontSize: 15, fontWeight: '900' },
    shareBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      minHeight: 48,
      borderRadius: 16,
      borderWidth: 1,
      marginTop: 10,
    },
    shareBtnText: { fontSize: 13, fontWeight: '800' },
    emptyBox: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 24,
      gap: 14,
      paddingTop: 60,
    },
    emptyIcon: {
      width: 100,
      height: 100,
      borderRadius: 50,
      alignItems: 'center',
      justifyContent: 'center',
    },
    emptyTitle: { fontSize: 20, fontWeight: '900', textAlign: 'center' },
    emptyDesc: {
      fontSize: 13,
      fontWeight: '700',
      textAlign: 'center',
      lineHeight: 19,
    },
    ctaBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      minHeight: 54,
      borderRadius: 18,
      marginTop: 6,
      paddingHorizontal: 24,
    },
    ctaBtnText: { fontSize: 15, fontWeight: '900' },
  });