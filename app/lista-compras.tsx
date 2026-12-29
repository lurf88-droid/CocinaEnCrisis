// app/lista-compras.tsx
import { useMemo, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  Alert,
  Platform,
  Share,
} from 'react-native';
import { router } from 'expo-router';
import { generarYCompartirPdf } from '@/utils/compartirPdf';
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
import { useUserPreferences } from '@/context/UserPreferencesContext';
import { Spacing } from '@/constants/theme';
import { formatearPrecio, RECETAS_POR_ID } from '@/data/recetas';
import {
  generarListaCompras,
  generarListaPorRecetas,
  generarHtmlLista,
  generarHtmlListaPorRecetas,
  generarTextoMenuSemanal,
  type ListaCompras,
  type ListaPorRecetas,
  type RecetaParaLista,
  type DiaMenuLista,
} from '@/utils/lista-compras';

const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'] as const;

type Vista = 'receta' | 'categoria';

function getRecetaParaLista(
  id: string | null | undefined,
  tipo?: 'comida' | 'bebida',
  porcionesOverride?: number,
): RecetaParaLista | null {
  if (!id) return null;
  const full = RECETAS_POR_ID.get(id) as any;
  if (!full) return null;
  return {
    id: full.id,
    titulo: full.titulo,
    tipo: tipo ?? (full.categoria === 'bebida' ? 'bebida' : 'comida'),
    porciones: porcionesOverride ?? full.porciones,
    ingredientes: Array.isArray(full.ingredientes) ? full.ingredientes : [],
  };
}

