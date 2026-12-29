// app/carrito.tsx
import React, { useMemo, useState } from 'react';
import {
  Alert,
  ScrollView,
  Share,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { formatearTiempo } from '@/data/recetas';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { RECETAS, formatearPrecio } from '@/data/recetas';
import {
  calcularResumenCompra,
  crearListaCompra,
} from '@/services/compra.service';
import { useCiudad } from '@/hooks/use-ciudad';
import { CATALOGO_INGREDIENTES } from '@/data/catalogo-ingredientes';

import { useIngredientes } from '@/context/IngredientesContext';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import { useLogros } from '@/context/LogrosContext';

import { AppText } from '@/components/ui/AppText';
import { AppButton } from '@/components/ui/AppButton';
import { IngredientIcon } from '@/components/ingredients/IngredientIcon';

import { Spacing } from '@/constants/theme';

// ======================================================
// CONFIGURACIÓN
// ======================================================

const CATEGORIAS_CONFIG: Record<string, { titulo: string; icon: any }> = {
  frutas: { titulo: 'Frutas', icon: 'food-apple' },
  verduras: { titulo: 'Verduras', icon: 'leaf' },
  proteinas: { titulo: 'Carnes y Proteínas', icon: 'food-steak' },
  carnes: { titulo: 'Carnes', icon: 'food-steak' },
  lacteos: { titulo: 'Lácteos', icon: 'cup' },
  despensa: { titulo: 'Despensa', icon: 'food-canned' },
  condimentos: { titulo: 'Condimentos', icon: 'shaker-outline' },
  chiles: { titulo: 'Chiles', icon: 'chili-hot' },
  chiles_secos: { titulo: 'Chiles secos', icon: 'chili-hot' },
  bebidas: { titulo: 'Bebidas', icon: 'bottle-soda' },
  panaderia: { titulo: 'Panadería', icon: 'bread-slice' },
  otros: { titulo: 'Otros', icon: 'basket' },
};

// 🛒 ORDEN DE SUPERMERCADO: frutas → verduras → carnes → lácteos → ...
// Los que no estén aquí van al final (999)
const ORDEN_CATEGORIAS = [
  'frutas',
  'verduras',
  'proteinas',
  'carnes',
  'lacteos',
  'panaderia',
  'despensa',
  'chiles',
  'chiles_secos',
  'condimentos',
  'bebidas',
  'otros',
];

function formatearUnidad(unidad: string, cantidad: number): string {
  if (cantidad === 1) return unidad;
  switch (unidad) {
    case 'pieza':
      return 'piezas';
    case 'porcion':
      return 'porciones';
    case 'unidad':
      return 'unidades';
    default:
      return unidad;
  }
}

export default function CarritoScreen() {
  const insets = useSafeAreaInsets();

  const {
    ingredientes: despensa,
    carrito,
    porcionesCarrito,
    confirmarCompra,
    presupuesto,
    comprados,
    toggleComprado,
    limpiarComprados,
    agregarIngrediente,
    quitarDelCarrito,
    vaciarCarrito,
  } = useIngredientes();

  const { regionId } = useCiudad();
  const { colors: theme } = useTheme();
  const { registrarUsoCarrito } = useLogros();
  const styles = useMemo(() => createStyles(theme), [theme]);

  // 🆕 Búsqueda
  const [busqueda, setBusqueda] = useState('');
  // 🆕 Categorías colapsadas
  const [colapsadas, setColapsadas] = useState<Record<string, boolean>>({});

  const handleVolver = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)/perfil');
    }
  };

  const handleQuitarReceta = (id: string) => {
    quitarDelCarrito(id);
    if (carrito.length <= 1) {
      limpiarComprados();
    }
  };

  const handleVaciarCarrito = () => {
    Alert.alert(
      '¿Vaciar carrito?',
      `Se quitarán ${carrito.length} ${
        carrito.length === 1 ? 'receta' : 'recetas'
      } del carrito.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Vaciar',
          style: 'destructive',
          onPress: () => {
            vaciarCarrito();
          },
        },
      ],
    );
  };

  const handleConfirmarCompra = async () => {
    confirmarCompra();
    await registrarUsoCarrito();
  };

   const recetasCarrito = useMemo(() => {
    const idsUnicos = new Set(carrito);
    return RECETAS.filter((receta) => idsUnicos.has(receta.id)).map((receta) => {
      const target = porcionesCarrito[receta.id];
      const base = receta.porciones;
      if (
        typeof target === 'number' && target > 0 &&
        typeof base === 'number' && base > 0 &&
        target !== base
      ) {
        const factor = target / base;
        return {
          ...receta,
          porciones: target,
          ingredientes: receta.ingredientes.map((ing) => ({
            ...ing,
            cantidad: ing.cantidad * factor,
          })),
        };
      }
      return receta;
    });
  }, [carrito, porcionesCarrito]);

  const ingredientes = useMemo(
    () => crearListaCompra(recetasCarrito, despensa, regionId),
    [recetasCarrito, despensa, regionId],
  );

  // 🆕 Filtro de búsqueda
  const ingredientesFiltrados = useMemo(() => {
    const q = busqueda.toLowerCase().trim();
    if (!q) return ingredientes;
    return ingredientes.filter(
      (ing) =>
        ing.nombre.toLowerCase().includes(q) ||
        ing.id.toLowerCase().includes(q),
    );
  }, [ingredientes, busqueda]);

  const resumenCompra = useMemo(
    () => calcularResumenCompra(ingredientes, regionId),
    [ingredientes, regionId],
  );

  const {
    costoUsoTotal: totalUso,
    costoCompraTotal: totalCompra,
    costoCompraParcial,
    compraCalculable,
    ingredientesSinCalculo,
  } = resumenCompra;

  const esParcial = !compraCalculable && costoCompraParcial > 0;

  const totalCompraMostrar = compraCalculable
    ? totalCompra ?? costoCompraParcial
    : esParcial
      ? costoCompraParcial
      : null;

  const totalIngredientes = ingredientes.length;

  const ingredientesComprados = ingredientes.filter((ingrediente) => {
    const clave = `${ingrediente.id}::${ingrediente.unidad
      .trim()
      .toLowerCase()}`;
    return comprados.includes(clave);
  }).length;

  const progreso =
    totalIngredientes === 0
      ? 0
      : Math.round((ingredientesComprados / totalIngredientes) * 100);

  const compraCompleta =
    totalIngredientes > 0 && ingredientesComprados === totalIngredientes;
  const yaTienesTodo = recetasCarrito.length > 0 && totalIngredientes === 0;

  // 🆕 Mapa de ingrediente → recetas que lo necesitan
  const recetasPorIngrediente = useMemo(() => {
    const mapa = new Map<string, string[]>();
    recetasCarrito.forEach((r) => {
      r.ingredientes.forEach((ri) => {
        const lista = mapa.get(ri.id) ?? [];
        if (!lista.includes(r.titulo)) lista.push(r.titulo);
        mapa.set(ri.id, lista);
      });
    });
    return mapa;
  }, [recetasCarrito]);

  const ingredientesAgrupados = useMemo(() => {
    const grupos: Record<string, typeof ingredientes> = {};

    ingredientesFiltrados.forEach((ing) => {
      const info = CATALOGO_INGREDIENTES.find((i) => i.id === ing.id);
      const categoriaKey = info?.categoria || 'otros';

      if (!grupos[categoriaKey]) {
        grupos[categoriaKey] = [];
      }
      grupos[categoriaKey].push(ing);
    });

    Object.keys(grupos).forEach((key) => {
      grupos[key].sort((a, b) => {
        const claveA = `${a.id}::${a.unidad.trim().toLowerCase()}`;
        const claveB = `${b.id}::${b.unidad.trim().toLowerCase()}`;
        const aComprado = comprados.includes(claveA);
        const bComprado = comprados.includes(claveB);

        if (aComprado === bComprado) return 0;
        return aComprado ? 1 : -1;
      });
    });

    return grupos;
  }, [ingredientesFiltrados, comprados]);

  // 🆕 Categorías ordenadas por ruta de supermercado
  const categoriasOrdenadas = useMemo(() => {
    return Object.entries(ingredientesAgrupados).sort(([a], [b]) => {
      const ia = ORDEN_CATEGORIAS.indexOf(a);
      const ib = ORDEN_CATEGORIAS.indexOf(b);
      return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
    });
  }, [ingredientesAgrupados]);

  const toggleCategoria = (key: string) => {
    setColapsadas((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // 🆕 Compartir lista
  const compartirLista = async () => {
    const lineas: string[] = [
      '🛒 Lista de compras · Chef Luna',
      `Para ${recetasCarrito.length} ${
        recetasCarrito.length === 1 ? 'receta' : 'recetas'
      }`,
      '',
    ];

    categoriasOrdenadas.forEach(([catKey, items]) => {
      const config = CATEGORIAS_CONFIG[catKey] || CATEGORIAS_CONFIG.otros;
      lineas.push(`*${config.titulo}*`);
      items.forEach((ing) => {
        const clave = `${ing.id}::${ing.unidad.trim().toLowerCase()}`;
        const comprado = comprados.includes(clave);
        const check = comprado ? '✅' : '⬜';
        lineas.push(
          `${check} ${ing.nombre} — ${ing.cantidad} ${formatearUnidad(
            ing.unidad,
            ing.cantidad,
          )}`,
        );
      });
      lineas.push('');
    });

    if (totalCompraMostrar !== null) {
      lineas.push(`💰 Total estimado: ${formatearPrecio(totalCompraMostrar)}`);
    }
    lineas.push(`💵 Presupuesto: ${formatearPrecio(presupuesto)}`);

    try {
      await Share.share({
        message: lineas.join('\n'),
        title: 'Lista de compras Chef Luna',
      });
    } catch {
      Alert.alert('No se pudo compartir', 'Intenta de nuevo.');
    }
  };

  const agregarTodoADespensa = async () => {
    if (ingredientes.length === 0) return;

    ingredientes.forEach((ing) => {
      agregarIngrediente(ing.id);
    });

    limpiarComprados();
    await registrarUsoCarrito();
    Alert.alert(
      '¡Compra agregada!',
      `Se agregaron ${ingredientes.length} ingredientes a tu despensa.`,
    );
  };

  const recetaUnica = recetasCarrito.length === 1;

  // 🆕 Color del presupuesto
  const presupuestoColor = useMemo(() => {
    if (totalCompraMostrar === null) return theme.textMuted;
    const ratio = totalCompraMostrar / Math.max(1, presupuesto);
    if (ratio <= 0.9) return theme.success;
    if (ratio <= 1) return theme.accent;
    return theme.danger;
  }, [totalCompraMostrar, presupuesto, theme]);

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[
        styles.container,
        {
          paddingTop: insets.top + 10,
          paddingBottom: insets.bottom + 120,
        },
      ]}
    >
      {/* HEADER CON BACK */}
      <View style={styles.headerBar}>
        <TouchableOpacity
          onPress={handleVolver}
          style={styles.backButton}
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel="Volver"
        >
          <MaterialCommunityIcons
            name="arrow-left"
            size={22}
            color={theme.accent}
          />
          <AppText style={styles.backText}>Volver</AppText>
        </TouchableOpacity>

        {recetasCarrito.length > 0 && (
          <View style={styles.headerActions}>
            <TouchableOpacity
              onPress={compartirLista}
              style={styles.headerActionBtn}
              hitSlop={10}
              accessibilityRole="button"
              accessibilityLabel="Compartir lista"
            >
              <MaterialCommunityIcons
                name="share-variant"
                size={16}
                color={theme.accent}
              />
              <AppText style={styles.headerActionText}>Compartir</AppText>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleVaciarCarrito}
              style={styles.clearCartButton}
              hitSlop={10}
              accessibilityRole="button"
              accessibilityLabel="Vaciar carrito"
            >
              <MaterialCommunityIcons
                name="basket-off-outline"
                size={16}
                color={theme.textMuted}
              />
              <AppText style={styles.clearCartText}>Vaciar</AppText>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* HERO */}
      <View style={styles.hero}>
        <View style={styles.heroTop}>
          <View style={styles.heroIcon}>
            <MaterialCommunityIcons
              name="cart-outline"
              size={28}
              color={theme.accent}
            />
          </View>
          <View style={styles.heroContent}>
            <AppText style={styles.eyebrow}>PLAN DE COCINA</AppText>
            <AppText style={styles.heroTitle}>Mi carrito</AppText>
          </View>
          <View style={styles.totalBadge}>
            <AppText style={styles.totalBadgeValue}>
              {recetasCarrito.length}
            </AppText>
            <AppText style={styles.totalBadgeLabel}>
              {recetasCarrito.length === 1 ? 'RECETA' : 'RECETAS'}
            </AppText>
          </View>
        </View>

        <AppText style={styles.heroDescription}>
          Revisamos tu despensa y dejamos únicamente lo que necesitas comprar.
        </AppText>

        {recetasCarrito.length > 0 && (
          <View style={styles.heroStats}>
            <View style={styles.heroStat}>
              <AppText style={styles.heroStatValue}>{totalIngredientes}</AppText>
              <AppText style={styles.heroStatLabel}>por comprar</AppText>
            </View>
            <View style={styles.heroDivider} />
            <View style={styles.heroStat}>
              <AppText style={styles.heroStatValue}>
                {ingredientesComprados}
              </AppText>
              <AppText style={styles.heroStatLabel}>comprados</AppText>
            </View>
            <View style={styles.heroDivider} />
            <View style={styles.heroStat}>
              <AppText
                style={[
                  styles.heroStatValue,
                  totalCompraMostrar !== null && { color: presupuestoColor },
                ]}
              >
                {totalCompraMostrar === null
                  ? '—'
                  : formatearPrecio(totalCompraMostrar)}
              </AppText>
              <AppText style={styles.heroStatLabel}>
                {esParcial ? 'estimado parcial' : 'estimado'}
              </AppText>
            </View>
          </View>
        )}
      </View>

      {/* EMPTY STATE */}
      {recetasCarrito.length === 0 && (
        <View style={styles.emptyState}>
          <View style={styles.emptyIcon}>
            <MaterialCommunityIcons
              name="cart-outline"
              size={40}
              color={theme.accent}
            />
          </View>
          <AppText style={styles.emptyEyebrow}>TU CARRITO ESTÁ VACÍO</AppText>
          <AppText style={styles.emptyTitle}>
            Agrega recetas que quieras preparar
          </AppText>
          <AppText style={styles.emptyText}>
            Chef Luna revisará tu despensa y te mostrará solamente lo que te
            falta.
          </AppText>
          <TouchableOpacity
            activeOpacity={0.86}
            style={styles.emptyButton}
            onPress={() => router.push('/(tabs)/explore')}
          >
            <MaterialCommunityIcons
              name="silverware-fork-knife"
              size={18}
              color={theme.primaryText}
            />
            <AppText style={styles.emptyButtonText}>Explorar recetas</AppText>
          </TouchableOpacity>
        </View>
      )}

      {recetasCarrito.length > 0 && (
        <>
          {/* RECETAS SELECCIONADAS */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View>
                <AppText style={styles.sectionEyebrow}>TU PLAN</AppText>
                <AppText style={styles.sectionTitle}>
                  Recetas seleccionadas
                </AppText>
              </View>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.recipesRow}
            >
              {recetasCarrito.map((receta) => (
                <View
                  key={receta.id}
                  style={[
                    styles.recipeCardWrap,
                    recetaUnica && styles.recipeCardWrapSingle,
                  ]}
                >
                  <TouchableOpacity
                    activeOpacity={0.84}
                    style={[
                      styles.recipeCard,
                      recetaUnica && styles.recipeCardSingle,
                    ]}
                    onPress={() =>
                      router.push({
                        pathname: '/receta/[id]',
                        params: { id: receta.id },
                      })
                    }
                  >
                    <View style={styles.recipeIcon}>
                      <MaterialCommunityIcons
                        name="chef-hat"
                        size={20}
                        color={theme.accent}
                      />
                    </View>
                    <AppText numberOfLines={2} style={styles.recipeTitle}>
                      {receta.titulo}
                    </AppText>
                    <View style={styles.recipeMetaRow}>
                      <MaterialCommunityIcons
                        name="clock-outline"
                        size={14}
                        color={theme.textMuted}
                      />
                      <AppText style={styles.recipeMeta}>
                        {formatearTiempo(receta.tiempoMinutos)}
                      </AppText>
                    </View>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.removeRecipeBtn}
                    onPress={() => handleQuitarReceta(receta.id)}
                    hitSlop={8}
                    accessibilityRole="button"
                    accessibilityLabel={`Quitar ${receta.titulo} del carrito`}
                  >
                    <MaterialCommunityIcons
                      name="close"
                      size={14}
                      color={theme.textMuted}
                    />
                  </TouchableOpacity>
                </View>
              ))}
            </ScrollView>
          </View>

          {/* YA TIENES TODO */}
          {yaTienesTodo && (
            <View style={styles.readyCard}>
              <View style={styles.readyIcon}>
                <MaterialCommunityIcons
                  name="check-circle"
                  size={28}
                  color={theme.success}
                />
              </View>
              <View style={styles.readyContent}>
                <AppText style={styles.readyEyebrow}>DESPENSA COMPLETA</AppText>
                <AppText style={styles.readyTitle}>Ya tienes todo</AppText>
                <AppText style={styles.readyText}>
                  No necesitas comprar ingredientes para preparar estas recetas.
                </AppText>
              </View>
            </View>
          )}

          {/* PROGRESO */}
          {totalIngredientes > 0 && (
            <View style={styles.progressCard}>
              <View style={styles.progressHeader}>
                <View>
                  <AppText style={styles.sectionEyebrow}>
                    PROGRESO DE COMPRA
                  </AppText>
                  <AppText style={styles.progressTitle}>
                    {compraCompleta ? 'Lista completa' : 'Vamos avanzando'}
                  </AppText>
                </View>
                <View style={styles.progressPercentBadge}>
                  <AppText style={styles.progressPercent}>{progreso}%</AppText>
                </View>
              </View>

              <View style={styles.progressTrack}>
                <View style={[styles.progressFill, { width: `${progreso}%` }]} />
              </View>

              <View style={styles.progressFooter}>
                <View style={styles.progressStatus}>
                  <MaterialCommunityIcons
                    name={compraCompleta ? 'check-circle' : 'cart-arrow-down'}
                    size={17}
                    color={compraCompleta ? theme.success : theme.accent}
                  />
                  <AppText style={styles.progressStatusText}>
                    {compraCompleta
                      ? 'Todo listo para cocinar'
                      : 'Marca lo que ya compraste'}
                  </AppText>
                </View>
                {ingredientesComprados > 0 && (
                  <TouchableOpacity
                    onPress={limpiarComprados}
                    style={styles.clearButton}
                  >
                    <MaterialCommunityIcons
                      name="restore"
                      size={15}
                      color={theme.textMuted}
                    />
                    <AppText style={styles.clearButtonText}>Reiniciar</AppText>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          )}

          {/* 🆕 BUSCADOR */}
          {totalIngredientes > 0 && (
            <View
              style={[
                styles.searchBox,
                {
                  backgroundColor: theme.inputBg,
                  borderColor: theme.cardBorder,
                },
              ]}
            >
              <MaterialCommunityIcons
                name="magnify"
                size={18}
                color={theme.textMuted}
              />
              <TextInput
                placeholder="Buscar ingrediente..."
                placeholderTextColor={theme.textMuted}
                value={busqueda}
                onChangeText={setBusqueda}
                style={[styles.searchInput, { color: theme.text }]}
                autoCorrect={false}
              />
              {busqueda.length > 0 && (
                <TouchableOpacity onPress={() => setBusqueda('')} hitSlop={8}>
                  <MaterialCommunityIcons
                    name="close-circle"
                    size={18}
                    color={theme.textMuted}
                  />
                </TouchableOpacity>
              )}
            </View>
          )}

          {/* LISTA AGRUPADA */}
          {totalIngredientes > 0 && (
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <View>
                  <AppText style={styles.sectionEyebrow}>LISTA DE SÚPER</AppText>
                  <AppText style={styles.sectionTitle}>
                    Qué necesitas comprar
                  </AppText>
                </View>
                {busqueda.trim().length > 0 && (
                  <AppText style={styles.searchResultsCount}>
                    {ingredientesFiltrados.length} de {totalIngredientes}
                  </AppText>
                )}
              </View>

              {categoriasOrdenadas.length === 0 && (
                <View style={styles.noSearchResults}>
                  <MaterialCommunityIcons
                    name="magnify-close"
                    size={32}
                    color={theme.textMuted}
                  />
                  <AppText style={styles.noSearchResultsText}>
                    No encontramos "{busqueda}"
                  </AppText>
                </View>
              )}

              {categoriasOrdenadas.map(([catKey, items]) => {
                const config =
                  CATEGORIAS_CONFIG[catKey] || CATEGORIAS_CONFIG.otros;
                const colapsada = !!colapsadas[catKey];
                const compradosEnCat = items.filter((ing) => {
                  const clave = `${ing.id}::${ing.unidad.trim().toLowerCase()}`;
                  return comprados.includes(clave);
                }).length;

                return (
                  <View key={catKey} style={styles.categoryGroup}>
                    <TouchableOpacity
                      style={styles.categoryHeader}
                      onPress={() => toggleCategoria(catKey)}
                      activeOpacity={0.7}
                    >
                      <MaterialCommunityIcons
                        name={config.icon}
                        size={18}
                        color={theme.accent}
                      />
                      <AppText style={styles.categoryTitle}>
                        {config.titulo}
                      </AppText>
                      <View style={styles.categoryCountBadge}>
                        <AppText style={styles.categoryCountText}>
                          {compradosEnCat}/{items.length}
                        </AppText>
                      </View>
                      <View style={styles.categoryLine} />
                      <MaterialCommunityIcons
                        name={colapsada ? 'chevron-down' : 'chevron-up'}
                        size={20}
                        color={theme.textMuted}
                      />
                    </TouchableOpacity>

                    {!colapsada && (
                      <View style={styles.ingredientsList}>
                        {items.map((ingrediente) => {
                          const claveCompra = `${ingrediente.id}::${ingrediente.unidad
                            .trim()
                            .toLowerCase()}`;
                          const estaComprado = comprados.includes(claveCompra);
                          const recetasQueLoNecesitan =
                            recetasPorIngrediente.get(ingrediente.id) ?? [];

                          return (
                            <TouchableOpacity
                              key={claveCompra}
                              activeOpacity={0.8}
                              onPress={() => toggleComprado(claveCompra)}
                              style={[
                                styles.ingredientCard,
                                estaComprado && styles.ingredientCardDone,
                              ]}
                            >
                              <View style={styles.ingredientLeft}>
                                <IngredientIcon
                                  id={ingrediente.id}
                                  size={42}
                                />
                                <View style={styles.ingredientContent}>
                                  <AppText
                                    numberOfLines={1}
                                    style={[
                                      styles.ingredientName,
                                      estaComprado &&
                                        styles.ingredientNameDone,
                                    ]}
                                  >
                                    {ingrediente.nombre}
                                  </AppText>
                                  <AppText style={styles.ingredientAmount}>
                                    {ingrediente.cantidad}{' '}
                                    {formatearUnidad(
                                      ingrediente.unidad,
                                      ingrediente.cantidad,
                                    )}
                                    {recetasQueLoNecesitan.length > 0 && (
                                      <AppText style={styles.ingredientRecipes}>
                                        {' '}
                                        ·{' '}
                                        {recetasQueLoNecesitan.length === 1
                                          ? recetasQueLoNecesitan[0]
                                          : `${recetasQueLoNecesitan.length} recetas`}
                                      </AppText>
                                    )}
                                  </AppText>
                                </View>
                              </View>

                              <View
                                style={[
                                  styles.checkButton,
                                  estaComprado && styles.checkButtonDone,
                                ]}
                              >
                                <MaterialCommunityIcons
                                  name={estaComprado ? 'check' : 'plus'}
                                  size={20}
                                  color={
                                    estaComprado
                                      ? theme.primaryText
                                      : theme.accent
                                  }
                                />
                              </View>
                            </TouchableOpacity>
                          );
                        })}
                      </View>
                    )}
                  </View>
                );
              })}
            </View>
          )}

          {/* RESUMEN FINAL */}
          <View style={styles.totalCard}>
            <View style={styles.totalTop}>
              <View>
                <AppText style={styles.totalEyebrow}>RESUMEN DE COMPRA</AppText>
                <AppText style={styles.totalTitle}>
                  {yaTienesTodo
                    ? 'No necesitas comprar'
                    : compraCalculable
                      ? 'Compra estimada'
                      : esParcial
                        ? 'Compra estimada parcial'
                        : 'Compra por confirmar'}
                </AppText>
              </View>
              <MaterialCommunityIcons
                name={yaTienesTodo ? 'check-circle-outline' : 'wallet-outline'}
                size={26}
                color={yaTienesTodo ? theme.success : theme.accent}
              />
            </View>

            <AppText
              style={[
                styles.totalAmount,
                totalCompraMostrar !== null && { color: presupuestoColor },
              ]}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.8}
            >
              {totalCompraMostrar === null
                ? '—'
                : `${formatearPrecio(totalCompraMostrar)}${
                    esParcial ? ' aprox.' : ''
                  }`}
            </AppText>

            <AppText style={styles.totalSubtext}>
              {yaTienesTodo
                ? 'Todo lo necesario ya está registrado en tu despensa.'
                : `Para ${recetasCarrito.length} ${
                    recetasCarrito.length === 1 ? 'receta' : 'recetas'
                  }`}
            </AppText>

            {/* 🆕 Barra visual de presupuesto */}
            {totalCompraMostrar !== null && presupuesto > 0 && (
              <View style={styles.budgetBarWrap}>
                <View style={styles.budgetBarTrack}>
                  <View
                    style={[
                      styles.budgetBarFill,
                      {
                        width: `${Math.min(
                          100,
                          (totalCompraMostrar / presupuesto) * 100,
                        )}%`,
                        backgroundColor: presupuestoColor,
                      },
                    ]}
                  />
                </View>
                <View style={styles.budgetBarLabels}>
                  <AppText style={styles.budgetBarLabel}>
                    $0
                  </AppText>
                  <AppText
                    style={[
                      styles.budgetBarLabel,
                      { color: presupuestoColor, fontWeight: '900' },
                    ]}
                  >
                    {totalCompraMostrar > presupuesto
                      ? `+${formatearPrecio(totalCompraMostrar - presupuesto)}`
                      : `-${formatearPrecio(presupuesto - totalCompraMostrar)}`}
                  </AppText>
                  <AppText style={styles.budgetBarLabel}>
                    {formatearPrecio(presupuesto)}
                  </AppText>
                </View>
              </View>
            )}

            {!compraCalculable && ingredientesSinCalculo.length > 0 && (
              <AppText style={styles.totalSubtext}>
                Sin precio de presentación:{' '}
                {ingredientesSinCalculo.slice(0, 3).join(', ')}
                {ingredientesSinCalculo.length > 3
                  ? ` y ${ingredientesSinCalculo.length - 3} más`
                  : ''}
                .
              </AppText>
            )}

            <View style={styles.totalInfoRow}>
              <View style={styles.totalInfoItem}>
                <MaterialCommunityIcons
                  name="basket-outline"
                  size={17}
                  color={theme.accent}
                />
                <AppText style={styles.totalInfoText}>
                  {Math.max(0, totalIngredientes - ingredientesComprados)}{' '}
                  pendientes
                </AppText>
              </View>
              <View style={styles.totalInfoItem}>
                <MaterialCommunityIcons
                  name="check-circle-outline"
                  size={17}
                  color={theme.success}
                />
                <AppText style={styles.totalInfoText}>
                  {ingredientesComprados} comprados
                </AppText>
              </View>
            </View>

            {!yaTienesTodo && (
              <AppText style={styles.totalSubtext}>
                Valor de lo que usarás: {formatearPrecio(totalUso)}.
              </AppText>
            )}

            <AppText style={styles.totalSubtext}>
              Presupuesto: {formatearPrecio(presupuesto)}.{' '}
              {yaTienesTodo
                ? 'No necesitas comprar nada.'
                : totalCompraMostrar === null
                  ? 'Aún no podemos compararlo correctamente.'
                  : totalCompraMostrar > presupuesto
                    ? `La compra lo supera por ${formatearPrecio(
                        totalCompraMostrar - presupuesto,
                      )}.`
                    : esParcial
                      ? 'El estimado parcial está dentro de tu presupuesto.'
                      : 'La compra está dentro de tu presupuesto.'}
            </AppText>

            {yaTienesTodo ? (
              <>
                <AppButton
                  style={styles.prepareButton}
                  onPress={() =>
                    router.push({
                      pathname: '/receta/[id]',
                      params: { id: recetasCarrito[0].id },
                    })
                  }
                >
                  {recetasCarrito.length === 1
                    ? 'Ver receta para cocinar'
                    : 'Ver primera receta'}
                </AppButton>

                <TouchableOpacity
                  activeOpacity={0.8}
                  style={styles.addAllButton}
                  onPress={handleVaciarCarrito}
                >
                  <MaterialCommunityIcons
                    name="basket-off-outline"
                    size={18}
                    color={theme.accent}
                  />
                  <AppText style={styles.addAllButtonText}>
                    Ya cociné, vaciar carrito
                  </AppText>
                </TouchableOpacity>
              </>
            ) : ingredientesComprados > 0 ? (
              <>
                <AppButton
                  style={styles.prepareButton}
                  onPress={handleConfirmarCompra}
                >
                  {`Agregar ${ingredientesComprados} ${
                    ingredientesComprados === 1 ? 'marcado' : 'marcados'
                  } a mi despensa`}
                </AppButton>

                <TouchableOpacity
                  activeOpacity={0.8}
                  style={styles.addAllButton}
                  onPress={agregarTodoADespensa}
                >
                  <MaterialCommunityIcons
                    name="basket-plus-outline"
                    size={18}
                    color={theme.accent}
                  />
                  <AppText style={styles.addAllButtonText}>
                    {`Agregar todo (${totalIngredientes}) a mi despensa`}
                  </AppText>
                </TouchableOpacity>
              </>
            ) : (
              <AppButton
                style={styles.prepareButton}
                onPress={agregarTodoADespensa}
              >
                {`Agregar todo (${totalIngredientes}) a mi despensa`}
              </AppButton>
            )}
          </View>
        </>
      )}
    </ScrollView>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    container: {
      flexGrow: 1,
      paddingHorizontal: Spacing.xl,
      backgroundColor: theme.background,
    },

    headerBar: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 14,
    },
    backButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      paddingVertical: 8,
      paddingHorizontal: 4,
    },
    backText: {
      color: theme.accent,
      fontSize: 13,
      fontWeight: '900',
    },
    headerActions: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    headerActionBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
      paddingVertical: 7,
      paddingHorizontal: 10,
      borderRadius: 999,
      backgroundColor: theme.accent + '15',
      borderWidth: 1,
      borderColor: theme.accent,
    },
    headerActionText: {
      color: theme.accent,
      fontSize: 10,
      fontWeight: '900',
    },
    clearCartButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
      paddingVertical: 7,
      paddingHorizontal: 10,
      borderRadius: 999,
      backgroundColor: theme.inputBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    clearCartText: {
      color: theme.textMuted,
      fontSize: 10,
      fontWeight: '800',
    },

    hero: {
      backgroundColor: theme.card,
      borderRadius: 28,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 22,
      shadowColor: '#000',
      shadowOpacity: 0.34,
      shadowRadius: 18,
      shadowOffset: { width: 0, height: 10 },
      elevation: 9,
    },
    heroTop: { flexDirection: 'row', alignItems: 'center' },
    heroIcon: {
      width: 54,
      height: 54,
      borderRadius: 18,
      backgroundColor: theme.inputBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 13,
    },
    heroContent: { flex: 1 },
    eyebrow: {
      color: theme.accent,
      fontSize: 10,
      fontWeight: '900',
      letterSpacing: 1.8,
    },
    heroTitle: {
      color: theme.text,
      fontSize: 28,
      fontWeight: '900',
      marginTop: 3,
    },
    heroDescription: {
      color: theme.textMuted,
      fontSize: 15,
      lineHeight: 23,
      marginTop: 18,
    },
    totalBadge: {
      minWidth: 58,
      height: 56,
      borderRadius: 17,
      backgroundColor: theme.inputBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      alignItems: 'center',
      justifyContent: 'center',
    },
    totalBadgeValue: { color: theme.accent, fontSize: 20, fontWeight: '900' },
    totalBadgeLabel: {
      color: theme.textMuted,
      fontSize: 7,
      fontWeight: '900',
      letterSpacing: 1,
    },
    heroStats: {
      flexDirection: 'row',
      marginTop: 20,
      paddingVertical: 14,
      backgroundColor: theme.inputBg,
      borderRadius: 17,
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    heroStat: { flex: 1, alignItems: 'center' },
    heroStatValue: { color: theme.accent, fontSize: 15, fontWeight: '900' },
    heroStatLabel: {
      color: theme.textMuted,
      fontSize: 8,
      fontWeight: '800',
      marginTop: 3,
      textTransform: 'uppercase',
    },
    heroDivider: { width: 1, backgroundColor: theme.cardBorder },

    section: { marginTop: 28 },
    sectionHeader: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      marginBottom: 14,
    },
    sectionEyebrow: {
      color: theme.accent,
      fontSize: 9,
      fontWeight: '900',
      letterSpacing: 1.6,
    },
    sectionTitle: {
      color: theme.text,
      fontSize: 22,
      fontWeight: '900',
      marginTop: 3,
    },
    searchResultsCount: {
      color: theme.textMuted,
      fontSize: 11,
      fontWeight: '800',
    },

    recipesRow: { gap: 10, paddingRight: 10 },
    recipeCardWrap: { position: 'relative' },
    recipeCardWrapSingle: { width: 260 },
    recipeCard: {
      width: 165,
      minHeight: 120,
      backgroundColor: theme.card,
      borderRadius: 19,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 14,
    },
    recipeCardSingle: {
      width: 260,
      minHeight: 135,
    },
    recipeIcon: {
      width: 38,
      height: 38,
      borderRadius: 13,
      backgroundColor: theme.inputBg,
      alignItems: 'center',
      justifyContent: 'center',
    },
    recipeTitle: {
      color: theme.text,
      fontSize: 14,
      lineHeight: 19,
      fontWeight: '900',
      marginTop: 11,
    },
    recipeMetaRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
      marginTop: 8,
    },
    recipeMeta: { color: theme.textMuted, fontSize: 10, fontWeight: '700' },

    removeRecipeBtn: {
      position: 'absolute',
      top: 6,
      right: 6,
      width: 26,
      height: 26,
      borderRadius: 13,
      backgroundColor: theme.inputBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 10,
    },

    readyCard: {
      marginTop: 26,
      backgroundColor: theme.card,
      borderRadius: 22,
      borderWidth: 1,
      borderColor: theme.success,
      padding: 18,
      flexDirection: 'row',
      alignItems: 'center',
    },
    readyIcon: {
      width: 48,
      height: 48,
      borderRadius: 16,
      backgroundColor: theme.success + '33',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 13,
    },
    readyContent: { flex: 1 },
    readyEyebrow: {
      color: theme.success,
      fontSize: 8,
      fontWeight: '900',
      letterSpacing: 1.4,
    },
    readyTitle: {
      color: theme.text,
      fontSize: 18,
      fontWeight: '900',
      marginTop: 3,
    },
    readyText: {
      color: theme.textMuted,
      fontSize: 11,
      lineHeight: 17,
      marginTop: 4,
    },

    progressCard: {
      marginTop: 26,
      backgroundColor: theme.card,
      borderRadius: 23,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 18,
    },
    progressHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    progressTitle: {
      color: theme.text,
      fontSize: 18,
      fontWeight: '900',
      marginTop: 3,
    },
    progressPercentBadge: {
      minWidth: 55,
      height: 42,
      borderRadius: 14,
      backgroundColor: theme.inputBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      alignItems: 'center',
      justifyContent: 'center',
    },
    progressPercent: { color: theme.accent, fontSize: 15, fontWeight: '900' },
    progressTrack: {
      height: 9,
      backgroundColor: theme.divider,
      borderRadius: 999,
      overflow: 'hidden',
      marginTop: 13,
    },
    progressFill: {
      height: '100%',
      backgroundColor: theme.success,
      borderRadius: 999,
    },
    progressFooter: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 13,
    },
    progressStatus: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      flex: 1,
    },
    progressStatusText: {
      color: theme.textMuted,
      fontSize: 10,
      fontWeight: '700',
    },
    clearButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
      paddingHorizontal: 10,
      paddingVertical: 7,
      borderRadius: 999,
      backgroundColor: theme.inputBg,
    },
    clearButtonText: {
      color: theme.textMuted,
      fontSize: 9,
      fontWeight: '800',
    },

    // 🆕 BUSCADOR
    searchBox: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      borderWidth: 1,
      borderRadius: 14,
      paddingHorizontal: 12,
      marginTop: 14,
    },
    searchInput: {
      flex: 1,
      paddingVertical: 11,
      fontSize: 14,
      fontWeight: '700',
    },
    noSearchResults: {
      alignItems: 'center',
      paddingVertical: 40,
      gap: 12,
    },
    noSearchResultsText: {
      color: theme.textMuted,
      fontSize: 14,
      fontWeight: '700',
      textAlign: 'center',
    },

    // 🆕 CATEGORÍAS
    categoryGroup: { marginBottom: 20 },
    categoryHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      marginBottom: 10,
    },
    categoryTitle: {
      color: theme.accent,
      fontSize: 14,
      fontWeight: '900',
      textTransform: 'uppercase',
      letterSpacing: 1,
    },
    categoryCountBadge: {
      paddingHorizontal: 7,
      paddingVertical: 2,
      borderRadius: 6,
      backgroundColor: theme.inputBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    categoryCountText: {
      color: theme.textMuted,
      fontSize: 9,
      fontWeight: '900',
    },
    categoryLine: {
      flex: 1,
      height: 1,
      backgroundColor: theme.cardBorder,
    },

    ingredientsList: { gap: 9 },
    ingredientCard: {
      minHeight: 70,
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.card,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 10,
    },
    ingredientCardDone: {
      backgroundColor: theme.inputBg,
      borderColor: theme.cardBorder,
      opacity: 0.7,
    },
    ingredientLeft: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    ingredientContent: { flex: 1 },
    ingredientName: { color: theme.text, fontSize: 14, fontWeight: '900' },
    ingredientNameDone: {
      color: theme.textMuted,
      textDecorationLine: 'line-through',
    },
    ingredientAmount: {
      color: theme.textMuted,
      fontSize: 11,
      marginTop: 3,
      fontWeight: '700',
    },
    ingredientRecipes: {
      color: theme.accent,
      fontSize: 10,
      fontWeight: '800',
    },
    checkButton: {
      width: 36,
      height: 36,
      borderRadius: 12,
      backgroundColor: theme.inputBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      alignItems: 'center',
      justifyContent: 'center',
    },
    checkButtonDone: {
      backgroundColor: theme.success,
      borderColor: theme.success,
    },

    totalCard: {
      marginTop: 10,
      backgroundColor: theme.card,
      borderRadius: 25,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 21,
    },
    totalTop: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    totalEyebrow: {
      color: theme.accent,
      fontSize: 9,
      fontWeight: '900',
      letterSpacing: 1.6,
    },
    totalTitle: {
      color: theme.text,
      fontSize: 18,
      fontWeight: '900',
      marginTop: 3,
    },
    totalAmount: {
      color: theme.accent,
      fontSize: 28,
      fontWeight: '900',
      marginTop: 14,
    },
    totalSubtext: {
      color: theme.textMuted,
      fontSize: 12,
      lineHeight: 18,
      marginTop: 6,
    },

    // 🆕 BARRA DE PRESUPUESTO
    budgetBarWrap: { marginTop: 14 },
    budgetBarTrack: {
      height: 8,
      borderRadius: 999,
      backgroundColor: theme.divider,
      overflow: 'hidden',
    },
    budgetBarFill: {
      height: '100%',
      borderRadius: 999,
    },
    budgetBarLabels: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 5,
    },
    budgetBarLabel: {
      color: theme.textMuted,
      fontSize: 10,
      fontWeight: '800',
    },

    totalInfoRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 14,
      marginTop: 16,
    },
    totalInfoItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    totalInfoText: { color: theme.textMuted, fontSize: 10, fontWeight: '700' },
    prepareButton: { marginTop: 20 },

    addAllButton: {
      marginTop: 12,
      minHeight: 46,
      borderRadius: 15,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      backgroundColor: theme.inputBg,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      paddingHorizontal: 12,
    },
    addAllButtonText: {
      color: theme.accent,
      fontSize: 12,
      fontWeight: '900',
      textAlign: 'center',
      flexShrink: 1,
    },

    emptyState: {
      marginTop: 34,
      backgroundColor: theme.card,
      borderRadius: 27,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 28,
      alignItems: 'center',
    },
    emptyIcon: {
      width: 78,
      height: 78,
      borderRadius: 25,
      backgroundColor: theme.inputBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      alignItems: 'center',
      justifyContent: 'center',
    },
    emptyEyebrow: {
      color: theme.accent,
      fontSize: 8,
      fontWeight: '900',
      letterSpacing: 1.6,
      marginTop: 18,
    },
    emptyTitle: {
      color: theme.text,
      fontSize: 22,
      lineHeight: 28,
      fontWeight: '900',
      textAlign: 'center',
      marginTop: 7,
    },
    emptyText: {
      color: theme.textMuted,
      fontSize: 13,
      lineHeight: 20,
      textAlign: 'center',
      marginTop: 10,
    },
    emptyButton: {
      marginTop: 22,
      minHeight: 48,
      borderRadius: 16,
      paddingHorizontal: 18,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      backgroundColor: theme.accent,
    },
    emptyButtonText: {
      color: theme.primaryText,
      fontSize: 12,
      fontWeight: '900',
    },
  });