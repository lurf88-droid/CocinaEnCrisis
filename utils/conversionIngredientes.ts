// data/conversiones-unidades.ts

// ======================================================
// ⚖️ PESO APROXIMADO POR PIEZA
// ======================================================
// Valores en GRAMOS. Solo ingredientes usables como "pieza".
// ======================================================

export const PESO_POR_UNIDAD: Record<string, number> = {
  // ==================================================
  // 🌶 CHILES SECOS
  // ==================================================
  chile_guajillo: 8,
  chile_ancho: 15,
  chile_pasilla: 12,
  chile_morita: 8,
  chile_mulato: 15,
  chipotle: 10,

  // ==================================================
  // 🧄 AROMÁTICOS
  // ==================================================
  ajo: 10,
  cebolla_blanca: 150,
  cebolla_morada: 150,
  laurel: 1,
  canela: 5,

  // ==================================================
  // 🌽 MAÍZ Y DERIVADOS
  // ==================================================
  tostada_maiz: 15,
  tortilla_maiz: 30,
  hoja_maiz: 5,

  // ==================================================
  // 🍋 FRUTAS
  // ==================================================
  limon: 80,
  naranja: 180,
  naranja_agria: 180,
  aguacate: 200,
  manzana: 180,
  pera: 170,
  durazno: 150,
  granada: 250,

  // ==================================================
  // 🥬 VERDURAS
  // ==================================================
  chayote: 350,
  jitomate: 120,
  tomate: 120,
  pepino: 250,
  papa: 180,
  zanahoria: 100,
  calabaza_italiana: 200,
  rabano: 30,
  chile_serrano: 12,
  chile_poblano: 120,

  // ==================================================
  // 🌿 ENVOLTURAS
  // ==================================================
  hoja_maguey: 80,
  hoja_platano: 200,

  // ==================================================
  // 🥚 PROTEÍNAS
  // ==================================================
  huevo: 50,
  pollo: 1800,
  pollo_entero: 1800,
  pechuga_pollo: 300,
  muslo_pollo: 200,
  pierna_pollo: 180,
  alas_pollo: 80,
  gallina: 2000,
  pavo: 5000,
  pechuga_pavo: 400,

  // ==================================================
  // 🍝 DESPENSA
  // ==================================================
  pasta_lasagna: 15,

  // ==================================================
  // 🐟 CONSERVAS
  // ==================================================
  atun_lata: 140,

  // 🍲 Caldos (1 cubo/sobre ≈ 1 litro de caldo preparado ≈ 1000g)
  caldo_de_pollo: 1000,
  caldo_pollo: 1000,
  caldo_de_res: 1000,
  caldo_res: 1000,
  caldo_de_verduras: 1000,
  caldo_verduras: 1000,
    // Embutidos
  salchicha: 50,
  salchicha_cerdo: 50,
  salchicha_pavo: 45,
  chorizo: 60,
  longaniza: 70,
  tocino: 15,
  jamon: 30,
};

// ======================================================
// 🥄 PESOS POR MEDIDA CULINARIA (gramos)
// ======================================================

export const PESO_POR_MEDIDA: Record<string, Record<string, number>> = {
  // ==================================================
  // 🥄 CUCHARADA (15 ml aprox)
  // ==================================================
  cucharada: {
    aceite_vegetal: 15,
    aceite_oliva: 14,
    mantequilla: 14,
    harina: 8,
    azucar: 12,
    sal: 18,
    crema: 15,
    mayonesa: 15,
    miel: 21,
    cacao: 5,
  },

  // ==================================================
  // 🥄 CUCHARADITA (5 ml aprox)
  // ==================================================
  cucharadita: {
    sal: 6,
    azucar: 4,
    pimienta_negra: 2,
    comino: 2,
    oregano_seco: 1,
    canela: 3,
    ajo_polvo: 3,
  },

  // ==================================================
  // ☕ TAZA (250 ml aprox)
  // ==================================================
  taza: {
    harina: 120,
    azucar: 200,
    arroz_blanco: 185,
    frijol_bayo: 180,
    leche_entera: 240,
    crema: 240,
    queso_rallado: 100,
    caldo_pollo: 240,

    // ⭐ NUEVOS — resuelven warnings actuales
    frijol_refrito: 240,      // 1 taza de frijol refrito ≈ 240g
    frijoles_refritos: 240,   // alias
    salsa_roja: 250,          // 1 taza de salsa ≈ 250g
    pan_molido: 100,          // 1 taza de pan molido ≈ 100g (compacto)
  },

  // ==================================================
  // 🌿 MANOJO
  // ==================================================
  manojo: {
    cilantro: 80,
    epazote: 50,
    perejil: 60,
    espinaca: 100,
  },

  // ==================================================
  // 📦 PAQUETE
  // ==================================================
  paquete: {
    pasta: 500,
    pasta_lasagna: 500,
    arroz_blanco: 1000,
    harina: 1000,
    tortilla_maiz: 1000,
  },
};

// ======================================================
// 🥫 PESO POR ENVASE (gramos)
// ======================================================

export const PESO_POR_ENVASE: Record<string, number> = {
  atun_lata: 140,
  leche_condensada_lata: 397,
  crema_lata: 250,
  chiles_lata: 215,
};

