// ======================================================
// 🎓 CATÁLOGO DE TÉCNICAS — ACADEMIA CHEF LUNA
// ======================================================

export type TecnicaCategoria =
  | 'coccion'
  | 'corte'
  | 'salsa'
  | 'masa'
  | 'guiso'
  | 'reposteria';

export type Tecnica = {
  id: string;
  nombre: string;
  descripcion: string;
  categoria: TecnicaCategoria;
  nivelChef: 1 | 2 | 3 | 4 | 5;
  prerequisitos: string[];
  senalCorrecta: string;
  erroresComunes: string[];
  recetasSugeridas: string[];
};

export const TECNICAS: Tecnica[] = [
  // ==================================================
  // NIVEL 1 — FUNDAMENTOS
  // ==================================================
  {
    id: 'cortes-basicos',
    nombre: 'Cortes básicos',
    descripcion:
      'Cortar verduras y tubérculos en cubos, tiras y pluma parejos. Base de toda receta.',
    categoria: 'corte',
    nivelChef: 1,
    prerequisitos: [],
    senalCorrecta:
      'Los trozos tienen el mismo tamaño y se cocinan al mismo tiempo.',
    erroresComunes: [
      'Tamaños desiguales (unos se deshacen, otros quedan crudos)',
      'Cuchillo sin filo',
      'Cortar en tabla mojada (resbala)',
    ],
    recetasSugeridas: ['papas-huevo', 'caldo-pollo'],
  },
  {
    id: 'coccion-huevo',
    nombre: 'Cocción de huevo',
    descripcion:
      'Dominar huevo estrellado, revuelto, cocido en agua y en sartén.',
    categoria: 'coccion',
    nivelChef: 1,
    prerequisitos: [],
    senalCorrecta:
      'La clara está firme, la yema sigue líquida o al punto deseado.',
    erroresComunes: [
      'Fuego muy alto (se dora por fuera antes de cocer)',
      'Salar antes de tiempo (se seca)',
      'Revolver de más el revuelto (se deshace)',
    ],
    recetasSugeridas: ['huevos-rancheros', 'huevos-mexicana', 'huevos-tirados'],
  },
  {
    id: 'coccion-arroz',
    nombre: 'Cocción de arroz',
    descripcion:
      'Cocinar arroz suelto con la proporción correcta de agua (1 taza arroz : 1.5-2 tazas agua).',
    categoria: 'coccion',
    nivelChef: 1,
    prerequisitos: ['cortes-basicos'],
    senalCorrecta:
      'El grano está suelto, al dente, sin pegarse al fondo, con vapor activo.',
    erroresComunes: [
      'Revolver durante la cocción (se engruda)',
      'Exceso de agua (queda pastoso)',
      'No dejar reposar tapado 5 min al final',
    ],
    recetasSugeridas: ['arroz-huevo', 'arroz-con-leche'],
  },
  {
    id: 'coccion-proteina',
    nombre: 'Cocción de proteína',
    descripcion:
      'Cocer pollo, res o cerdo a fuego controlado sin secar la carne.',
    categoria: 'coccion',
    nivelChef: 1,
    prerequisitos: [],
    senalCorrecta:
      'La carne está firme por fuera, jugosa por dentro, sin partes rosadas.',
    erroresComunes: [
      'Fuego muy alto (se seca antes de cocer)',
      'Cocción sin sal (queda plana)',
      'No dejar reposar antes de cortar (pierde jugos)',
    ],
    recetasSugeridas: ['caldo-pollo', 'carnitas-tradicionales'],
  },
  {
    id: 'sofrito',
    nombre: 'Sofrito base',
    descripcion:
      'Cocer cebolla, ajo y jitomate para construir el sabor base de un guiso o salsa.',
    categoria: 'coccion',
    nivelChef: 1,
    prerequisitos: ['cortes-basicos'],
    senalCorrecta:
      'La cebolla está transparente, el jitomate cambió de color, el aceite se separa ligeramente.',
    erroresComunes: [
      'Fuego muy alto (se quema antes de cocer)',
      'Jitomate poco cocido (sabe crudo)',
      'Salar desde el inicio (se seca)',
    ],
    recetasSugeridas: ['arroz-huevo', 'sopa-pasta-jitomate'],
  },

  // ==================================================
  // NIVEL 2 — SALSAS Y GUISOS
  // ==================================================
  {
    id: 'salsa-roja',
    nombre: 'Salsa roja base',
    descripcion:
      'Construir una salsa de jitomate cocido con sofrito (jitomate, cebolla, ajo).',
    categoria: 'salsa',
    nivelChef: 2,
    prerequisitos: ['sofrito'],
    senalCorrecta:
      'La salsa cambió de color (rojo oscuro), espesó y huele dulce, no crudo.',
    erroresComunes: [
      'No cocer el jitomate (sabe ácido)',
      'Sal en exceso',
      'Fuego muy alto (se quema)',
    ],
    recetasSugeridas: ['tinga-pollo', 'pambazo-tinga', 'pambazo-picadillo'],
  },
  {
    id: 'salsa-verde',
    nombre: 'Salsa verde',
    descripcion:
      'Salsa de tomatillo verde asado o hervido con chile serrano y cilantro.',
    categoria: 'salsa',
    nivelChef: 2,
    prerequisitos: ['sofrito'],
    senalCorrecta:
      'Color verde brillante, textura tersa, acidez equilibrada, no aguada.',
    erroresComunes: [
      'Tomatillo crudo (sabe muy ácido)',
      'Poca cocción del chile (queda crudo)',
      'Exceso de sal',
    ],
    recetasSugeridas: ['chilaquiles-verdes-pollo', 'enchiladas-verdes-pollo'],
  },
  {
    id: 'deshebrar-pollo',
    nombre: 'Deshebrar pollo',
    descripcion:
      'Separar la carne cocida en hebras delgadas sin desmenuzarla.',
    categoria: 'coccion',
    nivelChef: 2,
    prerequisitos: ['coccion-proteina'],
    senalCorrecta:
      'Las fibras están separadas pero conservan humedad, no es puré.',
    erroresComunes: [
      'Deshebrar caliente y quemarse',
      'Desmenuzar demasiado (pierde textura)',
      'Deshebrar sin dejar reposar la carne',
    ],
    recetasSugeridas: ['tinga-pollo', 'pambazo-tinga'],
  },
  {
    id: 'reduccion-salsa',
    nombre: 'Reducción de salsa',
    descripcion:
      'Cocer una salsa hasta concentrar sabores y espesar sin que se pegue.',
    categoria: 'salsa',
    nivelChef: 2,
    prerequisitos: ['salsa-roja'],
    senalCorrecta:
      'La salsa espesa, se separa del fondo de la sartén y concentra color.',
    erroresComunes: [
      'Fuego muy alto (se pega y quema)',
      'Revolver poco (se pega al fondo)',
      'Cocer de más (queda pasta)',
    ],
    recetasSugeridas: ['tinga-pollo', 'pambazo-tinga'],
  },
  {
    id: 'rehidratar-chiles',
    nombre: 'Rehidratar chiles secos',
    descripcion:
      'Remojar y licuar chiles guajillo, ancho o pasilla para salsas.',
    categoria: 'salsa',
    nivelChef: 2,
    prerequisitos: ['salsa-roja'],
    senalCorrecta:
      'Chiles suaves, salsa tersa después de colar, sin piel ni semillas.',
    erroresComunes: [
      'Agua fría (no rehidrata)',
      'No quitar semillas (amarga)',
      'No colar la salsa (textura rugosa)',
    ],
    recetasSugeridas: [
      'pambazo-tinga',
      'pambazo-picadillo',
      'mole-poblano',
      'birria-jalisco',
    ],
  },
  {
    id: 'guiso-tradicional',
    nombre: 'Guiso tradicional',
    descripcion:
      'Construir un guiso con sofrito, proteína y salsa integrada a fuego bajo.',
    categoria: 'guiso',
    nivelChef: 2,
    prerequisitos: ['sofrito', 'salsa-roja'],
    senalCorrecta:
      'El guiso está húmedo pero no aguado, los sabores integrados, el aceite se separa.',
    erroresComunes: [
      'Salsa sin cocer (sabe cruda)',
      'Proteína seca (fuego muy alto)',
      'Falta de sazón',
    ],
    recetasSugeridas: ['tinga-pollo', 'pambazo-tinga', 'pambazo-picadillo'],
  },
  {
    id: 'equilibrio-sabores',
    nombre: 'Equilibrio de sabores',
    descripcion:
      'Ajustar sal, acidez, dulzor y picante de un platillo hasta que quede balanceado.',
    categoria: 'guiso',
    nivelChef: 2,
    prerequisitos: ['guiso-tradicional', 'salsa-roja'],
    senalCorrecta:
      'El platillo sabe completo, no le falta ni le sobra ningún sabor.',
    erroresComunes: [
      'Salar de más sin probar',
      'Agregar acidez sin medir',
      'Picante que tapa los demás sabores',
    ],
    recetasSugeridas: ['tinga-pollo', 'mole-poblano'],
  },
  {
    id: 'fritura',
    nombre: 'Fritura controlada',
    descripcion:
      'Freír por inmersión a temperatura correcta (175-180 °C) sin que absorba aceite.',
    categoria: 'coccion',
    nivelChef: 2,
    prerequisitos: [],
    senalCorrecta:
      'Dorado uniforme, crujiente por fuera, seco al escurrir.',
    erroresComunes: [
      'Aceite tibio (se llena de grasa)',
      'No escurrir sobre papel',
      'Freír con hielo o agua (salpica)',
    ],
    recetasSugeridas: [
      'tacos-dorados-papa',
      'papas-gajo',
      'dedos-queso',
      'pambazo-tinga',
      'pambazo-picadillo',
    ],
  },
  {
    id: 'bano-salsa',
    nombre: 'Baño de salsa en pan',
    descripcion:
      'Sumerge un pan relleno en salsa de chile sin que se deshaga antes de freírlo.',
    categoria: 'coccion',
    nivelChef: 2,
    prerequisitos: ['rehidratar-chiles'],
    senalCorrecta:
      'El pan está completamente rojo pero mantiene estructura y firmeza.',
    erroresComunes: [
      'Dejar el pan más de 5 segundos por lado (se deshace)',
      'Salsa demasiado espesa (no se adhiere)',
      'Rellenar demasiado el pan (se rompe al bañarlo)',
    ],
    recetasSugeridas: ['pambazo-tinga', 'pambazo-picadillo'],
  },
  {
    id: 'masa-maiz',
    nombre: 'Masa de maíz',
    descripcion:
      'Preparar masa para tortillas, sopes, tlacoyos y memelas.',
    categoria: 'masa',
    nivelChef: 2,
    prerequisitos: ['cortes-basicos'],
    senalCorrecta:
      'La masa no se pega en las manos y mantiene la forma al presionarla.',
    erroresComunes: [
      'Exceso de agua (masa pegajosa)',
      'Poca grasa (masa seca)',
      'Cocción a fuego alto (se quema antes de cocer)',
    ],
    recetasSugeridas: [
      'tlacoyos',
      'sopes-frijol-nopales',
      'tacos-dorados-papa',
      'memelas-poblanas',
    ],
  },
  {
    id: 'reposteria-basica',
    nombre: 'Repostería básica',
    descripcion: 'Flanes, gelatinas, arroz con leche, pan de elote.',
    categoria: 'reposteria',
    nivelChef: 2,
    prerequisitos: ['coccion-huevo'],
    senalCorrecta:
      'Textura firme, dulzor equilibrado, color dorado donde aplica.',
    erroresComunes: [
      'Exceso de huevo (sabe a huevo)',
      'Baño maría sin control de temperatura',
      'Poco tiempo de refrigeración',
    ],
    recetasSugeridas: ['flan-napolitano', 'gelatina-mosaico', 'arroz-con-leche'],
  },

  // ==================================================
  // NIVEL 3 — REGIONALES
  // ==================================================
  {
    id: 'tamales',
    nombre: 'Tamales',
    descripcion:
      'Preparar masa, envolver en hoja y cocer al vapor hasta que se despegue.',
    categoria: 'masa',
    nivelChef: 3,
    prerequisitos: ['masa-maiz'],
    senalCorrecta:
      'La masa se despega de la hoja y está firme pero suave.',
    erroresComunes: [
      'Poca grasa (masa seca)',
      'Vapor insuficiente (tarda mucho)',
      'Masa muy aguada (se escurre)',
    ],
    recetasSugeridas: [
      'tamales-mole',
      'tamales-frijol-poblanos',
      'tamal-bola-chiapaneco',
    ],
  },
  {
    id: 'mole',
    nombre: 'Mole',
    descripcion:
      'Construir un mole con múltiples chiles y especias, con cocción larga.',
    categoria: 'guiso',
    nivelChef: 3,
    prerequisitos: ['rehidratar-chiles', 'guiso-tradicional'],
    senalCorrecta:
      'Salsa espesa, color profundo, sabores equilibrados (dulce-picante-especiado).',
    erroresComunes: [
      'Chiles quemados (amarga)',
      'Poca cocción (sabe a chile crudo)',
      'Sal en exceso',
    ],
    recetasSugeridas: ['mole-poblano', 'mole-de-olla-vegano'],
  },
  {
    id: 'coccion-larga',
    nombre: 'Cocción larga',
    descripcion:
      'Birria, barbacoa, cochinita: marinada + cocción lenta a baja temperatura.',
    categoria: 'coccion',
    nivelChef: 3,
    prerequisitos: ['guiso-tradicional'],
    senalCorrecta:
      'La carne se deshebra al tocarla, el jugo está concentrado.',
    erroresComunes: [
      'Fuego muy alto (se seca)',
      'No marinar tiempo suficiente',
      'Usar cortes magros (necesitas grasa y colágeno)',
    ],
    recetasSugeridas: [
      'birria-jalisco',
      'cochinita-pibil',
      'barbacoa-mexicana',
      'birria-jackfruit',
    ],
  },

  // ==================================================
  // NIVEL 4 — AVANZADO
  // ==================================================
  {
    id: 'capear',
    nombre: 'Capear',
    descripcion:
      'Cubrir un chile o verdura con huevo batido y freír sin que se despegue.',
    categoria: 'coccion',
    nivelChef: 4,
    prerequisitos: ['fritura', 'coccion-huevo'],
    senalCorrecta:
      'El capeado está dorado y esponjoso, el chile está firme, el relleno caliente.',
    erroresComunes: [
      'No pelar bien los chiles',
      'Capeado sin esponjar (batir poco)',
      'Relleno frío (se enfría antes de freír)',
    ],
    recetasSugeridas: ['chiles-rellenos-queso', 'chiles-rellenos-quinoa'],
  },
];

// ======================================================
// 🛠️ HELPERS
// ======================================================

export function obtenerTecnica(id: string): Tecnica | undefined {
  return TECNICAS.find((t) => t.id === id);
}

export type EstadoTecnica = 'dominada' | 'en-progreso' | 'nueva' | 'bloqueada';

export function calcularEstadoTecnica(
  tecnicaId: string,
  aprendidas: string[],
  enProgreso: Record<string, number>
): EstadoTecnica {
  const tecnica = obtenerTecnica(tecnicaId);
  if (!tecnica) return 'nueva';

  if (aprendidas.includes(tecnicaId)) return 'dominada';

  const prereqsCumplidos = tecnica.prerequisitos.every((p) =>
    aprendidas.includes(p)
  );
  if (!prereqsCumplidos) return 'bloqueada';

  if ((enProgreso[tecnicaId] ?? 0) > 0) return 'en-progreso';
  return 'nueva';
}