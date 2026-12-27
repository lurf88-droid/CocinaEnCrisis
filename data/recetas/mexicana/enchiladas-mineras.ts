// data/recetas/mexicana/enchiladas-mineras.ts
import type { Receta } from '@/types/receta';

export const ENCHILADAS_MINERAS: Receta = {
  id: 'enchiladas-mineras',
  titulo: 'Enchiladas mineras',
  imagen: require('../../../assets/images/recetas/enchiladas-mineras.webp'),
  descripcion:
    'Tortillas de maíz fritas y rellenas de queso fresco o de queso y cebolla, bañadas en una salsa de chile guajillo y ancho, con papas y zanahorias cocidas. Un platillo emblemático de Guanajuato que enseña a freír tortillas, a preparar una salsa de chiles secos y a montar un plato tradicional minero.',
  cocina: 'mexicana',
  tecnicaPrincipal: 'salsa de chiles secos y montaje de enchiladas',
  nivelChef: 2,
  categoria: 'comida',
  rolCulinario: 'plato_principal',
  porciones: 6,
  tiempoMinutos: 50,
  dificultad: 'media',
  ingredientes: [
    { id: 'tortilla_maiz', cantidad: 12, unidad: 'pieza' },
    { id: 'chile_guajillo', cantidad: 6, unidad: 'pieza' },
    { id: 'chile_ancho', cantidad: 2, unidad: 'pieza' },
    { id: 'queso_fresco', cantidad: 0.25, unidad: 'kg' },
    { id: 'papa', cantidad: 0.3, unidad: 'kg' },
    { id: 'zanahoria', cantidad: 0.2, unidad: 'kg' },
    { id: 'cebolla_blanca', cantidad: 1, unidad: 'pieza' },
    { id: 'ajo', cantidad: 3, unidad: 'pieza' },
    { id: 'vinagre', cantidad: 0.05, unidad: 'litro' },
    { id: 'aceite_vegetal', cantidad: 0.15, unidad: 'litro' },
    { id: 'sal', cantidad: 0.015, unidad: 'kg' },
    { id: 'oregano_seco', cantidad: 0.003, unidad: 'kg' },
  ],
  aprendizajes: [
    'fritura de tortillas para enchiladas',
    'preparación de salsa de chiles secos',
    'cocción de papas y zanahorias',
    'montaje de enchiladas',
    'cocina tradicional de Guanajuato',
  ],
  tecnicas: ['salsa-roja', 'rehidratar-chiles', 'fritura', 'equilibrio-sabores'],
  pasos: [
    {
      numero: 1,
      titulo: 'Prepara la salsa roja',
      descripcion:
        'Tuesta los chiles guajillo y ancho 30 segundos por lado. Rehidrata 15 minutos en agua caliente. Licua con ajo, cebolla, orégano, vinagre y sal. Cuela.',
      tiempo: '20 minutos',
      consejo:
        'El vinagre da un toque ácido que equilibra el dulzor de los chiles.',
      porQue:
        'La salsa de chiles secos es la firma de las enchiladas mineras.',
      mensajeChef:
        'Los chiles se tuestan, no se queman: el sabor depende de eso.',
      señalCorrecta:
        'Salsa roja espesa, brillante, con aroma a chile tostado.',
      errorEvitar:
        'Tostar en exceso (amargor) o no colar (textura irregular).',
    },
    {
      numero: 2,
      titulo: 'Cuece las papas y zanahorias',
      descripcion:
        'Pela las papas y zanahorias y córtalas en rodajas. Cuécelas en agua con sal 10 minutos, hasta que estén tiernas pero firmes. Escurre.',
      tiempo: '15 minutos',
      consejo:
        'No las sobrecuezas: deben mantener la forma.',
      porQue:
        'Las papas y zanahorias son el acompañamiento tradicional.',
      mensajeChef:
        'Las verduras se cuecen al dente, no blandas.',
      señalCorrecta:
        'Papas y zanahorias tiernas, firmes.',
      errorEvitar:
        'Cocer en exceso (se deshacen).',
    },
    {
      numero: 3,
      titulo: 'Fríe las tortillas',
      descripcion:
        'Pasa las tortillas por aceite caliente 10 segundos por lado, hasta que se ablanden. Escurre.',
      tiempo: '10 minutos',
      consejo:
        'No las frías demasiado: solo se ablandan para que no se rompan.',
      porQue:
        'La fritura rápida evita que las tortillas se rompan al enrollar.',
      mensajeChef:
        'Las tortillas se ablandan, no se fríen.',
      señalCorrecta:
        'Tortillas suaves, flexibles.',
      errorEvitar:
        'Freír demasiado (se endurecen).',
    },
    {
      numero: 4,
      titulo: 'Rellena y baña',
      descripcion:
        'Rellena cada tortilla con queso fresco y cebolla picada. Enróllala y colócala en un plato. Baña con la salsa caliente. Acompaña con papas y zanahorias.',
      tiempo: '10 minutos',
      consejo:
        'La salsa debe estar caliente al servir.',
      porQue:
        'El contraste de temperatura y textura es parte del plato.',
      mensajeChef:
        'Las enchiladas se bañan al momento de servir.',
      señalCorrecta:
        'Enchiladas cubiertas de salsa roja, con papas y zanahorias.',
      errorEvitar:
        'Servir con salsa fría (no se integra).',
    },
  ],
  historiaChef:
    'Las enchiladas mineras son originarias de Guanajuato, específicamente de la región minera de Guanajuato capital y Mineral de Pozos. Se crearon como platillo para los mineros: económico, contundente y lleno de sabor. La receta tradicional lleva queso fresco, cebolla, papas, zanahorias y salsa de chiles secos.',
  trucoChef:
    'El vinagre en la salsa es clave: da acidez que equilibra el dulzor de los chiles. Las tortillas deben pasarse por aceite caliente solo unos segundos para que se ablanden sin endurecerse.',
  tip:
    'Si quieres enchiladas más suaves, agrega un poco de caldo de pollo a la salsa antes de servir.',
  sustituciones: [
    { falta: 'queso_fresco', reemplazo: 'queso panela o queso oaxaca' },
    { falta: 'chile_ancho', reemplazo: 'chile guajillo adicional' },
    { falta: 'vinagre', reemplazo: 'jugo de limón o naranja agria' },
  ],
  chefInicio:
    'Hoy vas a preparar enchiladas mineras: tortillas fritas, rellenas de queso y cebolla, bañadas en salsa de chiles secos, con papas y zanahorias. Un platillo tradicional de Guanajuato.',
  chefFinal:
    'Listo. Tienes enchiladas mineras con salsa roja brillante, queso fresco y verduras. ¡A disfrutarlas!',
  erroresComunes: [
    'Tostar demasiado los chiles (amargor)',
    'Freír demasiado las tortillas (se endurecen)',
    'Cocer en exceso las verduras',
    'Servir con salsa fría',
  ],
  señalesExito: {
    vista: 'Enchiladas cubiertas de salsa roja, con papas y zanahorias.',
    olor: 'Aroma a chile tostado, vinagre y especias.',
    textura: 'Tortillas suaves, salsa brillante, verduras firmes.',
  },
  rescates: [
    {
      problema: 'Las enchiladas se rompieron',
      solucion:
        'Las tortillas se frieron demasiado o se bañaron con salsa muy caliente. Para la próxima, fríelas solo unos segundos y deja que la salsa enfríe un poco antes de bañar.',
    },
    {
      problema: 'La salsa quedó amarga',
      solucion:
        'Los chiles se tostaron demasiado. Agrega un poco más de azúcar o vinagre para equilibrar.',
    },
  ],
  tags: ['mexicana', 'guanajuato', 'enchiladas', 'mineras', 'chiles-secos'],
  popularidad: 89,
};