// ======================================================
// 🔤 ALIAS DE UNIDADES CULINARIAS
// ======================================================
// Las recetas usan abreviaturas (cda, cdta) pero las
// tablas usan nombres completos (cucharada, cucharadita).
// Este mapa resuelve la diferencia.
// ======================================================

export const ALIASES_UNIDAD: Record<string, string> = {
  // Cucharadas
  cda: 'cucharada',
  cdas: 'cucharada',
  cuch: 'cucharada',
  'cucharadas soperas': 'cucharada',

  // Cucharaditas
  cdta: 'cucharadita',
  cdtas: 'cucharadita',
  'cucharaditas soperas': 'cucharadita',

  // Tazas
  tazas: 'taza',
  'taza de té': 'taza',

  // Piezas
  piezas: 'pieza',
  pz: 'pieza',
  pzs: 'pieza',
  unidad: 'pieza',
  unidades: 'pieza',

  // Latas
  latas: 'lata',

  // Litros
  l: 'litro',
  lt: 'litro',
  lts: 'litro',
  litros: 'litro',

  // Mililitros
  ml: 'ml',
  cc: 'ml',
  mililitros: 'ml',

  // Gramos
  g: 'g',
  gr: 'g',
  grs: 'g',
  gramos: 'g',

  // Kilogramos
  kg: 'kg',
  kgs: 'kg',
  kilo: 'kg',
  kilos: 'kg',
  kilogramos: 'kg',

  // Manojos
  manojos: 'manojo',

  // Paquetes
  paquetes: 'paquete',
  pkt: 'paquete',
  pk: 'paquete',
};
// ======================================================
// 🔤 ALIAS DE UNIDADES CULINARIAS
// ======================================================


// ======================================================
// 🔤 NORMALIZAR UNIDAD (+ aplicar alias)
// ======================================================

export function normalizarUnidadConversion(unidad: string): string {
  const norm = unidad
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');


  return ALIASES_UNIDAD[norm] ?? norm;
}

// ======================================================
// ⚖️ OBTENER PESO POR PIEZA
// ======================================================

export function obtenerPesoPorUnidad(ingrediente: string): number | null {
  const id = ingrediente.toLowerCase().trim();
  const peso = PESO_POR_UNIDAD[id];
  if (typeof peso !== 'number' || peso <= 0) return null;
  return peso;
}

// ======================================================
// 🥄 OBTENER PESO POR MEDIDA
// ======================================================

export function obtenerPesoPorMedida(
  ingrediente: string,
  unidad: string,
): number | null {
  const id = ingrediente.toLowerCase().trim();
  const medida = normalizarUnidadConversion(unidad);
  const tabla = PESO_POR_MEDIDA[medida];
  if (!tabla) return null;
  const peso = tabla[id];
  if (typeof peso !== 'number' || peso <= 0) return null;
  return peso;
}

// ======================================================
// 🥫 OBTENER PESO POR ENVASE
// ======================================================

export function obtenerPesoPorEnvase(ingrediente: string): number | null {
  const id = ingrediente.toLowerCase().trim();
  const peso = PESO_POR_ENVASE[id];
  if (typeof peso !== 'number' || peso <= 0) return null;
  return peso;
}

// ======================================================
// 🔄 CONVERSIÓN AUXILIAR (motor principal)
// ======================================================

export function convertirUnidad(
  ingrediente: string,
  cantidad: number,
  unidadOriginal: string,
): number | null {
  if (!Number.isFinite(cantidad) || cantidad <= 0) return null;

  const unidad = normalizarUnidadConversion(unidadOriginal);

  // ---- Unidades base ----
  if (unidad === 'kg' || unidad === 'litro' || unidad === 'g' || unidad === 'ml') {
    return cantidad;
  }

  // ---- Pieza → kg ----
  if (unidad === 'pieza') {
    const peso = obtenerPesoPorUnidad(ingrediente);
    if (peso === null) {
      if (__DEV__) {
        console.warn('⚠️ Sin conversión de pieza:', { ingrediente, cantidad, unidad });
      }
      return null;
    }
    return (cantidad * peso) / 1000;
  }

  // ---- Lata → kg ----
  if (unidad === 'lata') {
    const peso = obtenerPesoPorEnvase(ingrediente);
    if (peso === null) {
      if (__DEV__) {
        console.warn('⚠️ Sin conversión de envase:', { ingrediente, cantidad, unidad });
      }
      return null;
    }
    return (cantidad * peso) / 1000;
  }

  // ---- Medidas culinarias → kg ----
  const pesoMedida = obtenerPesoPorMedida(ingrediente, unidad);
  if (pesoMedida !== null) {
    return (cantidad * pesoMedida) / 1000;
  }

  // ---- Porción ----
  if (unidad === 'porcion') {
    if (__DEV__) {
      console.warn('⚠️ Porción sin factorConversion:', { ingrediente, cantidad });
    }
    return null;
  }

  // ---- No soportada ----
  if (__DEV__) {
    console.warn('⚠️ Unidad no soportada:', { ingrediente, cantidad, unidad });
  }
  return null;
}