// data/recetas/mexicana/sopa-de-mariscos.ts
import type { Receta } from '@/types/receta';

export const SOPA_DE_MARISCOS: Receta = {
  id: 'sopa-de-mariscos',
  titulo: 'Sopa de mariscos (siete mares)',
  imagen: require('../../../assets/images/recetas/sopa-de-mariscos.webp'),
  descripcion:
    'Caldo de tomate con camarones, pulpo, callo de hacha, almejas y pescado, sazonado con chile guajillo, ajo, cebolla y hierbas. Un platillo emblemático de las costas mexicanas que enseña a preparar un caldo de mariscos y a cocer mariscos sin sobrecocerlos.',
  cocina: 'mexicana',
  tecnicaPrincipal: 'caldo de mariscos con chile guajillo',
  nivelChef: 3,
  categoria: 'comida',
  rolCulinario: 'plato_principal',
  porciones: 6,
  tiempoMinutos: 60,
  dificultad: 'media',
  ingredientes: [
    { id: 'camaron-mediano', cantidad: 0.5, unidad: 'kg' },
    { id: 'pulpo', cantidad: 0.3, unidad: 'kg' },
    { id: 'callo_hacha', cantidad: 0.3, unidad: 'kg' },
    { id: 'almeja', cantidad: 0.3, unidad: 'kg' },
    { id: 'pescado', cantidad: 0.3, unidad: 'kg' },
    { id: 'jitomate', cantidad: 0.5, unidad: 'kg' },
    { id: 'chile_guajillo', cantidad: 4, unidad: 'pieza' },
    { id: 'cebolla_blanca', cantidad: 1, unidad: 'pieza' },
    { id: 'ajo', cantidad: 4, unidad: 'pieza' },
    { id: 'laurel', cantidad: 3, unidad: 'pieza' },
    { id: 'oregano_seco', cantidad: 0.005, unidad: 'kg' },
    { id: 'limon', cantidad: 4, unidad: 'pieza' },
    { id: 'cilantro', cantidad: 0.05, unidad: 'kg' },
    { id: 'aceite_vegetal', cantidad: 0.05, unidad: 'litro' },
    { id: 'sal', cantidad: 0.02, unidad: 'kg' },
    { id: 'tostada_maiz', cantidad: 12, unidad: 'pieza' },
  ],
  aprendizajes: [
    'preparación de caldo de mariscos',
    'cocción de mariscos sin sobrecocerlos',
    'elaboración de caldo rojo con chile guajillo',
    'servicio con guarniciones frescas',
    'cocina costeña mexicana',
  ],
  tecnicas: ['salsa-roja', 'rehidratar-chiles', 'equilibrio-sabores'],
  pasos: [
    {
      numero: 1,
      titulo: 'Prepara el caldo base',
      descripcion:
        'Sofríe cebolla y ajo en aceite. Agrega jitomate picado y cocina 5 minutos. Agrega agua, laurel, orégano y sal. Cocina 15 minutos.',
      tiempo: '20 minutos',
      consejo:
        'El caldo base debe ser sabroso antes de agregar los mariscos.',
      porQue:
        'El caldo base define el sabor de la sopa.',
      mensajeChef:
        'El caldo se prepara antes de los mariscos: cada cosa a su tiempo.',
      señalCorrecta:
        'Caldo rojo, aromático, con sabor a jitomate y hierbas.',
      errorEvitar:
        'No sazonar el caldo antes (los mariscos no dan sabor).',
    },
    {
      numero: 2,
      titulo: 'Agrega los chiles',
      descripcion:
        'Tuesta y rehidrata los chiles guajillo. Licua con un poco de caldo. Cuela y agrega al caldo.',
      tiempo: '15 minutos',
      consejo:
        'La salsa de chile guajillo da color y sabor al caldo.',
      porQue:
        'El chile guajillo es la firma de la sopa de mariscos.',
      mensajeChef:
        'El chile guajillo da color y sabor: es la firma del plato.',
      señalCorrecta:
        'Caldo rojo brillante, con aroma a chile.',
      errorEvitar:
        'Tostar en exceso (amargor).',
    },
    {
      numero: 3,
      titulo: 'Cuece los mariscos',
      descripcion:
        'Agrega los mariscos en orden: primero los que tardan más (pulpo, callo), luego camarones, almejas y pescado. Cocina hasta que estén cocidos.',
      tiempo: '15 minutos',
      consejo:
        'No sobrecuezas los mariscos: se vuelven gomosos.',
      porQue:
        'Cada marisco tiene su tiempo de cocción.',
      mensajeChef:
        'Los mariscos se cuecen al final: no antes.',
      señalCorrecta:
        'Mariscos cocidos, caldo rojo, aroma a mariscos.',
      errorEvitar:
        'Cocer en exceso (mariscos gomosos).',
    },
    {
      numero: 4,
      titulo: 'Sirve',
      descripcion:
        'Sirve caliente con cilantro, limón y tostadas.',
      tiempo: '5 minutos',
      consejo:
        'El cilantro y el limón se agregan al momento de servir.',
      porQue:
        'El contraste de sabores frescos y caldo caliente es parte del plato.',
      mensajeChef:
        'La sopa de mariscos se sirve caliente, con cilantro y limón.',
      señalCorrecta:
        'Caldo rojo, mariscos visibles, cilantro y limón.',
      errorEvitar:
        'Servir sin cilantro o limón.',
    },
  ],
  historiaChef:
    'La sopa de mariscos es un platillo tradicional de las costas mexicanas, especialmente de Veracruz, Sinaloa y Baja California. La técnica de cocer mariscos en un caldo de tomate y chile es prehispánica; con la llegada de los españoles se incorporaron el limón y las especias.',
  trucoChef:
    'Los mariscos se agregan al final y se cuecen poco tiempo: se vuelven gomosos si se sobrecuecen. El caldo base debe ser sabroso antes de agregar los mariscos.',
  tip:
    'Si no tienes todos los mariscos, usa los que tengas: la sopa es flexible.',
  sustituciones: [
    { falta: 'callo_hacha', reemplazo: 'callo de almeja o vieira' },
    { falta: 'pulpo', reemplazo: 'calamar' },
    { falta: 'almeja', reemplazo: 'mejillón' },
  ],
  chefInicio:
    'Hoy vas a preparar una sopa de mariscos: caldo rojo con camarones, pulpo, callo, almejas y pescado. Un platillo emblemático de las costas mexicanas.',
  chefFinal:
    'Listo. Tienes una sopa de mariscos con caldo rojo, mariscos tiernos y aroma a chile. ¡A disfrutarla caliente!',
  erroresComunes: [
    'Cocer los mariscos en exceso (se vuelven gomosos)',
    'No sazonar el caldo antes',
    'Tostar demasiado los chiles',
    'Servir sin cilantro o limón',
  ],
  señalesExito: {
    vista: 'Caldo rojo, mariscos visibles, cilantro y limón.',
    olor: 'Aroma a mariscos, chile y hierbas.',
    textura: 'Mariscos tiernos, caldo con cuerpo.',
  },
  rescates: [
    {
      problema: 'Los mariscos quedaron gomosos',
      solucion:
        'Se cocieron demasiado. Sirve de inmediato: el caldo caliente ayuda a suavizarlos.',
    },
    {
      problema: 'El caldo quedó insípido',
      solucion:
        'Falta sazón. Agrega sal, un poco más de chile guajillo o jugo de limón.',
    },
  ],
  tags: ['mexicana', 'mariscos', 'sopa', 'costa', 'siete-mares'],
  popularidad: 86,
};