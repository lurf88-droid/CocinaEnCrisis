// data/tabla-nutricional.ts

/**
 * 🥗 Tabla nutricional de ingredientes (por 100 gramos)
 *
 * Fuentes: USDA FoodData Central + tablas mexicanas (INCMNSZ)
 * Valores aproximados para cocina casera mexicana.
 *
 * Formato: calorías (kcal), proteína (g), carbohidratos (g), grasa (g), fibra (g)
 */

export type Nutricion100g = {
  kcal: number;
  prot: number;
  carb: number;
  grasa: number;
  fibra?: number;
};

export const NUTRICION_POR_100G: Record<string, Nutricion100g> = {
  // ==================================================
  // 🌾 GRANOS Y CEREALES
  // ==================================================
  arroz_blanco: { kcal: 130, prot: 2.7, carb: 28, grasa: 0.3 },
  arroz_integral: { kcal: 111, prot: 2.6, carb: 23, grasa: 0.9, fibra: 1.8 },
  arroz_rojo: { kcal: 356, prot: 7.9, carb: 76, grasa: 2.7 },
  maiz_pozolero: { kcal: 365, prot: 9.4, carb: 76, grasa: 4.7 },
  maiz_dulce: { kcal: 86, prot: 3.3, carb: 19, grasa: 1.4 },
  elote: { kcal: 86, prot: 3.3, carb: 19, grasa: 1.4 },
  harina: { kcal: 364, prot: 10, carb: 76, grasa: 1 },
  harina_maiz: { kcal: 361, prot: 7, carb: 76, grasa: 3.9 },
  harina_trigo: { kcal: 364, prot: 10, carb: 76, grasa: 1 },
  masa_maiz: { kcal: 218, prot: 5.7, carb: 46, grasa: 2.4 },
  pasta: { kcal: 371, prot: 13, carb: 74, grasa: 1.5 },
  pasta_lasagna: { kcal: 371, prot: 13, carb: 74, grasa: 1.5 },
  coditos: { kcal: 371, prot: 13, carb: 74, grasa: 1.5 },
  pan: { kcal: 265, prot: 9, carb: 49, grasa: 3.2 },
  bolillo: { kcal: 275, prot: 8.5, carb: 56, grasa: 1.5 },
  telera: { kcal: 275, prot: 8.5, carb: 56, grasa: 1.5 },
  tortilla_maiz: { kcal: 218, prot: 6, carb: 45, grasa: 3 },
  tortilla_harina: { kcal: 296, prot: 8, carb: 51, grasa: 7 },
  tostada_maiz: { kcal: 435, prot: 9, carb: 65, grasa: 15 },
  avena: { kcal: 389, prot: 17, carb: 66, grasa: 7, fibra: 10 },
  pan_molido: { kcal: 395, prot: 13, carb: 72, grasa: 5 },
  pan_rallado: { kcal: 395, prot: 13, carb: 72, grasa: 5 },

  // ==================================================
  // 🫘 LEGUMINOSAS
  // ==================================================
  frijol: { kcal: 132, prot: 8.9, carb: 24, grasa: 0.5, fibra: 6.4 },
  frijol_negro: { kcal: 132, prot: 8.9, carb: 24, grasa: 0.5, fibra: 8.7 },
  frijol_bayo: { kcal: 127, prot: 8.7, carb: 22, grasa: 0.5 },
  frijol_pinto: { kcal: 143, prot: 8.5, carb: 26, grasa: 0.7 },
  frijol_refrito: { kcal: 132, prot: 8, carb: 23, grasa: 2 },
  frijoles_refritos: { kcal: 132, prot: 8, carb: 23, grasa: 2 },
  frijol_cocido: { kcal: 132, prot: 8.9, carb: 24, grasa: 0.5 },
  lenteja: { kcal: 116, prot: 9, carb: 20, grasa: 0.4, fibra: 7.9 },
  garbanzo: { kcal: 164, prot: 8.9, carb: 27, grasa: 2.6, fibra: 7.6 },
  haba: { kcal: 106, prot: 7.6, carb: 18, grasa: 0.5 },
  alubia: { kcal: 132, prot: 8.7, carb: 24, grasa: 0.5 },
  soya: { kcal: 173, prot: 16.6, carb: 9.9, grasa: 9 },

  // ==================================================
  // 🥩 CARNES Y PROTEÍNAS
  // ==================================================
  pollo: { kcal: 165, prot: 31, carb: 0, grasa: 3.6 },
  pechuga_pollo: { kcal: 165, prot: 31, carb: 0, grasa: 3.6 },
  muslo_pollo: { kcal: 177, prot: 24, carb: 0, grasa: 8 },
  pierna_pollo: { kcal: 188, prot: 25, carb: 0, grasa: 9 },
  alas_pollo: { kcal: 203, prot: 18, carb: 0, grasa: 14 },
  pollo_entero: { kcal: 215, prot: 18, carb: 0, grasa: 15 },
  carne_res: { kcal: 250, prot: 26, carb: 0, grasa: 15 },
  espaldilla_cerdo: { kcal: 242, prot: 27, carb: 0, grasa: 14 },
  carne_cerdo: { kcal: 242, prot: 27, carb: 0, grasa: 14 },
  pierna_cerdo: { kcal: 212, prot: 28, carb: 0, grasa: 10 },
  lomo_cerdo: { kcal: 143, prot: 22, carb: 0, grasa: 5.7 },
  tocino: { kcal: 541, prot: 37, carb: 1.4, grasa: 42 },
  jamon: { kcal: 145, prot: 18, carb: 1.5, grasa: 7 },
  salchicha: { kcal: 301, prot: 13, carb: 2, grasa: 27 },
  chorizo: { kcal: 455, prot: 24, carb: 2, grasa: 38 },
  longaniza: { kcal: 455, prot: 24, carb: 2, grasa: 38 },
  huevo: { kcal: 155, prot: 13, carb: 1.1, grasa: 11 },
  atun_lata: { kcal: 116, prot: 26, carb: 0, grasa: 1 },
  atun: { kcal: 116, prot: 26, carb: 0, grasa: 1 },
  camaron: { kcal: 99, prot: 24, carb: 0.2, grasa: 0.3 },
  pescado: { kcal: 96, prot: 20, carb: 0, grasa: 1.7 },
  pescado_entero: { kcal: 96, prot: 20, carb: 0, grasa: 1.7 },
  pulpo: { kcal: 82, prot: 15, carb: 2.2, grasa: 1 },
  almeja: { kcal: 74, prot: 13, carb: 2.6, grasa: 1 },
  callo_hacha: { kcal: 81, prot: 14, carb: 3, grasa: 0.8 },
  higado_res: { kcal: 135, prot: 20, carb: 4, grasa: 4 },
  pancita_res: { kcal: 85, prot: 12, carb: 0, grasa: 4 },

  // ==================================================
  // 🥛 LÁCTEOS
  // ==================================================
  leche_entera: { kcal: 61, prot: 3.2, carb: 4.8, grasa: 3.3 },
  leche: { kcal: 61, prot: 3.2, carb: 4.8, grasa: 3.3 },
  leche_descremada: { kcal: 35, prot: 3.4, carb: 5, grasa: 0.2 },
  leche_evaporada: { kcal: 134, prot: 6.8, carb: 10, grasa: 7.6 },
  leche_condensada: { kcal: 321, prot: 7.9, carb: 54, grasa: 8.7 },
  crema: { kcal: 340, prot: 2.1, carb: 3.4, grasa: 36 },
  crema_para_batir: { kcal: 300, prot: 2, carb: 3, grasa: 32 },
  yogurt: { kcal: 61, prot: 3.5, carb: 4.7, grasa: 3.3 },
  yogurt_griego: { kcal: 97, prot: 9, carb: 3.6, grasa: 5 },
  queso_fresco: { kcal: 264, prot: 18, carb: 2.4, grasa: 21 },
  queso_panela: { kcal: 264, prot: 18, carb: 2.4, grasa: 21 },
  queso_oaxaca: { kcal: 300, prot: 22, carb: 2, grasa: 24 },
  queso_manchego: { kcal: 380, prot: 24, carb: 1.5, grasa: 30 },
  queso_crema: { kcal: 342, prot: 6, carb: 4, grasa: 34 },
  queso_parmesano: { kcal: 431, prot: 38, carb: 4, grasa: 29 },
  queso_rallado: { kcal: 380, prot: 25, carb: 2, grasa: 30 },
  queso_cabra: { kcal: 364, prot: 22, carb: 0.1, grasa: 30 },
  mantequilla: { kcal: 717, prot: 0.9, carb: 0.1, grasa: 81 },
  margarina: { kcal: 717, prot: 0.2, carb: 0.7, grasa: 81 },

  // ==================================================
  // 🥬 VERDURAS
  // ==================================================
  jitomate: { kcal: 18, prot: 0.9, carb: 3.9, grasa: 0.2 },
  tomate: { kcal: 18, prot: 0.9, carb: 3.9, grasa: 0.2 },
  tomate_verde: { kcal: 32, prot: 1, carb: 5.8, grasa: 1 },
  cebolla_blanca: { kcal: 40, prot: 1.1, carb: 9.3, grasa: 0.1 },
  cebolla_morada: { kcal: 40, prot: 1.1, carb: 9.3, grasa: 0.1 },
  ajo: { kcal: 149, prot: 6.4, carb: 33, grasa: 0.5 },
  papa: { kcal: 77, prot: 2, carb: 17, grasa: 0.1 },
  zanahoria: { kcal: 41, prot: 0.9, carb: 10, grasa: 0.2 },
  calabaza_italiana: { kcal: 17, prot: 1.2, carb: 3.1, grasa: 0.3 },
  chayote: { kcal: 19, prot: 0.8, carb: 4.5, grasa: 0.1 },
  pepino: { kcal: 15, prot: 0.7, carb: 3.6, grasa: 0.1 },
  lechuga: { kcal: 15, prot: 1.4, carb: 2.9, grasa: 0.2 },
  espinaca: { kcal: 23, prot: 2.9, carb: 3.6, grasa: 0.4 },
  acelga: { kcal: 19, prot: 1.8, carb: 3.7, grasa: 0.2 },
  brocoli: { kcal: 34, prot: 2.8, carb: 7, grasa: 0.4 },
  coliflor: { kcal: 25, prot: 1.9, carb: 5, grasa: 0.3 },
  champinon: { kcal: 22, prot: 3.1, carb: 3.3, grasa: 0.3 },
  champinones: { kcal: 22, prot: 3.1, carb: 3.3, grasa: 0.3 },
  nopal: { kcal: 16, prot: 1.3, carb: 3.3, grasa: 0.1 },
  nopales: { kcal: 16, prot: 1.3, carb: 3.3, grasa: 0.1 },
  betabel: { kcal: 43, prot: 1.6, carb: 10, grasa: 0.2 },
  rabano: { kcal: 16, prot: 0.7, carb: 3.4, grasa: 0.1 },
  apio: { kcal: 16, prot: 0.7, carb: 3, grasa: 0.2 },
  pimiento: { kcal: 20, prot: 0.9, carb: 4.6, grasa: 0.2 },
  elote_tierno: { kcal: 86, prot: 3.3, carb: 19, grasa: 1.4 },
  huitlacoche: { kcal: 60, prot: 3, carb: 8, grasa: 2 },
  berenjena: { kcal: 25, prot: 1, carb: 6, grasa: 0.2 },
  ejote: { kcal: 31, prot: 1.8, carb: 7, grasa: 0.2 },
  chicharo: { kcal: 81, prot: 5.4, carb: 14, grasa: 0.4 },
  jicama: { kcal: 38, prot: 0.7, carb: 9, grasa: 0.1 },

  // ==================================================
  // 🍎 FRUTAS
  // ==================================================
  aguacate: { kcal: 160, prot: 2, carb: 9, grasa: 15, fibra: 6.7 },
  limon: { kcal: 29, prot: 1.1, carb: 9, grasa: 0.3 },
  lima: { kcal: 30, prot: 1.1, carb: 11, grasa: 0.2 },
  naranja: { kcal: 47, prot: 0.9, carb: 12, grasa: 0.1 },
  naranja_agria: { kcal: 30, prot: 0.8, carb: 7, grasa: 0.1 },
  toronja: { kcal: 42, prot: 0.8, carb: 11, grasa: 0.1 },
  manzana: { kcal: 52, prot: 0.3, carb: 14, grasa: 0.2, fibra: 2.4 },
  pera: { kcal: 57, prot: 0.4, carb: 15, grasa: 0.1 },
  durazno: { kcal: 39, prot: 0.9, carb: 10, grasa: 0.3 },
  platano: { kcal: 89, prot: 1.1, carb: 23, grasa: 0.3 },
  fresa: { kcal: 32, prot: 0.7, carb: 7.7, grasa: 0.3 },
  mango: { kcal: 60, prot: 0.8, carb: 15, grasa: 0.4 },
  pina: { kcal: 50, prot: 0.5, carb: 13, grasa: 0.1 },
  papaya: { kcal: 43, prot: 0.5, carb: 11, grasa: 0.3 },
  melon: { kcal: 34, prot: 0.8, carb: 8, grasa: 0.2 },
  sandia: { kcal: 30, prot: 0.6, carb: 7.6, grasa: 0.2 },
  uva: { kcal: 69, prot: 0.7, carb: 18, grasa: 0.2 },
  guayaba: { kcal: 68, prot: 2.6, carb: 14, grasa: 1 },
  mamey: { kcal: 124, prot: 1.5, carb: 32, grasa: 0.5 },
  tuna: { kcal: 41, prot: 0.7, carb: 9.6, grasa: 0.5 },
  granada: { kcal: 83, prot: 1.7, carb: 19, grasa: 1.2 },
  coco: { kcal: 354, prot: 3.3, carb: 15, grasa: 33 },
  maracuya: { kcal: 97, prot: 2.2, carb: 23, grasa: 0.7 },
  tamarindo: { kcal: 239, prot: 2.8, carb: 63, grasa: 0.6 },

  // ==================================================
  // 🌶 CHILES
  // ==================================================
  chile_serrano: { kcal: 32, prot: 1.7, carb: 7, grasa: 0.4 },
  chile_jalapeno: { kcal: 29, prot: 0.9, carb: 6.5, grasa: 0.4 },
  chile_poblano: { kcal: 20, prot: 0.9, carb: 4.6, grasa: 0.2 },
  chile_habanero: { kcal: 40, prot: 1.9, carb: 8.8, grasa: 0.4 },
  chile_guajillo: { kcal: 324, prot: 12, carb: 51, grasa: 5.7 },
  chile_ancho: { kcal: 281, prot: 11, carb: 50, grasa: 8 },
  chile_pasilla: { kcal: 345, prot: 13, carb: 51, grasa: 15 },
  chile_morita: { kcal: 324, prot: 12, carb: 51, grasa: 5.7 },
  chile_mulato: { kcal: 324, prot: 12, carb: 51, grasa: 5.7 },
  chile_chilhuacle: { kcal: 324, prot: 12, carb: 51, grasa: 5.7 },
  chipotle: { kcal: 324, prot: 12, carb: 51, grasa: 5.7 },
  chile_piquin: { kcal: 324, prot: 12, carb: 51, grasa: 5.7 },
  chile_de_arbol: { kcal: 324, prot: 12, carb: 51, grasa: 5.7 },
  chile_cascabel: { kcal: 324, prot: 12, carb: 51, grasa: 5.7 },

  // ==================================================
  // 🧂 ESPECIAS Y CONDIMENTOS
  // ==================================================
  sal: { kcal: 0, prot: 0, carb: 0, grasa: 0 },
  pimienta_negra: { kcal: 251, prot: 10, carb: 64, grasa: 3.3 },
  comino: { kcal: 375, prot: 18, carb: 44, grasa: 22 },
  oregano_seco: { kcal: 265, prot: 9, carb: 69, grasa: 4.3 },
  canela: { kcal: 247, prot: 4, carb: 81, grasa: 1.2 },
  clavo: { kcal: 274, prot: 6, carb: 66, grasa: 13 },
  laurel: { kcal: 313, prot: 7.6, carb: 75, grasa: 8.4 },
  tomillo: { kcal: 101, prot: 5.6, carb: 24, grasa: 1.7 },
  ajo_polvo: { kcal: 331, prot: 16.6, carb: 72, grasa: 0.7 },
  azucar: { kcal: 387, prot: 0, carb: 100, grasa: 0 },
  azucar_morena: { kcal: 380, prot: 0, carb: 98, grasa: 0 },
  miel: { kcal: 304, prot: 0.3, carb: 82, grasa: 0 },
  piloncillo: { kcal: 380, prot: 0, carb: 98, grasa: 0 },
  chocolate: { kcal: 546, prot: 5, carb: 61, grasa: 31 },
  cacao: { kcal: 228, prot: 20, carb: 58, grasa: 14 },
  vainilla: { kcal: 288, prot: 0.1, carb: 13, grasa: 0.1 },
  mostaza: { kcal: 66, prot: 4, carb: 6, grasa: 3.3 },
  mayonesa: { kcal: 680, prot: 1, carb: 1, grasa: 75 },
  catsup: { kcal: 101, prot: 1.3, carb: 26, grasa: 0.1 },
  salsa_inglesa: { kcal: 78, prot: 0, carb: 19, grasa: 0 },
  salsa_soya: { kcal: 53, prot: 8, carb: 4.9, grasa: 0.6 },
  vinagre: { kcal: 21, prot: 0, carb: 0.6, grasa: 0 },

  // ==================================================
  // 🛢 GRASAS Y ACEITES
  // ==================================================
  aceite_vegetal: { kcal: 884, prot: 0, carb: 0, grasa: 100 },
  aceite: { kcal: 884, prot: 0, carb: 0, grasa: 100 },
  aceite_oliva: { kcal: 884, prot: 0, carb: 0, grasa: 100 },
  aceite_de_oliva: { kcal: 884, prot: 0, carb: 0, grasa: 100 },
  manteca_cerdo: { kcal: 902, prot: 0, carb: 0, grasa: 100 },
  manteca: { kcal: 717, prot: 0.9, carb: 0.1, grasa: 81 },

  // ==================================================
  // 🌰 FRUTOS SECOS Y SEMILLAS
  // ==================================================
  almendra: { kcal: 579, prot: 21, carb: 22, grasa: 50 },
  nuez: { kcal: 654, prot: 15, carb: 14, grasa: 65 },
  cacahuate: { kcal: 567, prot: 26, carb: 16, grasa: 49 },
  ajonjoli: { kcal: 573, prot: 18, carb: 23, grasa: 50 },
  pipa: { kcal: 559, prot: 24, carb: 11, grasa: 49 },
  pinon: { kcal: 673, prot: 14, carb: 13, grasa: 68 },
  pasas: { kcal: 299, prot: 3.1, carb: 79, grasa: 0.5 },

  // ==================================================
  // 🥫 SALSAS Y BASES
  // ==================================================
  salsa_roja: { kcal: 50, prot: 2, carb: 8, grasa: 1 },
  salsa_verde: { kcal: 45, prot: 2, carb: 7, grasa: 1 },
  salsa_macha: { kcal: 60, prot: 2, carb: 10, grasa: 1.5 },
  pure_tomate: { kcal: 82, prot: 1.6, carb: 19, grasa: 0.5 },
  caldo_de_pollo: { kcal: 5, prot: 0.5, carb: 0.3, grasa: 0.2 },
  caldo_pollo: { kcal: 5, prot: 0.5, carb: 0.3, grasa: 0.2 },
  caldo_de_res: { kcal: 5, prot: 0.5, carb: 0.3, grasa: 0.2 },
  caldo_de_verduras: { kcal: 5, prot: 0.3, carb: 0.8, grasa: 0 },
  mole: { kcal: 220, prot: 4, carb: 25, grasa: 12 },
  mole_poblano: { kcal: 220, prot: 4, carb: 25, grasa: 12 },
  adobo: { kcal: 200, prot: 3, carb: 25, grasa: 10 },
  achiote: { kcal: 350, prot: 8, carb: 50, grasa: 15 },
  frijol_refrito_base: { kcal: 132, prot: 8, carb: 23, grasa: 2 },

  // ==================================================
  // 🍚 BASES Y OTROS
  // ==================================================
  agua: { kcal: 0, prot: 0, carb: 0, grasa: 0 },
  hielo: { kcal: 0, prot: 0, carb: 0, grasa: 0 },
  cocacola: { kcal: 42, prot: 0, carb: 10.6, grasa: 0 },
  refresco_cola: { kcal: 42, prot: 0, carb: 10.6, grasa: 0 },
  cafe: { kcal: 2, prot: 0.1, carb: 0, grasa: 0 },
  cafe_molido: { kcal: 2, prot: 0.1, carb: 0, grasa: 0 },
  te: { kcal: 1, prot: 0, carb: 0.2, grasa: 0 },
  leche_polvo: { kcal: 496, prot: 26, carb: 38, grasa: 26 },
  polvo_hornear: { kcal: 53, prot: 0, carb: 27, grasa: 0 },
  levadura: { kcal: 105, prot: 8, carb: 20, grasa: 1 },
  grenetina: { kcal: 335, prot: 86, carb: 0, grasa: 0 },
  maicena: { kcal: 381, prot: 0.3, carb: 91, grasa: 0.1 },
  huevo_polvo: { kcal: 515, prot: 48, carb: 8, grasa: 42 },
};

/**
 * Alias: algunos IDs de tu catálogo pueden ser distintos
 * (ej: "jitomate" vs "tomate"). El servicio de nutrición
 * puede usar esta tabla de equivalencias.
 */
export const ALIAS_NUTRICIONAL: Record<string, string> = {
  // Verduras
  jitomate: 'jitomate',
  tomate: 'tomate',
  jitomate_rojo: 'jitomate',
  // Otros
  aceite_de_cocina: 'aceite_vegetal',
  frijol_refrito: 'frijol_refrito',
  frijoles_refritos: 'frijoles_refritos',
  // ...
};

/**
 * Busca un ingrediente en la tabla con normalización y alias.
 * Devuelve null si no lo encuentra.
 */
export function buscarNutricionIngrediente(
  id: string,
): Nutricion100g | null {
  const norm = id.toLowerCase().trim().replace(/[_-]+/g, '_');

  // 1. Búsqueda directa
  if (NUTRICION_POR_100G[norm]) return NUTRICION_POR_100G[norm];

  // 2. Alias
  const alias = ALIAS_NUTRICIONAL[norm];
  if (alias && NUTRICION_POR_100G[alias]) return NUTRICION_POR_100G[alias];

  return null;
}