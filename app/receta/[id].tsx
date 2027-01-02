import { router, useLocalSearchParams } from 'expo-router';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Alert, Share, StyleSheet, TouchableOpacity, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Asset } from 'expo-asset';
import * as FileSystem from 'expo-file-system/legacy';
import { generarPdfRecetaCompleta } from '@/utils/receta-pdf';
import { AppCard } from '@/components/ui/AppCard';
import { AppButton } from '@/components/ui/AppButton';
import { AppSectionHeader } from '@/components/ui/AppSectionHeader';
import { AppText } from '@/components/ui/AppText';
import { Screen } from '@/components/ui/Screen';
import { IngredienteItem } from '@/components/recipe/IngredienteItem';
import { PantryProgressCard } from '@/components/recipe/PantryProgressCard';
import { RecipeHero } from '@/components/recipe/RecipeHero';

import { Radius, Spacing } from '@/constants/theme';

import { evaluarReceta } from '@/services/recetas.service';
import { calcularCostoReceta } from '@/services/costos.service';
import { ChefEngine } from '@/services/chef-engine';

// 🥗 Nutrición
import { calcularNutricionReceta } from '@/services/nutricion.service';
import {
  recetaCumpleObjetivo,
  puntuarReceta,
} from '@/utils/objetivo-nutricional';
import { usePerfilNutricional } from '@/context/PerfilNutricionalContext';

import { RECETAS_POR_ID, formatearPrecio, formatearTiempo } from '@/data/recetas';
import { obtenerIngrediente } from '@/data/catalogo-ingredientes';

import {
  useIngredientesData,
  useIngredientesActions,
} from '@/context/IngredientesContext';
import { useCiudad } from '@/hooks/use-ciudad';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import { usePremium, puedeEscalar, puedeUsarModoProfesional } from '@/context/PremiumContext';
import { LIMITE_GRATIS_PORCIONES, PRICING, PREMIUM_COPY } from '@/constants/premium';

import {
  calcularCosteoProfesional,
  formatearCantidad,
  porcionesParaSelector,
} from '@/utils/escalarReceta';
import { generarYCompartirPdf } from '@/utils/compartirPdf';
import { generarTextoReceta, generarHtmlReceta, type RecetaParaLista } from '@/utils/lista-compras';
const LOGO_CHEF_LUNA = require('../../assets/images/icon.png');
const PORCIONES_MIN = 1;
const PORCIONES_MAX = 500;
async function cargarImagenBase64(source: number): Promise<string | undefined> {
  try {
    const asset = Asset.fromModule(source);

    await asset.downloadAsync();

    const uri = asset.localUri ?? asset.uri;

    if (!uri) return undefined;

    const base64 = await FileSystem.readAsStringAsync(uri, {
      encoding: FileSystem.EncodingType.Base64,
    });

    const extension = (asset.name ?? '').toLowerCase();

    let mime = 'image/jpeg';

    if (extension.endsWith('.png')) {
      mime = 'image/png';
    } else if (extension.endsWith('.webp')) {
      mime = 'image/webp';
    } else if (extension.endsWith('.jpg') || extension.endsWith('.jpeg')) {
      mime = 'image/jpeg';
    }

    return `data:${mime};base64,${base64}`;
  } catch (error) {
    if (__DEV__) {
      console.warn('No se pudo cargar una imagen para el PDF:', error);
    }

    return undefined;
  }
}
type Styles = ReturnType<typeof createStyles>;

// ======================================================
// SUBCOMPONENTES
// ======================================================

const CostBreakdown = React.memo(function CostBreakdown({
  desglose,
  costoTotal,
  styles,
}: {
  desglose: ReadonlyArray<{ nombre: string; costo: number }>;
  costoTotal: number;
  styles: Styles;
}) {
  return (
    <>
      {desglose.map((item, index) => (
        <View key={`${item.nombre}-${index}`} style={styles.breakdownRow}>
          <AppText style={styles.breakdownLabel}>{item.nombre}</AppText>
          <AppText style={styles.breakdownValue}>{formatearPrecio(item.costo)}</AppText>
        </View>
      ))}
      <View style={styles.breakdownTotalRow}>
        <AppText style={styles.breakdownTotalLabel}>Total estimado</AppText>
        <AppText style={styles.breakdownTotalValue}>{formatearPrecio(costoTotal)}</AppText>
      </View>
    </>
  );
});

const IngredientsGrid = React.memo(function IngredientsGrid({
  ingredientes,
  styles,
}: {
  ingredientes: ReadonlyArray<{ id: string; cantidad: number | string; unidad: string }>;
  styles: Styles;
}) {
  return (
    <View style={styles.ingredientsGrid}>
      {ingredientes.map((item, index) => {
        const info = obtenerIngrediente(item.id);
        const cantidadTexto =
          typeof item.cantidad === 'number'
            ? formatearCantidad(item.cantidad, item.unidad)
            : `${item.cantidad} ${item.unidad}`;
        return (
          <IngredienteItem
            key={`${item.id}-${index}`}
            nombre={info?.nombre ?? item.id}
            cantidad={cantidadTexto}
          />
        );
      })}
    </View>
  );
});

const MissingIngredientsGrid = React.memo(function MissingIngredientsGrid({
  faltantes,
  recetaIngredientes,
  styles,
}: {
  faltantes: ReadonlyArray<string>;
  recetaIngredientes: ReadonlyArray<{ id: string; cantidad: number | string; unidad: string }>;
  styles: Styles;
}) {
  return (
    <View style={styles.ingredientsGrid}>
      {faltantes.map((idFaltante, index) => {
        const info = obtenerIngrediente(idFaltante);
        const item = recetaIngredientes.find((i) => i.id === idFaltante);
        const cantidadTexto = item
          ? typeof item.cantidad === 'number'
            ? formatearCantidad(item.cantidad, item.unidad)
            : `${item.cantidad} ${item.unidad}`
          : '';
        return (
          <IngredienteItem
            key={`${idFaltante}-${index}`}
            nombre={info?.nombre ?? idFaltante}
            cantidad={cantidadTexto}
          />
        );
      })}
    </View>
  );
});

const ChefReasonsList = React.memo(function ChefReasonsList({
  razones,
  modo,
  ingredienteFaltante,
  styles,
}: {
  razones: ReadonlyArray<string>;
  modo?: string;
  ingredienteFaltante?: string;
  styles: Styles;
}) {
  return (
    <>
      {modo === 'oportunidad' && ingredienteFaltante && (
        <View style={styles.opportunityBox}>
          <AppText style={styles.opportunityEyebrow}>OPORTUNIDAD CHEF LUNA</AppText>
          <AppText style={styles.opportunityTitle}>Estás a un ingrediente</AppText>
          <AppText style={styles.opportunityIngredient}>
            {obtenerIngrediente(ingredienteFaltante)?.nombre ?? ingredienteFaltante}
          </AppText>
          <AppText style={styles.opportunityText}>
            Agrégalo a tu compra y desbloqueas esta receta.
          </AppText>
        </View>
      )}
      <View style={styles.reasonsList}>
        {razones.length > 0 ? (
          razones.map((razon, index) => (
            <View key={`${razon}-${index}`} style={styles.reasonItem}>
              <View style={styles.reasonDot} />
              <AppText style={styles.reasonText}>{razon}</AppText>
            </View>
          ))
        ) : (
          <View style={styles.reasonItem}>
            <View style={styles.reasonDot} />
            <AppText style={styles.reasonText}>
              Chef Luna está evaluando esta receta según tu despensa y presupuesto.
            </AppText>
          </View>
        )}
      </View>
    </>
  );
});

const ProRow = React.memo(function ProRow({
  label,
  value,
  highlight,
  success,
  styles,
}: {
  label: string;
  value: string;
  highlight?: boolean;
  success?: boolean;
  styles: Styles;
}) {
  return (
    <View style={styles.proResultRow}>
      <AppText style={styles.proResultLabel}>{label}</AppText>
      <AppText
        style={[
          styles.proResultValue,
          highlight && styles.proResultValueHighlight,
          success && styles.proResultValueSuccess,
        ]}
      >
        {value}
      </AppText>
    </View>
  );
});