export default function ListaComprasScreen() {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { isPremium, esBeta } = usePremium();
  const efectivoPremium = isPremium || esBeta;

  const { menu, bebidas } = useWeeklyMenu();
   const { presupuesto, porcionesCarrito } = useIngredientes();
  const { preferences } = useUserPreferences();

  const [generandoPdf, setGenerandoPdf] = useState(false);
  const [marcados, setMarcados] = useState<Record<string, boolean>>({});
  const [vista, setVista] = useState<Vista>('receta');

  const toggleMarcado = (id: string) => {
    setMarcados((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // ============ MENÚ POR DÍA ============
  const diasMenu: DiaMenuLista[] = useMemo(() => {
    return DIAS.map((dia) => {
      const idComida = menu[dia];
      const idBebida = bebidas[dia];
      return {
        dia,
        comida: getRecetaParaLista(
          idComida,
          'comida',
          idComida ? porcionesCarrito[idComida] : undefined,
        ),
        bebida: getRecetaParaLista(
          idBebida,
          'bebida',
          idBebida ? porcionesCarrito[idBebida] : undefined,
        ),
      };
    });
  }, [menu, bebidas, porcionesCarrito]);

  const recetasSemana = useMemo(() => {
    const arr: RecetaParaLista[] = [];
    for (const d of diasMenu) {
      if (d.comida) arr.push(d.comida);
      if (d.bebida) arr.push(d.bebida);
    }
    return arr;
  }, [diasMenu]);

  // ============ LISTAS ============
  const listaCategorias: ListaCompras = useMemo(
    () => generarListaCompras(recetasSemana),
    [recetasSemana],
  );

  const listaPorRecetas: ListaPorRecetas = useMemo(
    () => generarListaPorRecetas(recetasSemana),
    [recetasSemana],
  );

  const totalItemsAMostrar =
    vista === 'receta' ? listaPorRecetas.totalItems : listaCategorias.totalItems;
  const totalEstimadoAMostrar =
    vista === 'receta'
      ? listaPorRecetas.totalEstimado
      : listaCategorias.totalEstimado;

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

    if (totalItemsAMostrar === 0) {
      Alert.alert('Lista vacía', 'Agrega recetas a tu menú semanal para generar la lista.');
      return;
    }

    try {
      setGenerandoPdf(true);
      const html =
        vista === 'receta'
          ? generarHtmlListaPorRecetas(listaPorRecetas, {
              presupuesto,
              nombreUsuario: preferences.nombreUsuario ?? undefined,
            })
          : generarHtmlLista(listaCategorias, {
              presupuesto,
              nombreUsuario: preferences.nombreUsuario ?? undefined,
            });

      const res = await generarYCompartirPdf({
        html,
        nombreArchivo: `lista-compras-${Date.now()}.pdf`,
        dialogTitle: 'Compartir lista de compras',
      });

      if (!res.compartido) {
        Alert.alert('PDF generado', `Guardado en: ${res.uri}`);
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
    if (totalItemsAMostrar === 0) {
      Alert.alert('Lista vacía', 'Agrega recetas a tu menú semanal para generar la lista.');
      return;
    }

    const texto = generarTextoMenuSemanal({
      dias: diasMenu,
      presupuesto,
    });

    try {
      await Share.share({
        message: texto,
        title: 'Lista de compras · Chef Luna',
      });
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
        {totalItemsAMostrar === 0 ? (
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
            {/* TOGGLE VISTA */}
            <View style={styles.toggleRow}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => setVista('receta')}
                style={[
                  styles.toggleBtn,
                  {
                    backgroundColor:
                      vista === 'receta' ? theme.accent : theme.card,
                    borderColor:
                      vista === 'receta' ? theme.accent : theme.cardBorder,
                  },
                ]}
              >
                <AppText
                  style={[
                    styles.toggleText,
                    {
                      color:
                        vista === 'receta' ? theme.primaryText : theme.text,
                    },
                  ]}
                >
                  🍽️ Por receta
                </AppText>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => setVista('categoria')}
                style={[
                  styles.toggleBtn,
                  {
                    backgroundColor:
                      vista === 'categoria' ? theme.accent : theme.card,
                    borderColor:
                      vista === 'categoria' ? theme.accent : theme.cardBorder,
                  },
                ]}
              >
                <AppText
                  style={[
                    styles.toggleText,
                    {
                      color:
                        vista === 'categoria'
                          ? theme.primaryText
                          : theme.text,
                    },
                  ]}
                >
                  🥬 Por categoría
                </AppText>
              </TouchableOpacity>
            </View>

            {/* RESUMEN */}
            <View
              style={[
                styles.resumenCard,
                { backgroundColor: theme.card, borderColor: theme.cardBorder },
              ]}
            >
              <View style={styles.resumenRow}>
                <View>
                  <AppText style={[styles.resumenLabel, { color: theme.textMuted }]}>
                    {vista === 'receta' ? 'Recetas' : 'Ingredientes'}
                  </AppText>
                  <AppText style={[styles.resumenValue, { color: theme.text }]}>
                    {vista === 'receta'
                      ? listaPorRecetas.recetas.length
                      : listaCategorias.totalItems}
                  </AppText>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <AppText style={[styles.resumenLabel, { color: theme.textMuted }]}>
                    Costo estimado
                  </AppText>
                  <AppText style={[styles.resumenValue, { color: theme.accent }]}>
                    {formatearPrecio(totalEstimadoAMostrar)}
                  </AppText>
                </View>
              </View>

              {presupuesto > 0 && (
                <>
                  <View style={styles.presupuestoRow}>
                    <AppText style={[styles.presupuestoLabel, { color: theme.textMuted }]}>
                      Presupuesto restante: {formatearPrecio(presupuesto)}
                    </AppText>
                    <View
                      style={[
                        styles.presupuestoBadge,
                        {
                          backgroundColor:
                            totalEstimadoAMostrar <= presupuesto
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
                              totalEstimadoAMostrar <= presupuesto
                                ? theme.success
                                : theme.danger,
                          },
                        ]}
                      >
                        {totalEstimadoAMostrar <= presupuesto
                          ? '✅ Dentro'
                          : '⚠️ Excedido'}
                      </AppText>
                    </View>
                  </View>
                  {totalEstimadoAMostrar > presupuesto && (
                    <AppText style={[styles.excesoText, { color: theme.danger }]}>
                      Excede por{' '}
                      {formatearPrecio(totalEstimadoAMostrar - presupuesto)}
                    </AppText>
                  )}
                </>
              )}
            </View>

            {/* ============ VISTA POR RECETA ============ */}
            {vista === 'receta' &&
              listaPorRecetas.recetas.map((receta) => {
                const tipoEmoji = receta.tipo === 'bebida' ? '🥤' : '🍽️';
                const tipoLabel =
                  receta.tipo === 'bebida' ? 'BEBIDA' : 'COMIDA';
                const porcionesLabel = receta.porciones
                  ? `${receta.porciones} ${
                      receta.porciones === 1 ? 'porción' : 'porciones'
                    }`
                  : null;

                return (
                  <View
                    key={receta.id}
                    style={[
                      styles.categoriaCard,
                      {
                        backgroundColor: theme.card,
                        borderColor: theme.cardBorder,
                      },
                    ]}
                  >
                    <View style={styles.recetaHeader}>
                      <View style={{ flex: 1 }}>
                        <AppText style={styles.recetaEmoji}>
                          {tipoEmoji}
                        </AppText>
                      </View>
                      <View style={{ flex: 6 }}>
                        <AppText
                          style={[styles.recetaTitle, { color: theme.text }]}
                          numberOfLines={2}
                        >
                          {receta.titulo}
                        </AppText>
                        <View style={styles.recetaTagsRow}>
                          <View
                            style={[
                              styles.recetaTag,
                              { backgroundColor: theme.accent + '20' },
                            ]}
                          >
                            <AppText
                              style={[
                                styles.recetaTagText,
                                { color: theme.accent },
                              ]}
                            >
                              {tipoLabel}
                            </AppText>
                          </View>
                          {porcionesLabel && (
                            <View
                              style={[
                                styles.recetaTag,
                                { backgroundColor: theme.success + '20' },
                              ]}
                            >
                              <AppText
                                style={[
                                  styles.recetaTagText,
                                  { color: theme.success },
                                ]}
                              >
                                {porcionesLabel}
                              </AppText>
                            </View>
                          )}
                        </View>
                      </View>
                    </View>

                    {receta.items.map((item, i) => {
                      const clave = `${receta.id}::${item.ingredienteId}`;
                      const marcado = !!marcados[clave];
                      return (
                        <TouchableOpacity
                          key={clave}
                          activeOpacity={0.7}
                          onPress={() => toggleMarcado(clave)}
                          style={[
                            styles.itemRow,
                            {
                              borderTopWidth: i > 0 ? 1 : 0,
                              borderTopColor: theme.divider,
                            },
                          ]}
                        >
                          <AppText
                            style={[
                              styles.checkbox,
                              {
                                color: marcado
                                  ? theme.success
                                  : theme.textMuted,
                              },
                            ]}
                          >
                            {marcado ? '☑' : '☐'}
                          </AppText>
                          <AppText
                            style={[
                              styles.itemNombre,
                              {
                                color: marcado
                                  ? theme.textMuted
                                  : theme.text,
                              },
                              marcado && styles.itemNombreMarcado,
                            ]}
                            numberOfLines={1}
                          >
                            {item.nombre}
                          </AppText>
                          <AppText
                            style={[
                              styles.itemCantidad,
                              { color: theme.textMuted },
                            ]}
                          >
                            {item.cantidad} {item.unidad}
                          </AppText>
                          <AppText
                            style={[
                              styles.itemPrecio,
                              { color: theme.accent },
                            ]}
                          >
                            {formatearPrecio(item.precioEstimado)}
                          </AppText>
                        </TouchableOpacity>
                      );
                    })}

                    <View
                      style={[
                        styles.categoriaSubtotal,
                        { borderTopColor: theme.divider },
                      ]}
                    >
                      <AppText
                        style={[
                          styles.subtotalLabel,
                          { color: theme.textMuted },
                        ]}
                      >
                        Subtotal receta
                      </AppText>
                      <AppText
                        style={[styles.subtotalValue, { color: theme.text }]}
                      >
                        {formatearPrecio(receta.subtotal)}
                      </AppText>
                    </View>
                  </View>
                );
              })}

            {/* ============ VISTA POR CATEGORÍA ============ */}
            {vista === 'categoria' &&
              listaCategorias.categorias.map((cat) => (
                <View
                  key={cat.categoria}
                  style={[
                    styles.categoriaCard,
                    {
                      backgroundColor: theme.card,
                      borderColor: theme.cardBorder,
                    },
                  ]}
                >
                  <View style={styles.categoriaHeader}>
                    <AppText style={styles.categoriaEmoji}>
                      {cat.emoji}
                    </AppText>
                    <AppText
                      style={[styles.categoriaTitle, { color: theme.text }]}
                    >
                      {cat.categoria}
                    </AppText>
                  </View>

                  {cat.items.map((item, i) => {
                    const marcado = !!marcados[item.ingredienteId];
                    return (
                      <TouchableOpacity
                        key={item.ingredienteId}
                        activeOpacity={0.7}
                        onPress={() => toggleMarcado(item.ingredienteId)}
                        style={[
                          styles.itemRow,
                          {
                            borderTopWidth: i > 0 ? 1 : 0,
                            borderTopColor: theme.divider,
                          },
                        ]}
                      >
                        <AppText
                          style={[
                            styles.checkbox,
                            {
                              color: marcado
                                ? theme.success
                                : theme.textMuted,
                            },
                          ]}
                        >
                          {marcado ? '☑' : '☐'}
                        </AppText>
                        <AppText
                          style={[
                            styles.itemNombre,
                            {
                              color: marcado
                                ? theme.textMuted
                                : theme.text,
                            },
                            marcado && styles.itemNombreMarcado,
                          ]}
                          numberOfLines={1}
                        >
                          {item.nombre}
                        </AppText>
                        <AppText
                          style={[
                            styles.itemCantidad,
                            { color: theme.textMuted },
                          ]}
                        >
                          {item.cantidad} {item.unidad}
                        </AppText>
                        <AppText
                          style={[styles.itemPrecio, { color: theme.accent }]}
                        >
                          {formatearPrecio(item.precioEstimado)}
                        </AppText>
                      </TouchableOpacity>
                    );
                  })}

                  <View
                    style={[
                      styles.categoriaSubtotal,
                      { borderTopColor: theme.divider },
                    ]}
                  >
                    <AppText
                      style={[styles.subtotalLabel, { color: theme.textMuted }]}
                    >
                      Subtotal
                    </AppText>
                    <AppText
                      style={[styles.subtotalValue, { color: theme.text }]}
                    >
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
                <Printer
                  size={18}
                  color={theme.primaryText}
                  strokeWidth={2.5}
                />
              ) : (
                <Lock
                  size={18}
                  color={theme.primaryText}
                  strokeWidth={2.5}
                />
              )}
              <AppText
                style={[styles.pdfBtnText, { color: theme.primaryText }]}
              >
                {generandoPdf
                  ? 'Generando PDF...'
                  : efectivoPremium
                    ? `Exportar PDF (${vista === 'receta' ? 'por receta' : 'por categoría'})`
                    : 'Exportar a PDF · Premium'}
              </AppText>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.shareBtn,
                {
                  backgroundColor: theme.iconBg,
                  borderColor: theme.cardBorder,
                },
              ]}
              onPress={handleCompartirTexto}
              activeOpacity={0.86}
            >
              <Share2 size={18} color={theme.textMuted} strokeWidth={2.5} />
              <AppText style={[styles.shareBtnText, { color: theme.textMuted }]}>
                Compartir lista por WhatsApp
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
    <View
      style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}
    >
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
        <AppText
          style={{ color: theme.text, fontSize: 26, fontWeight: '900' }}
        >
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

    toggleRow: {
      flexDirection: 'row',
      gap: 8,
      marginBottom: 12,
    },
    toggleBtn: {
      flex: 1,
      paddingVertical: 10,
      borderRadius: 999,
      borderWidth: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    toggleText: {
      fontSize: 12,
      fontWeight: '900',
      letterSpacing: 0.3,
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
    excesoText: { fontSize: 11, fontWeight: '800', marginTop: 6 },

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

    recetaHeader: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 8,
      marginBottom: 10,
    },
    recetaEmoji: { fontSize: 22 },
    recetaTitle: { fontSize: 15, fontWeight: '900' },
    recetaTagsRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 6,
      marginTop: 6,
    },
    recetaTag: {
      paddingHorizontal: 8,
      paddingVertical: 3,
      borderRadius: 999,
    },
    recetaTagText: {
      fontSize: 9,
      fontWeight: '900',
      letterSpacing: 0.5,
    },

    itemRow: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 8,
      gap: 6,
    },
    checkbox: { fontSize: 18, width: 22 },
    itemNombre: { flex: 2, fontSize: 13, fontWeight: '700' },
    itemNombreMarcado: { textDecorationLine: 'line-through', opacity: 0.6 },
    itemCantidad: {
      flex: 1,
      fontSize: 12,
      fontWeight: '700',
      textAlign: 'right',
    },
    itemPrecio: {
      flex: 1,
      fontSize: 12,
      fontWeight: '900',
      textAlign: 'right',
    },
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