// 🥗 Nutrición — stat individual
function NutricionStat({
  label,
  value,
  bloqueado,
  theme,
}: {
  label: string;
  value: string;
  bloqueado: boolean;
  theme: ThemeColors;
}) {
  return (
    <View style={[nutricionStyles.stat, { backgroundColor: theme.inputBg }]}>
      <AppText
        style={[
          nutricionStyles.statValue,
          { color: bloqueado ? theme.textMuted : theme.text },
        ]}
      >
        {value}
      </AppText>
      <AppText style={[nutricionStyles.statLabel, { color: theme.textMuted }]}>
        {label}
      </AppText>
    </View>
  );
}

const nutricionStyles = StyleSheet.create({
  stat: {
    flex: 1,
    minWidth: '22%',
    alignItems: 'center',
    paddingVertical: 10,
    borderRadius: 12,
  },
  statValue: { fontSize: 15, fontWeight: '900' },
  statLabel: { fontSize: 9, fontWeight: '700', marginTop: 2 },
});

// ======================================================
// SCREEN
// ======================================================

export default function RecetaDetalleScreen() {
  const { id, modo, ingrediente } = useLocalSearchParams();

  const ingredienteFaltante = Array.isArray(ingrediente) ? ingrediente[0] : ingrediente;
  const modoActual = Array.isArray(modo) ? modo[0] : modo;

    const { ingredientes, favoritos, presupuesto, carrito, porcionesCarrito } = useIngredientesData();
  const {
    toggleFavorito,
    agregarAlCarrito,
    actualizarPorcionesCarrito,
    agregarCompra,
  } = useIngredientesActions();

  const { recetasConCosto, regionId, region } = useCiudad();
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const { isPremium, esBeta } = usePremium();
  const efectivoPremium = isPremium || esBeta;
  const modoProDesbloqueado = puedeUsarModoProfesional(isPremium);

  // 🥗 Perfil nutricional
  const { perfil, objetivo } = usePerfilNutricional();

  const recetaId = Array.isArray(id) ? id[0] : id;
  const receta = useMemo(
    () => (recetaId ? RECETAS_POR_ID.get(recetaId) : undefined),
    [recetaId],
  );

  const recetaConCosto = useMemo(
    () => (receta ? recetasConCosto.find((item) => item.id === receta.id) : undefined),
    [recetasConCosto, receta],
  );

  const costoTotal = recetaConCosto?.costoTotal ?? 0;
  const costoPorPorcion =
    receta && receta.porciones > 0 ? costoTotal / receta.porciones : 0;

  const porcionesBase = receta?.porciones ?? 2;
  const [porcionesSeleccionadas, setPorcionesSeleccionadas] = useState<number>(porcionesBase);

   // Inicial: si la receta ya está en el carrito con porciones guardadas, arrancar con esas
  useEffect(() => {
    if (!receta?.id) return;
    const guardadas = porcionesCarrito[receta.id];
    if (typeof guardadas === 'number' && guardadas > 0) {
      setPorcionesSeleccionadas(guardadas);
    } else {
      setPorcionesSeleccionadas(receta.porciones ?? 2);
    }
  }, [receta?.id]);

  // Sincronizar: si la receta está en carrito, reflejar cambios en vivo
  useEffect(() => {
    if (!receta?.id) return;
    if (!carrito.includes(receta.id)) return;
    actualizarPorcionesCarrito(receta.id, porcionesSeleccionadas);
  }, [porcionesSeleccionadas, receta?.id, carrito]);

  // ============ PREMIUM GATING ============
  const limiteEfectivo = useMemo(
    () => Math.max(porcionesBase, LIMITE_GRATIS_PORCIONES),
    [porcionesBase],
  );

  const puedeEscalarLocal = useCallback(
    (n: number): boolean => {
      if (isPremium) return true;
      if (n <= porcionesBase) return true;
      return puedeEscalar(n, isPremium);
    },
    [isPremium, porcionesBase],
  );

  const mostrarPaywall = useCallback(
    (titulo: string, mensaje: string) => {
      Alert.alert(titulo, mensaje, [
        { text: 'Después', style: 'cancel' },
        { text: 'Ver Premium', onPress: () => router.push('/premium') },
      ]);
    },
    [],
  );

  const seleccionarPorcion = useCallback(
    (nueva: number) => {
      if (!puedeEscalarLocal(nueva)) {
        mostrarPaywall(
          '👑 Porciones grandes son Premium',
          `La versión gratis permite hasta ${limiteEfectivo} porciones.\n\nDesbloquea porciones ilimitadas, modo profesional (merma + precio de venta) y más con Premium.`,
        );
        return;
      }
      setPorcionesSeleccionadas(nueva);
    },
    [puedeEscalarLocal, limiteEfectivo, mostrarPaywall],
  );

  const opcionesPorciones = useMemo(
    () => porcionesParaSelector(receta?.porciones ?? 2),
    [receta?.porciones],
  );

  const factorPorciones = useMemo(() => {
    if (!receta || !receta.porciones || receta.porciones <= 0) return 1;
    return porcionesSeleccionadas / receta.porciones;
  }, [porcionesSeleccionadas, receta]);

  const redondearCantidad = (valor: number) => Math.round(valor * 1000) / 1000;
  const redondearDinero = (valor: number) => Math.round(valor * 100) / 100;

  const ingredientesEscalados = useMemo(() => {
    if (!receta) return [];
    return receta.ingredientes.map((item) => ({
      ...item,
      cantidad: redondearCantidad(item.cantidad * factorPorciones),
    }));
  }, [receta, factorPorciones]);

  const costoTotalEscalado = useMemo(
    () => redondearDinero(costoTotal * factorPorciones),
    [costoTotal, factorPorciones],
  );

  const desgloseEscalado = useMemo(() => {
    if (!recetaConCosto?.desglose) return [];
    return recetaConCosto.desglose.map((item) => ({
      ...item,
      costo: redondearDinero(item.costo * factorPorciones),
    }));
  }, [recetaConCosto, factorPorciones]);

  const [modoProfesional, setModoProfesional] = useState(false);
  const [mermaPorcentaje, setMermaPorcentaje] = useState(15);
  const [multiplicadorPrecio, setMultiplicadorPrecio] = useState(3);

  useEffect(() => {
    if (!modoProDesbloqueado && modoProfesional) {
      setModoProfesional(false);
    }
  }, [modoProDesbloqueado, modoProfesional]);

  const costeoProfesional = useMemo(
    () =>
      calcularCosteoProfesional(
        costoTotal,
        receta?.porciones ?? 1,
        porcionesSeleccionadas,
        { mermaPorcentaje, multiplicadorPrecio },
      ),
    [costoTotal, receta?.porciones, porcionesSeleccionadas, mermaPorcentaje, multiplicadorPrecio],
  );

  const resultadoActual = useMemo(() => {
    if (!receta) return null;
    const recetaFull = recetaConCosto ?? calcularCostoReceta(receta, regionId);
    return evaluarReceta(recetaFull, new Set(ingredientes), presupuesto, regionId);
  }, [receta, recetaConCosto, regionId, ingredientes, presupuesto]);

  const resultadoEscalado = useMemo(() => {
    if (!resultadoActual) return null;
    return {
      ...resultadoActual,
      porciones: porcionesSeleccionadas,
      costoTotal: costoTotalEscalado,
      costoPorPorcion,
    };
  }, [resultadoActual, porcionesSeleccionadas, costoTotalEscalado, costoPorPorcion]);

  const faltantes = useMemo(() => resultadoActual?.faltantes ?? [], [resultadoActual]);

  const totalIngredientesClave = resultadoActual?.totalIngredientes ?? 0;
  const ingredientesDisponibles = Math.max(0, totalIngredientesClave - faltantes.length);
  const porcentajeDisponible =
    totalIngredientesClave === 0
      ? 100
      : Math.round((ingredientesDisponibles / totalIngredientesClave) * 100);
  const listaParaCocinar = resultadoActual?.puedeCocinar ?? false;

  const razonesChef = useMemo(
    () => (resultadoEscalado ? ChefEngine.razonesMejorReceta(resultadoEscalado) : []),
    [resultadoEscalado],
  );

  const esFavorito = useMemo(
    () => (receta ? favoritos.includes(receta.id) : false),
    [favoritos, receta],
  );
  const recetaEnCarrito = useMemo(
    () => (receta ? carrito.includes(receta.id) : false),
    [carrito, receta],
  );

  const handleToggleFavorito = useCallback(() => {
    if (receta) toggleFavorito(receta.id);
  }, [toggleFavorito, receta]);

  const irACompras = useCallback(() => {
    if (!receta) return;
    faltantes.forEach((faltante) => agregarCompra(faltante));
    if (!recetaEnCarrito) {
      // Primer vez: guarda las porciones elegidas
      agregarAlCarrito(receta.id, porcionesSeleccionadas);
    } else {
      // Ya está en carrito: actualiza las porciones
      actualizarPorcionesCarrito(receta.id, porcionesSeleccionadas);
    }
    router.push('/carrito');
  }, [
    receta,
    faltantes,
    recetaEnCarrito,
    porcionesSeleccionadas,
    agregarCompra,
    agregarAlCarrito,
    actualizarPorcionesCarrito,
  ]);
  const comenzarCocina = useCallback(() => {
    if (!receta) return;

    const abrirCocina = () => {
      router.push({
        pathname: '/cooking/[id]',
        params: {
          id: receta.id,
          costo: costoTotalEscalado,
          porciones: porcionesSeleccionadas,
        },
      });
    };

    if (listaParaCocinar) {
      abrirCocina();
      return;
    }

    Alert.alert(
      'Te faltan ingredientes',
      faltantes.length === 1
        ? 'Te falta 1 ingrediente para completar esta receta. ¿Quieres cocinar de todos modos?'
        : `Te faltan ${faltantes.length} ingredientes para completar esta receta. ¿Quieres cocinar de todos modos?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Cocinar de todos modos', onPress: abrirCocina },
      ],
    );
  }, [receta, costoTotalEscalado, porcionesSeleccionadas, listaParaCocinar, faltantes]);

  const bajarPorcion = useCallback(() => {
    setPorcionesSeleccionadas((prev) => Math.max(PORCIONES_MIN, prev - 1));
  }, []);

  const subirPorcion = useCallback(() => {
    if (porcionesSeleccionadas >= PORCIONES_MAX) return;
    seleccionarPorcion(porcionesSeleccionadas + 1);
  }, [porcionesSeleccionadas, seleccionarPorcion]);

  // ============ 🛒 COMPARTIR LISTA / PDF ============

  const recetaParaLista: RecetaParaLista | null = useMemo(() => {
    if (!receta) return null;

    return {
      id: receta.id,
      titulo: receta.titulo,
      porciones: porcionesSeleccionadas,
      costoTotal: costoTotalEscalado,
      cantidadesEscaladas: false,
      ingredientes: receta.ingredientes.map((item) => ({
        id: item.id,
        cantidad: Number(item.cantidad) || 0,
        unidad: item.unidad,
      })),
    };
  }, [receta, porcionesSeleccionadas, costoTotalEscalado]);


  const compartirLista = useCallback(async () => {
    if (!recetaParaLista) return;
    try {
      const texto = generarTextoReceta(recetaParaLista, presupuesto);
      await Share.share({
        message: texto,
        title: `Lista de compras · ${recetaParaLista.titulo}`,
      });
    } catch (e) {
      if (__DEV__) console.error('Error compartiendo lista:', e);
    }
  }, [recetaParaLista, presupuesto]);

   const exportarPdfReceta = useCallback(async () => {
    if (!recetaParaLista) return;
    if (!efectivoPremium) {
      Alert.alert(
        '📤 PDF de compras es Premium',
        PREMIUM_COPY.alertaCompartirLista(),
        [
          { text: 'Después', style: 'cancel' },
          { text: 'Ver Premium', onPress: () => router.push('/premium') },
        ],
      );
      return;
    }
    try {
      const html = generarHtmlReceta(recetaParaLista, { presupuesto });
      const res = await generarYCompartirPdf({
        html,
        nombreArchivo: `${recetaParaLista.id}-${Date.now()}.pdf`,
        dialogTitle: 'Compartir lista de compras',
      });

      if (!res.compartido) {
        Alert.alert('PDF generado', `Guardado en: ${res.uri}`);
      }
    } catch (e) {
      if (__DEV__) console.error('Error generando PDF:', e);
      Alert.alert('Error', 'No se pudo generar el PDF. Intenta de nuevo.');
    }
  }, [recetaParaLista, presupuesto, efectivoPremium]);
   const generarPdfConModo = useCallback(
    async (modo: 'compartir' | 'imprimir') => {
      if (!receta) return;

      try {
        const [imagenBase64, logoBase64] = await Promise.all([
          typeof receta.imagen === 'number'
            ? cargarImagenBase64(receta.imagen)
            : Promise.resolve(undefined),
          cargarImagenBase64(LOGO_CHEF_LUNA),
        ]);

        const html = generarPdfRecetaCompleta({
          receta,
          ingredientes: ingredientesEscalados,
          porciones: porcionesSeleccionadas,
          costoTotal: costoTotalEscalado,
          costoPorPorcion,
          imagenBase64,
          logoBase64,
          modo,
        });

        const esImpresion = modo === 'imprimir';

        const res = await generarYCompartirPdf({
          html,
          nombreArchivo: `${receta.id}-receta-${
            esImpresion ? 'impresion' : 'compartir'
          }-${Date.now()}.pdf`,
          dialogTitle: esImpresion
            ? 'Imprimir o guardar receta'
            : 'Compartir receta completa',
        });

        if (!res.compartido) {
          Alert.alert('PDF generado', `Guardado en: ${res.uri}`);
        }
      } catch (error) {
        if (__DEV__) {
          console.error('Error generando PDF completo:', error);
        }

        Alert.alert(
          'Error',
          'No se pudo generar el PDF de la receta. Intenta de nuevo.',
        );
      }
    },
    [
      receta,
      ingredientesEscalados,
      porcionesSeleccionadas,
      costoTotalEscalado,
      costoPorPorcion,
    ],
  );

  const exportarPdfCompleto = useCallback(() => {
    if (!receta) return;

    if (!efectivoPremium) {
      Alert.alert(
        '📄 PDF de receta completa es Premium',
        PREMIUM_COPY.alertaCompartirLista(),
        [
          { text: 'Después', style: 'cancel' },
          { text: 'Ver Premium', onPress: () => router.push('/premium') },
        ],
      );
      return;
    }

    Alert.alert(
      '¿Compartir o imprimir?',
      'Diseño oscuro: elegante para WhatsApp.\nFondo blanco: ahorra tinta al imprimir.',
      [
        {
          text: 'Compartir (oscuro)',
          onPress: () => {
            generarPdfConModo('compartir');
          },
        },
        {
          text: 'Imprimir (blanco)',
          onPress: () => {
            generarPdfConModo('imprimir');
          },
        },
        { text: 'Cancelar', style: 'cancel' },
      ],
    );
  }, [receta, efectivoPremium, generarPdfConModo]);
  // ============ 🥗 NUTRICIÓN ============
  const nutricion = useMemo(() => {
    if (!receta) return null;
    return calcularNutricionReceta(receta);
  }, [receta]);

  const cumpleObjetivo = useMemo(() => {
    if (!nutricion || !perfil || !efectivoPremium) return null;
    return recetaCumpleObjetivo(nutricion, perfil);
  }, [nutricion, perfil, efectivoPremium]);

  const scoreObjetivo = useMemo(() => {
    if (!nutricion || !perfil || !efectivoPremium) return null;
    return puntuarReceta(nutricion, perfil);
  }, [nutricion, perfil, efectivoPremium]);

  if (!receta) {
    return (
      <Screen style={styles.container}>
        <View style={styles.notFoundCard}>
          <View style={styles.notFoundIcon}>
            <MaterialCommunityIcons name="silverware-clean" size={38} color={theme.accent} />
          </View>
          <AppText style={styles.notFoundEyebrow}>CHEF LUNA</AppText>
          <AppText style={styles.notFoundTitle}>Receta no encontrada</AppText>
          <AppText style={styles.notFoundText}>
            Esta receta ya no está disponible. Podemos buscar otra opción para tu cocina.
          </AppText>
          <TouchableOpacity
            activeOpacity={0.86}
            style={styles.notFoundButton}
            onPress={() => router.replace('/(tabs)/explore')}
          >
            <AppText style={styles.notFoundButtonText}>Explorar recetas</AppText>
            <MaterialCommunityIcons name="arrow-right" size={18} color={theme.primaryText} />
          </TouchableOpacity>
        </View>
      </Screen>
    );
  }
  // ======================================================
  // 👑 GATE PREMIUM — recetas de Cocina del Mundo
  // ======================================================
  if (receta.esPremium && !efectivoPremium) {
    return (
      <Screen style={styles.container}>
        <View style={styles.notFoundCard}>
          <View style={styles.notFoundIcon}>
            <MaterialCommunityIcons
              name="crown"
              size={38}
              color={theme.accent}
            />
          </View>
          <AppText style={styles.notFoundEyebrow}>CHEF LUNA · PREMIUM</AppText>
          <AppText style={styles.notFoundTitle}>{receta.titulo}</AppText>
          <AppText style={styles.notFoundText}>
            {`Esta receta de ${
              receta.cocina ?? 'Cocina del Mundo'
            } es parte de Chef Luna Premium. Desbloquea recetas internacionales, análisis nutricional, modo profesional y más.`}
          </AppText>
          <TouchableOpacity
            activeOpacity={0.86}
            style={styles.notFoundButton}
            onPress={() => router.push('/premium')}
          >
            <AppText style={styles.notFoundButtonText}>Ver Premium</AppText>
            <MaterialCommunityIcons
              name="arrow-right"
              size={18}
              color={theme.primaryText}
            />
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.86}
            style={[
              styles.notFoundButton,
              {
                backgroundColor: 'transparent',
                borderWidth: 1,
                borderColor: theme.cardBorder,
                marginTop: 10,
              },
            ]}
            onPress={() => router.back()}
          >
            <AppText
              style={[styles.notFoundButtonText, { color: theme.text }]}
            >
              Volver al catálogo
            </AppText>
          </TouchableOpacity>
        </View>
      </Screen>
    );
  }
  const porcionActualBloqueada = !puedeEscalarLocal(porcionesSeleccionadas);

  return (
    <Screen style={styles.container}>
      <RecipeHero
        titulo={receta.titulo}
        descripcion={receta.descripcion}
        imagen={receta.imagen}
        tiempo={receta.tiempoMinutos}
        porciones={porcionesSeleccionadas}
        dificultad={receta.dificultad}
        esFavorito={esFavorito}
        onToggleFavorito={handleToggleFavorito}
        onCook={comenzarCocina}
        costoPorPorcion={costoPorPorcion}
      />

      {/* AJUSTAR PORCIONES */}
      <View style={styles.portionsCard}>
        <View style={styles.portionsLeft}>
          <View style={styles.portionsIcon}>
            <MaterialCommunityIcons
              name="account-group-outline"
              size={20}
              color={theme.accent}
            />
          </View>
          <View style={{ flex: 1 }}>
            <AppText style={styles.portionsEyebrow}>AJUSTAR PORCIONES</AppText>
            <AppText style={styles.portionsTitle}>
              Para {porcionesSeleccionadas}{' '}
              {porcionesSeleccionadas === 1 ? 'persona' : 'personas'}
            </AppText>
            {!isPremium && porcionesSeleccionadas >= limiteEfectivo && (
              <AppText style={styles.portionsLimitHint}>
                Límite gratis · Premium = ilimitado
              </AppText>
            )}
          </View>
        </View>

        <View style={styles.portionsControls}>
          <TouchableOpacity
            activeOpacity={0.8}
            style={[
              styles.portionsButton,
              porcionesSeleccionadas <= PORCIONES_MIN && styles.portionsButtonDisabled,
            ]}
            onPress={bajarPorcion}
            disabled={porcionesSeleccionadas <= PORCIONES_MIN}
          >
            <MaterialCommunityIcons name="minus" size={18} color={theme.accent} />
          </TouchableOpacity>

          <AppText
            style={[
              styles.portionsValue,
              porcionActualBloqueada && { color: theme.accent },
            ]}
          >
            {porcionesSeleccionadas}
          </AppText>

          <TouchableOpacity
            activeOpacity={0.8}
            style={[
              styles.portionsButton,
              porcionesSeleccionadas >= PORCIONES_MAX && styles.portionsButtonDisabled,
            ]}
            onPress={subirPorcion}
            disabled={porcionesSeleccionadas >= PORCIONES_MAX}
          >
            <MaterialCommunityIcons name="plus" size={18} color={theme.accent} />
          </TouchableOpacity>
        </View>
      </View>

      {/* SELECTOR RÁPIDO DE PORCIONES */}
      <View style={styles.quickPortionsWrap}>
        {opcionesPorciones.map((p) => {
          const activo = porcionesSeleccionadas === p;
          const esBase = p === receta.porciones;
          const bloqueada = !puedeEscalarLocal(p);
          return (
            <TouchableOpacity
              key={p}
              activeOpacity={0.8}
              onPress={() => seleccionarPorcion(p)}
              style={[
                styles.quickPortionPill,
                {
                  backgroundColor: activo ? theme.accent : theme.inputBg,
                  borderColor: bloqueada
                    ? theme.accent
                    : activo
                      ? theme.accent
                      : theme.cardBorder,
                  opacity: bloqueada ? 0.9 : 1,
                },
              ]}
            >
              {bloqueada && (
                <MaterialCommunityIcons name="lock" size={10} color={theme.accent} />
              )}
              <AppText
                style={[
                  styles.quickPortionText,
                  {
                    color: activo
                      ? theme.primaryText
                      : bloqueada
                        ? theme.accent
                        : theme.text,
                  },
                ]}
              >
                {p}
              </AppText>
              {esBase && !bloqueada && (
                <AppText
                  style={[
                    styles.quickPortionBase,
                    { color: activo ? theme.primaryText : theme.textMuted },
                  ]}
                >
                  base
                </AppText>
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Stats */}
      <View style={styles.recipeStats}>
        <View style={styles.recipeStat}>
          <MaterialCommunityIcons name="clock-outline" size={19} color={theme.accent} />
          <AppText style={styles.recipeStatValue}>{formatearTiempo(receta.tiempoMinutos)}</AppText>
          <AppText style={styles.recipeStatLabel}>TIEMPO</AppText>
        </View>
        <View style={styles.recipeStatDivider} />
        <View style={styles.recipeStat}>
          <MaterialCommunityIcons
            name="account-group-outline"
            size={19}
            color={theme.accent}
          />
          <AppText style={styles.recipeStatValue}>{porcionesSeleccionadas}</AppText>
          <AppText style={styles.recipeStatLabel}>PORCIONES</AppText>
        </View>
        <View style={styles.recipeStatDivider} />
        <View style={styles.recipeStat}>
          <MaterialCommunityIcons name="cash" size={19} color={theme.success} />
          <AppText style={styles.recipeStatValueAccent}>
            {formatearPrecio(costoTotalEscalado)}
          </AppText>
          <AppText style={styles.recipeStatLabel}>VALOR RECETA</AppText>
        </View>
      </View>

      {/* Región */}
      <View style={styles.regionBar}>
        <View style={styles.regionLeft}>
          <MaterialCommunityIcons name="map-marker-outline" size={17} color={theme.accent} />
          <View>
            <AppText style={styles.regionEyebrow}>COSTO ESTIMADO EN</AppText>
            <AppText style={styles.regionName}>{region.nombre}</AppText>
          </View>
        </View>
        <View style={styles.costPerServing}>
          <AppText style={styles.costPerServingValue}>
            {formatearPrecio(costoPorPorcion)}
          </AppText>
          <AppText style={styles.costPerServingLabel}>POR PORCIÓN</AppText>
        </View>
      </View>

      {/* ====================================================== */}
      {/* 🥗 NUTRICIÓN — GANCHO PREMIUM                         */}
      {/* ====================================================== */}
      {nutricion && (
        <TouchableOpacity
          activeOpacity={efectivoPremium ? 1 : 0.86}
          style={[styles.nutritionCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}
          onPress={() => {
            if (!efectivoPremium) {
              Alert.alert(
                '🥗 Nutrición real es Premium',
                `Esta receta tiene ${nutricion.caloriasPorPorcion} kcal por porción.\n\nDesbloquea proteína, carbos, grasa y análisis contra tu objetivo en todas las recetas.\n\n💰 $${PRICING.mensual.precio} ${PRICING.mensual.moneda}/mes · cancela cuando quieras.`,
                [
                  { text: 'Después', style: 'cancel' },
                  { text: 'Ver Premium', onPress: () => router.push('/premium') },
                ],
              );
            }
          }}
        >
          <View style={styles.nutritionHeader}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <MaterialCommunityIcons name="food-apple-outline" size={18} color={theme.accent} />
              <AppText style={[styles.nutritionTitle, { color: theme.text }]}>
                Nutrición por porción
              </AppText>
            </View>
            {!efectivoPremium && (
              <View style={[styles.nutritionBadge, { backgroundColor: theme.accent }]}>
                <MaterialCommunityIcons name="lock" size={9} color={theme.primaryText} />
                <AppText style={[styles.nutritionBadgeText, { color: theme.primaryText }]}>
                  PREMIUM
                </AppText>
              </View>
            )}
          </View>

          <View style={styles.nutritionGrid}>
            <NutricionStat
              label="kcal"
              value={String(nutricion.caloriasPorPorcion)}
              bloqueado={false}
              theme={theme}
            />
            <NutricionStat
              label="proteína"
              value={efectivoPremium ? `${nutricion.proteinaPorPorcion}g` : '•••'}
              bloqueado={!efectivoPremium}
              theme={theme}
            />
            <NutricionStat
              label="carbos"
              value={efectivoPremium ? `${nutricion.carbohidratosPorPorcion}g` : '•••'}
              bloqueado={!efectivoPremium}
              theme={theme}
            />
            <NutricionStat
              label="grasa"
              value={efectivoPremium ? `${nutricion.grasaPorPorcion}g` : '•••'}
              bloqueado={!efectivoPremium}
              theme={theme}
            />
          </View>

          {efectivoPremium && cumpleObjetivo !== null && (
            <View
              style={[
                styles.nutritionObjetivo,
                {
                  backgroundColor: cumpleObjetivo ? theme.success + '20' : theme.accent + '20',
                  borderColor: cumpleObjetivo ? theme.success : theme.accent,
                },
              ]}
            >
              <MaterialCommunityIcons
                name={cumpleObjetivo ? 'check-circle-outline' : 'information-outline'}
                size={14}
                color={cumpleObjetivo ? theme.success : theme.accent}
              />
              <AppText
                style={[
                  styles.nutritionObjetivoText,
                  { color: cumpleObjetivo ? theme.success : theme.accent },
                ]}
              >
                {cumpleObjetivo
                  ? `Cumple tu objetivo "${objetivo}"`
                  : `No cumple tu objetivo "${objetivo}"`}
                {scoreObjetivo !== null ? ` · ${scoreObjetivo}/100` : ''}
              </AppText>
            </View>
          )}

          {!efectivoPremium && (
            <View style={styles.nutritionLocked}>
              <AppText style={[styles.nutritionLockedText, { color: theme.textMuted }]}>
                Desbloquea proteína, carbos, grasa y análisis contra tu objetivo.
              </AppText>
              <AppText style={[styles.nutritionLockedCta, { color: theme.accent }]}>
                Ver Premium →
              </AppText>
            </View>
          )}
        </TouchableOpacity>
      )}

      {/* MODO PROFESIONAL — GATED */}
      {modoProDesbloqueado ? (
        <>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => setModoProfesional(!modoProfesional)}
            style={[
              styles.proToggle,
              modoProfesional && styles.proToggleActive,
            ]}
          >
            <MaterialCommunityIcons
              name="briefcase-outline"
              size={16}
              color={theme.accent}
            />
            <AppText style={styles.proToggleText}>
              {modoProfesional ? 'Modo profesional activo' : 'Activar modo profesional'}
            </AppText>
            <MaterialCommunityIcons
              name={modoProfesional ? 'chevron-up' : 'chevron-down'}
              size={18}
              color={theme.accent}
            />
          </TouchableOpacity>

          {modoProfesional && (
            <View style={styles.proContent}>
              <View style={styles.proRow}>
                <AppText style={styles.proLabel}>Merma (desperdicio)</AppText>
                <View style={styles.proOptions}>
                  {[0, 10, 15, 20].map((m) => {
                    const activo = mermaPorcentaje === m;
                    return (
                      <TouchableOpacity
                        key={m}
                        activeOpacity={0.8}
                        onPress={() => setMermaPorcentaje(m)}
                        style={[
                          styles.proOption,
                          activo && {
                            backgroundColor: theme.accent,
                            borderColor: theme.accent,
                          },
                        ]}
                      >
                        <AppText
                          style={[
                            styles.proOptionText,
                            { color: activo ? theme.primaryText : theme.text },
                          ]}
                        >
                          {m}%
                        </AppText>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>

              <View style={styles.proRow}>
                <AppText style={styles.proLabel}>Multiplicador de precio</AppText>
                <View style={styles.proOptions}>
                  {[2, 3, 4].map((m) => {
                    const activo = multiplicadorPrecio === m;
                    return (
                      <TouchableOpacity
                        key={m}
                        activeOpacity={0.8}
                        onPress={() => setMultiplicadorPrecio(m)}
                        style={[
                          styles.proOption,
                          activo && {
                            backgroundColor: theme.accent,
                            borderColor: theme.accent,
                          },
                        ]}
                      >
                        <AppText
                          style={[
                            styles.proOptionText,
                            { color: activo ? theme.primaryText : theme.text },
                          ]}
                        >
                          {m}x
                        </AppText>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>

              <View style={styles.proResults}>
                <ProRow
                  label="Costo total (sin merma)"
                  value={formatearPrecio(costeoProfesional.costoTotal)}
                  styles={styles}
                />
                <ProRow
                  label={`Costo con merma (${mermaPorcentaje}%)`}
                  value={formatearPrecio(costeoProfesional.costoConMerma)}
                  styles={styles}
                />
                <ProRow
                  label="Costo por porción"
                  value={formatearPrecio(costeoProfesional.costoPorPorcionConMerma)}
                  styles={styles}
                />
                <ProRow
                  label={`Precio venta / porción (${multiplicadorPrecio}x)`}
                  value={formatearPrecio(costeoProfesional.precioVentaPorPorcion)}
                  highlight
                  styles={styles}
                />
                <ProRow
                  label="Precio venta total"
                  value={formatearPrecio(costeoProfesional.precioVentaTotal)}
                  highlight
                  styles={styles}
                />
                <ProRow
                  label="Margen total"
                  value={formatearPrecio(costeoProfesional.margenTotal)}
                  success
                  styles={styles}
                />
                <ProRow
                  label="Margen %"
                  value={`${costeoProfesional.margenPorcentaje.toFixed(1)}%`}
                  success
                  styles={styles}
                />
              </View>
            </View>
          )}
        </>
      ) : (
        <TouchableOpacity
          activeOpacity={0.86}
          style={styles.proLockedCard}
          onPress={() => router.push('/premium')}
        >
          <View style={styles.proLockedIcon}>
            <MaterialCommunityIcons name="lock" size={18} color={theme.accent} />
          </View>
          <View style={{ flex: 1 }}>
            <AppText style={styles.proLockedTitle}>Modo profesional</AppText>
            <AppText style={styles.proLockedSub}>
              Merma, multiplicador de precio y porciones para catering.
            </AppText>
          </View>
          <View style={styles.proLockedBadge}>
            <MaterialCommunityIcons name="crown" size={10} color={theme.primaryText} />
            <AppText style={styles.proLockedBadgeText}>PREMIUM</AppText>
          </View>
        </TouchableOpacity>
      )}

      {/* Desglose */}
      <AppCard style={styles.sectionCard}>
        <AppSectionHeader
          title="Desglose de costos"
          iconName="cash-multiple"
          subtitle={`Costo estimado para ${porcionesSeleccionadas} ${
            porcionesSeleccionadas === 1 ? 'porción' : 'porciones'
          }`}
        />
        <CostBreakdown
          desglose={desgloseEscalado}
          costoTotal={costoTotalEscalado}
          styles={styles}
        />
      </AppCard>

      {/* Chef intro */}
      {receta.chefInicio && (
        <View style={styles.chefIntroCard}>
          <View style={styles.chefIntroTop}>
            <View style={styles.chefAvatar}>
              <MaterialCommunityIcons name="chef-hat" size={27} color={theme.accent} />
            </View>
            <View style={styles.chefIntroIdentity}>
              <AppText style={styles.chefEyebrow}>CHEF LUNA</AppText>
              <AppText style={styles.chefIntroTitle}>Antes de comenzar</AppText>
            </View>
          </View>
          <AppText style={styles.chefIntroText}>{receta.chefInicio}</AppText>
        </View>
      )}

      {/* Readiness */}
      <View style={[styles.readinessCard, listaParaCocinar && styles.readinessCardReady]}>
        <View style={styles.readinessTop}>
          <View>
            <AppText style={styles.readinessEyebrow}>ESTADO DE TU DESPENSA</AppText>
            <AppText style={styles.readinessTitle}>
              {listaParaCocinar
                ? 'Puedes cocinarla ahora'
                : faltantes.length === 1
                  ? 'Estás a un ingrediente'
                  : `Te faltan ${faltantes.length} ingredientes`}
            </AppText>
          </View>
          <View
            style={[
              styles.readinessPercent,
              listaParaCocinar && styles.readinessPercentReady,
            ]}
          >
            <AppText
              style={[
                styles.readinessPercentText,
                listaParaCocinar && styles.readinessPercentTextReady,
              ]}
            >
              {porcentajeDisponible}%
            </AppText>
          </View>
        </View>
        <AppText style={styles.readinessText}>
          Tienes {ingredientesDisponibles} de {totalIngredientesClave} ingredientes clave.
        </AppText>
        <AppText style={styles.readinessText}>
          Comprueba que las cantidades te alcancen. Se asume que tienes agua y sal.
        </AppText>
        <View style={styles.readinessTrack}>
          <View style={[styles.readinessFill, { width: `${porcentajeDisponible}%` }]} />
        </View>
      </View>

      {/* Chef decision */}
      <View style={styles.decisionCard}>
        <AppSectionHeader
          title="Por qué esta receta"
          iconName="chef-hat"
          subtitle="Chef Luna analizó tu despensa, costo y tiempo."
        />
        <ChefReasonsList
          razones={razonesChef}
          modo={modoActual}
          ingredienteFaltante={ingredienteFaltante}
          styles={styles}
        />
      </View>

      {/* Ingredientes */}
      <AppCard style={styles.sectionCard}>
        <AppSectionHeader
          title="Lo que necesitas"
          iconName="basket-outline"
          subtitle={`${ingredientesEscalados.length} ingredientes para ${porcionesSeleccionadas} ${
            porcionesSeleccionadas === 1 ? 'porción' : 'porciones'
          }`}
        />
        <IngredientsGrid ingredientes={ingredientesEscalados} styles={styles} />

        {/* 🛒 COMPARTIR LISTA / PDF */}
        {/* 🛒 COMPARTIR LISTA / PDF */}
<View style={styles.shareRow}>
  <TouchableOpacity
    activeOpacity={0.86}
    style={[
      styles.shareBtn,
      { backgroundColor: theme.iconBg, borderColor: theme.cardBorder },
    ]}
    onPress={compartirLista}
  >
    <MaterialCommunityIcons
      name="share-variant"
      size={16}
      color={theme.accent}
    />
    <AppText style={[styles.shareBtnText, { color: theme.text }]}>
      Compartir
    </AppText>
  </TouchableOpacity>

  <TouchableOpacity
    activeOpacity={0.86}
    style={[
      styles.shareBtn,
      { backgroundColor: theme.iconBg, borderColor: theme.cardBorder },
    ]}
    onPress={exportarPdfReceta}
  >
    <MaterialCommunityIcons
      name={efectivoPremium ? 'file-pdf-box' : 'lock'}
      size={16}
      color={efectivoPremium ? theme.accent : theme.textMuted}
    />
    <AppText style={[styles.shareBtnText, { color: efectivoPremium ? theme.text : theme.textMuted }]}>
      PDF compras
    </AppText>
  </TouchableOpacity>

  <TouchableOpacity
    activeOpacity={0.86}
    style={[
      styles.shareBtn,
      {
        backgroundColor: theme.accent,
        borderColor: theme.accent,
      },
    ]}
    onPress={exportarPdfCompleto}
  >
    <MaterialCommunityIcons
      name={efectivoPremium ? 'book-open-page-variant' : 'lock'}
      size={16}
      color={theme.primaryText}
    />
    <AppText style={[styles.shareBtnText, { color: theme.primaryText }]}>
      PDF receta
    </AppText>
  </TouchableOpacity>
</View>

        <AppButton style={styles.missingAction} onPress={irACompras}>
          {recetaEnCarrito
            ? 'Ver mis compras'
            : faltantes.length === 1
              ? 'Comprar lo que me falta'
              : 'Agregar faltantes a compras'}
        </AppButton>
      </AppCard>

      {/* Faltantes */}
      {faltantes.length > 0 && (
        <AppCard style={styles.missingCard}>
          <AppSectionHeader
            title={faltantes.length === 1 ? 'Casi puedes cocinar' : 'Lo que te falta'}
            iconName="cart-outline"
            subtitle={
              faltantes.length === 1
                ? 'Solo falta un ingrediente para completar esta receta.'
                : `Necesitas ${faltantes.length} ingredientes más.`
            }
          />
          <MissingIngredientsGrid
            faltantes={faltantes}
            recetaIngredientes={ingredientesEscalados}
            styles={styles}
          />
        </AppCard>
      )}

      {/* Despensa */}
      <AppCard style={styles.sectionCard}>
        <AppSectionHeader
          title="¿Estás listo para cocinar?"
          iconName="fire"
          subtitle="Chef Luna comparó esta receta con tu despensa."
        />
        <View style={styles.inventoryBox}>
          <View style={styles.inventoryTop}>
            <AppText style={styles.inventoryEyebrow}>DISPONIBILIDAD</AppText>
            <AppText style={styles.inventoryPercent}>{porcentajeDisponible}%</AppText>
          </View>
          <AppText style={styles.inventoryTitle}>
            {listaParaCocinar
              ? 'Tienes todo lo necesario'
              : faltantes.length === 1
                ? 'Solo falta una cosa'
                : 'Tu despensa está cerca'}
          </AppText>
          <AppText style={styles.inventoryText}>
            {ingredientesDisponibles} de {totalIngredientesClave} ingredientes clave disponibles
          </AppText>
        </View>
        <PantryProgressCard
          disponibles={ingredientesDisponibles}
          total={totalIngredientesClave}
          faltantes={faltantes}
        />
      </AppCard>

      {/* Notas */}
      <View style={styles.notesSection}>
        <View style={styles.notesHeader}>
          <AppText style={styles.sectionEyebrow}>CONOCIMIENTO CHEF LUNA</AppText>
          <AppText style={styles.sectionTitle}>Antes de encender la estufa</AppText>
          <AppText style={styles.sectionDescription}>
            Consejos que pueden hacer la diferencia entre una receta buena y una gran receta.
          </AppText>
        </View>

        {receta.tip && (
          <View style={styles.tipChef}>
            <View style={styles.tipHeader}>
              <View style={styles.tipIconChef}>
                <MaterialCommunityIcons
                  name="lightbulb-outline"
                  size={21}
                  color={theme.accent}
                />
              </View>
              <View>
                <AppText style={styles.tipEyebrow}>CONSEJO CHEF LUNA</AppText>
                <AppText style={styles.tipTitle}>Un detalle que ayuda</AppText>
              </View>
            </View>
            <AppText style={styles.tipText}>{receta.tip}</AppText>
          </View>
        )}

        {receta.ahorro && (
          <View style={styles.tipSave}>
            <View style={styles.tipHeader}>
              <View style={styles.tipIconSave}>
                <MaterialCommunityIcons
                  name="piggy-bank-outline"
                  size={21}
                  color={theme.success}
                />
              </View>
              <View>
                <AppText style={styles.tipEyebrowSave}>AHORRO</AppText>
                <AppText style={styles.tipTitle}>Cuida tu compra</AppText>
              </View>
            </View>
            <AppText style={styles.tipText}>{receta.ahorro}</AppText>
          </View>
        )}

        {receta.errorComun && (
          <View style={styles.tipWarning}>
            <View style={styles.tipHeader}>
              <View style={styles.tipIconWarning}>
                <MaterialCommunityIcons
                  name="alert-outline"
                  size={21}
                  color={theme.danger}
                />
              </View>
              <View>
                <AppText style={styles.tipEyebrowWarning}>ERROR COMÚN</AppText>
                <AppText style={styles.tipTitle}>Ojo con esto</AppText>
              </View>
            </View>
            <AppText style={styles.tipText}>{receta.errorComun}</AppText>
          </View>
        )}
      </View>

      {/* CTA final */}
      <View style={styles.finalCard}>
        <View style={styles.finalIcon}>
          <MaterialCommunityIcons name="chef-hat" size={26} color={theme.accent} />
        </View>
        <AppText style={styles.finalEyebrow}>TODO LISTO</AppText>
        <AppText style={styles.finalTitle}>Ahora sí, vamos a cocinar</AppText>
        <AppText style={styles.finalText}>
          Chef Luna te acompañará paso a paso durante la preparación.
        </AppText>
        <TouchableOpacity
          activeOpacity={0.86}
          style={styles.cookButton}
          onPress={comenzarCocina}
        >
          <MaterialCommunityIcons name="fire" size={20} color={theme.primaryText} />
          <AppText style={styles.cookButtonText}>Empezar a cocinar</AppText>
          <MaterialCommunityIcons
            name="arrow-right"
            size={19}
            color={theme.primaryText}
          />
        </TouchableOpacity>
      </View>
    </Screen>
  );
}

// ======================================================
// ESTILOS
// ======================================================

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    container: { paddingBottom: 140, backgroundColor: theme.background },

    portionsCard: { marginTop: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: theme.card, borderRadius: 18, borderWidth: 1, borderColor: theme.cardBorder, padding: 14, gap: 12 },
    portionsLeft: { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 },
    portionsIcon: { width: 40, height: 40, borderRadius: 12, backgroundColor: theme.inputBg, alignItems: 'center', justifyContent: 'center' },
    portionsEyebrow: { color: theme.accent, fontSize: 8, fontWeight: '900', letterSpacing: 1.4 },
    portionsTitle: { color: theme.text, fontSize: 15, fontWeight: '900', marginTop: 2 },
    portionsLimitHint: { color: theme.accent, fontSize: 10, fontWeight: '800', marginTop: 3, letterSpacing: 0.3 },
    portionsControls: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    portionsButton: { width: 34, height: 34, borderRadius: 11, backgroundColor: theme.card, borderWidth: 1, borderColor: theme.cardBorder, alignItems: 'center', justifyContent: 'center' },
    portionsButtonDisabled: { opacity: 0.4 },
    portionsValue: { color: theme.accent, fontSize: 18, fontWeight: '900', minWidth: 40, textAlign: 'center' },

    quickPortionsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10, paddingHorizontal: 2 },
    quickPortionPill: { minWidth: 46, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 999, borderWidth: 1, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 4 },
    quickPortionText: { fontSize: 13, fontWeight: '900' },
    quickPortionBase: { fontSize: 8, fontWeight: '800', letterSpacing: 0.5, marginLeft: 2 },

    // 🥗 Nutrición
    nutritionCard: {
      marginTop: 14,
      borderRadius: 18,
      borderWidth: 1,
      padding: 14,
    },
    nutritionHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12,
    },
    nutritionTitle: { fontSize: 14, fontWeight: '900' },
    nutritionBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 3,
      paddingHorizontal: 7,
      paddingVertical: 4,
      borderRadius: 7,
    },
    nutritionBadgeText: {
      fontSize: 8,
      fontWeight: '900',
      letterSpacing: 0.5,
    },
    nutritionGrid: {
      flexDirection: 'row',
      gap: 8,
    },
    nutritionObjetivo: {
      marginTop: 12,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      paddingHorizontal: 10,
      paddingVertical: 8,
      borderRadius: 10,
      borderWidth: 1,
    },
    nutritionObjetivoText: {
      fontSize: 11,
      fontWeight: '900',
      flex: 1,
    },
    nutritionLocked: {
      marginTop: 12,
      paddingTop: 12,
      borderTopWidth: 1,
      borderTopColor: theme.divider,
      gap: 4,
    },
    nutritionLockedText: {
      fontSize: 11,
      fontWeight: '700',
      lineHeight: 16,
    },
    nutritionLockedCta: {
      fontSize: 12,
      fontWeight: '900',
    },

    proToggle: { marginTop: 14, flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 12, paddingHorizontal: 16, borderRadius: 14, borderWidth: 1, borderColor: theme.cardBorder, backgroundColor: theme.card },
    proToggleActive: { borderColor: theme.accent, backgroundColor: theme.iconBg },
    proToggleText: { color: theme.accent, fontSize: 12, fontWeight: '900', letterSpacing: 0.5, flex: 1 },
    proContent: { marginTop: 12, padding: 16, borderRadius: 18, backgroundColor: theme.inputBg, borderWidth: 1, borderColor: theme.cardBorder, gap: 14 },
    proRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
    proLabel: { color: theme.text, fontSize: 13, fontWeight: '800', flex: 1 },
    proOptions: { flexDirection: 'row', gap: 6 },
    proOption: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: 999, borderWidth: 1, borderColor: theme.cardBorder, backgroundColor: theme.card },
    proOptionText: { fontSize: 12, fontWeight: '900' },
    proResults: { marginTop: 6, paddingTop: 14, borderTopWidth: 1, borderTopColor: theme.divider, gap: 8 },
    proResultRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 4 },
    proResultLabel: { color: theme.textMuted, fontSize: 12, fontWeight: '700', flex: 1, paddingRight: 8 },
    proResultValue: { color: theme.text, fontSize: 13, fontWeight: '900' },
    proResultValueHighlight: { color: theme.accent, fontSize: 14 },
    proResultValueSuccess: { color: theme.success, fontSize: 14 },

    proLockedCard: {
      marginTop: 14,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      padding: 14,
      borderRadius: 16,
      borderWidth: 1.5,
      borderColor: theme.accent,
      backgroundColor: theme.iconBg,
    },
    proLockedIcon: {
      width: 40,
      height: 40,
      borderRadius: 12,
      backgroundColor: theme.card,
      borderWidth: 1,
      borderColor: theme.accent,
      alignItems: 'center',
      justifyContent: 'center',
    },
    proLockedTitle: { color: theme.text, fontSize: 14, fontWeight: '900' },
    proLockedSub: { color: theme.textMuted, fontSize: 11, fontWeight: '700', marginTop: 2, lineHeight: 16 },
    proLockedBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 3,
      paddingHorizontal: 7,
      paddingVertical: 4,
      borderRadius: 7,
      backgroundColor: theme.accent,
    },
    proLockedBadgeText: {
      color: theme.primaryText,
      fontSize: 8,
      fontWeight: '900',
      letterSpacing: 0.5,
    },

    recipeStats: { marginTop: 14, flexDirection: 'row', alignItems: 'center', backgroundColor: theme.card, borderRadius: 18, borderWidth: 1, borderColor: theme.cardBorder, paddingVertical: 14 },
    recipeStat: { flex: 1, alignItems: 'center', gap: 4 },
    recipeStatDivider: { width: 1, height: 38, backgroundColor: theme.divider },
    recipeStatLabel: { color: theme.textMuted, fontSize: 7, fontWeight: '900', letterSpacing: 1.1 },
    recipeStatValue: { color: theme.text, fontSize: 14, fontWeight: '900' },
    recipeStatValueAccent: { color: theme.accent, fontSize: 14, fontWeight: '900' },

    regionBar: { marginTop: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: theme.card, borderRadius: 17, borderWidth: 1, borderColor: theme.cardBorder, padding: 13 },
    regionLeft: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8 },
    regionEyebrow: { color: theme.textMuted, fontSize: 7, fontWeight: '900', letterSpacing: 1 },
    regionName: { color: theme.text, fontSize: 12, fontWeight: '900', marginTop: 1 },
    costPerServing: { alignItems: 'flex-end' },
    costPerServingValue: { color: theme.success, fontSize: 14, fontWeight: '900' },
    costPerServingLabel: { color: theme.textMuted, fontSize: 6, fontWeight: '900', letterSpacing: 1, marginTop: 1 },

    breakdownRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: theme.divider, gap: 12 },
    breakdownLabel: { color: theme.text, fontSize: 14, flex: 1 },
    breakdownValue: { color: theme.success, fontSize: 14, fontWeight: '900' },
    breakdownTotalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 18 },
    breakdownTotalLabel: { color: theme.text, fontSize: 16, fontWeight: '900' },
    breakdownTotalValue: { color: theme.accent, fontSize: 18, fontWeight: '900' },

    chefIntroCard: { marginTop: Spacing.lg, backgroundColor: theme.card, borderRadius: 24, borderWidth: 1, borderColor: theme.cardBorder, padding: 20 },
    chefIntroTop: { flexDirection: 'row', alignItems: 'center' },
    chefAvatar: { width: 50, height: 50, borderRadius: 17, backgroundColor: theme.inputBg, borderWidth: 1, borderColor: theme.cardBorder, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
    chefIntroIdentity: { flex: 1 },
    chefEyebrow: { color: theme.accent, fontSize: 9, fontWeight: '900', letterSpacing: 1.5 },
    chefIntroTitle: { color: theme.text, fontSize: 18, fontWeight: '900', marginTop: 2 },
    chefIntroText: { color: theme.textMuted, fontSize: 15, lineHeight: 23, marginTop: 16 },

    readinessCard: { marginTop: Spacing.lg, backgroundColor: theme.card, borderRadius: 23, borderWidth: 1, borderColor: theme.cardBorder, padding: 18 },
    readinessCardReady: { backgroundColor: theme.card, borderColor: theme.success },
    readinessTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
    readinessEyebrow: { color: theme.accent, fontSize: 8, fontWeight: '900', letterSpacing: 1.4 },
    readinessTitle: { color: theme.text, fontSize: 19, fontWeight: '900', marginTop: 4 },
    readinessText: { color: theme.textMuted, fontSize: 12, marginTop: 12 },
    readinessPercent: { minWidth: 57, height: 45, paddingHorizontal: 9, borderRadius: 15, backgroundColor: theme.inputBg, alignItems: 'center', justifyContent: 'center' },
    readinessPercentReady: { backgroundColor: theme.success + '33' },
    readinessPercentText: { color: theme.accent, fontSize: 17, fontWeight: '900' },
    readinessPercentTextReady: { color: theme.success },
    readinessTrack: { height: 8, backgroundColor: theme.divider, borderRadius: 999, overflow: 'hidden', marginTop: 14 },
    readinessFill: { height: '100%', backgroundColor: theme.success, borderRadius: 999 },

    decisionCard: { marginTop: Spacing.lg, backgroundColor: theme.card, borderRadius: 24, borderWidth: 1, borderColor: theme.cardBorder, padding: 18 },
    reasonsList: { gap: 10, marginTop: 14 },
    reasonItem: { flexDirection: 'row', alignItems: 'flex-start' },
    reasonDot: { width: 7, height: 7, borderRadius: 99, backgroundColor: theme.accent, marginTop: 8, marginRight: 9 },
    reasonText: { flex: 1, color: theme.text, fontSize: 14, lineHeight: 21 },
    opportunityBox: { marginTop: Spacing.md, backgroundColor: theme.card, borderWidth: 1, borderColor: theme.success, borderRadius: Radius.lg, padding: 16 },
    opportunityEyebrow: { color: theme.success, fontSize: 8, fontWeight: '900', letterSpacing: 1.5 },
    opportunityTitle: { color: theme.text, fontSize: 18, fontWeight: '900', marginTop: 4 },
    opportunityIngredient: { color: theme.success, fontSize: 20, fontWeight: '900', marginTop: 8 },
    opportunityText: { color: theme.textMuted, fontSize: 12, lineHeight: 18, marginTop: 4 },

    sectionCard: { marginTop: Spacing.lg, backgroundColor: theme.card, borderColor: theme.cardBorder },
    ingredientsGrid: { marginTop: Spacing.md, gap: Spacing.sm },
    missingCard: { marginTop: Spacing.lg, backgroundColor: theme.card, borderColor: theme.accent, borderWidth: 1 },
    inventoryBox: { marginTop: Spacing.md, backgroundColor: theme.inputBg, borderRadius: Radius.lg, padding: Spacing.md, borderWidth: 1, borderColor: theme.cardBorder },
    inventoryTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    inventoryEyebrow: { color: theme.accent, fontSize: 8, fontWeight: '900', letterSpacing: 1.4 },
    inventoryPercent: { color: theme.accent, fontSize: 18, fontWeight: '900' },
    inventoryTitle: { color: theme.text, fontWeight: '900', fontSize: 17, marginTop: 8 },
    inventoryText: { marginTop: 5, color: theme.textMuted, fontSize: 13, lineHeight: 19 },

    notesSection: { marginTop: 30 },
    notesHeader: { marginBottom: 15 },
    sectionEyebrow: { color: theme.accent, fontSize: 9, fontWeight: '900', letterSpacing: 1.6 },
    sectionTitle: { color: theme.text, fontSize: 22, fontWeight: '900', marginTop: 3 },
    sectionDescription: { color: theme.textMuted, fontSize: 12, lineHeight: 19, marginTop: 6 },
    tipChef: { backgroundColor: theme.card, borderWidth: 1, borderColor: theme.cardBorder, borderRadius: 21, padding: 17, marginBottom: 11 },
    tipSave: { backgroundColor: theme.card, borderWidth: 1, borderColor: theme.success, borderRadius: 21, padding: 17, marginBottom: 11 },
    tipWarning: { backgroundColor: theme.card, borderWidth: 1, borderColor: theme.danger, borderRadius: 21, padding: 17, marginBottom: 11 },
    tipHeader: { flexDirection: 'row', alignItems: 'center', gap: 11 },
    tipIconChef: { width: 42, height: 42, borderRadius: 14, backgroundColor: theme.inputBg, alignItems: 'center', justifyContent: 'center' },
    tipIconSave: { width: 42, height: 42, borderRadius: 14, backgroundColor: theme.success + '33', alignItems: 'center', justifyContent: 'center' },
    tipIconWarning: { width: 42, height: 42, borderRadius: 14, backgroundColor: theme.danger + '33', alignItems: 'center', justifyContent: 'center' },
    tipEyebrow: { color: theme.accent, fontSize: 7, fontWeight: '900', letterSpacing: 1.3 },
    tipEyebrowSave: { color: theme.success, fontSize: 7, fontWeight: '900', letterSpacing: 1.3 },
    tipEyebrowWarning: { color: theme.danger, fontSize: 7, fontWeight: '900', letterSpacing: 1.3 },
    tipTitle: { color: theme.text, fontSize: 15, fontWeight: '900', marginTop: 2 },
    tipText: { color: theme.textMuted, fontSize: 14, lineHeight: 21, marginTop: 13 },

    finalCard: { marginTop: 30, backgroundColor: theme.card, borderRadius: 26, borderWidth: 1, borderColor: theme.cardBorder, padding: 22, alignItems: 'center' },
    finalIcon: { width: 58, height: 58, borderRadius: 19, backgroundColor: theme.inputBg, alignItems: 'center', justifyContent: 'center' },
    finalEyebrow: { color: theme.accent, fontSize: 8, fontWeight: '900', letterSpacing: 1.5, marginTop: 15 },
    finalTitle: { color: theme.text, fontSize: 22, fontWeight: '900', textAlign: 'center', marginTop: 5 },
    finalText: { color: theme.textMuted, fontSize: 13, lineHeight: 20, textAlign: 'center', marginTop: 7 },
    cookButton: { width: '100%', minHeight: 52, marginTop: 20, borderRadius: 17, backgroundColor: theme.accent, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9 },
    cookButtonText: { color: theme.primaryText, fontSize: 13, fontWeight: '900' },

    notFoundCard: { marginTop: 60, backgroundColor: theme.card, borderRadius: 27, borderWidth: 1, borderColor: theme.cardBorder, padding: 28, alignItems: 'center' },
    notFoundIcon: { width: 76, height: 76, borderRadius: 24, backgroundColor: theme.inputBg, alignItems: 'center', justifyContent: 'center' },
    notFoundEyebrow: { color: theme.accent, fontSize: 8, fontWeight: '900', letterSpacing: 1.5, marginTop: 17 },
    notFoundTitle: { color: theme.text, fontSize: 22, fontWeight: '900', marginTop: 5 },
    notFoundText: { color: theme.textMuted, fontSize: 13, lineHeight: 20, textAlign: 'center', marginTop: 8 },
    notFoundButton: { marginTop: 20, minHeight: 48, paddingHorizontal: 18, borderRadius: 16, backgroundColor: theme.accent, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
    notFoundButtonText: { color: theme.primaryText, fontSize: 12, fontWeight: '900' },

    missingAction: { marginTop: 16 },

    // 🛒 Compartir lista / PDF
   shareRow: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  gap: 8,
  marginTop: 14,
},

shareBtn: {
  flex: 1,
  minWidth: 95,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 5,
  minHeight: 44,
  borderRadius: 14,
  borderWidth: 1,
  paddingHorizontal: 7,
},

shareBtnText: {
  fontSize: 11,
  fontWeight: '900',
},
  });