import type { Receta } from '@/types/receta';

export const SOPA_TARASCA: Receta = {
  id: 'sopa-tarasca',
  titulo: 'Sopa tarasca',
  imagen: require('../../../assets/images/recetas/sopa-tarasca.webp'),
  descripcion:
    'Sopa michoacana de jitomate y frijol con chile pasilla, servida con tiras de tortilla frita, crema y queso. Un platillo que enseña a construir una sopa espesa con frijol y a freír tiras de tortilla.',
  cocina: 'mexicana',
  tecnicaPrincipal: 'sopa espesa con frijol y salsa roja de chile pasilla',
  nivelChef: 3,
  categoria: 'comida',
  rolCulinario: 'plato_principal',
  porciones: 4,
  tiempoMinutos: 45,
  dificultad: 'media',
  ingredientes: [
    { id: 'jitomate', cantidad: 0.5, unidad: 'kg' },
    { id: 'frijol_negro', cantidad: 0.3, unidad: 'kg' },
    { id: 'chile_pasilla', cantidad: 3, unidad: 'pieza' },
    { id: 'cebolla_blanca', cantidad: 0.15, unidad: 'kg' },
    { id: 'ajo', cantidad: 3, unidad: 'pieza' },
    { id: 'tortilla_maiz', cantidad: 6, unidad: 'pieza' },
    { id: 'aceite_vegetal', cantidad: 0.06, unidad: 'litro' },
    { id: 'epazote', cantidad: 0.01, unidad: 'kg' },
    { id: 'caldo_pollo', cantidad: 1, unidad: 'litro' },
    { id: 'queso_oaxaca', cantidad: 0.1, unidad: 'kg' },
    { id: 'crema', cantidad: 0.1, unidad: 'litro' },
    { id: 'sal', cantidad: 0.005, unidad: 'kg' },
  ],
  aprendizajes: [
    'salsa roja',
    'fritura controlada',
    'sopa espesa con legumbres',
    'rehidratar chiles secos',
    'cocina michoacana',
  ],
  tecnicas: ['salsa-roja', 'fritura', 'rehidratar-chiles', 'guiso-tradicional'],
  pasos: [
    {
      numero: 1,
      titulo: 'Rehidrata los chiles pasilla',
      descripcion:
        'Remoja los chiles pasilla en agua caliente 15 minutos. Escurre, retira semillas y venas.',
      tiempo: '15 minutos',
      consejo: 'El agua caliente, no hirviendo: si hierve, los chiles amargan.',
      porQue: 'La rehidratación hace que los chiles se muelan en una pasta tersa.',
      mensajeChef: 'El chile pasilla se respeta.',
      señalCorrecta: 'Chiles suaves, flexibles, sin semillas.',
      errorEvitar: 'Agua fría (no rehidrata) o hirviendo (amarga).',
    },
    {
      numero: 2,
      titulo: 'Tuesta los chiles y asa los jitomates',
      descripcion:
        'Tuesta ligeramente los chiles pasilla en comal. Asa jitomates y cebolla hasta que tengan manchas negras.',
      tiempo: '8 minutos',
      consejo: 'El tatemado ligero da sabor ahumado; no los quemes.',
      porQue: 'El tatemado desarrolla dulzor y aroma en el jitomate y el chile.',
      mensajeChef: 'El fuego también sazona.',
      señalCorrecta: 'Jitomates y cebolla con manchas, chiles aromáticos.',
      errorEvitar: 'Quemar los ingredientes (amargan).',
    },
    {
      numero: 3,
      titulo: 'Licúa la base de la sopa',
      descripcion:
        'Licúa jitomates asados, cebolla, ajo, chiles pasilla, frijol negro cocido y un poco de caldo. Cuela si quieres textura fina.',
      tiempo: '5 minutos',
      consejo: 'Prueba antes de cocer: debe saber a jitomate, frijol y chile claros.',
      porQue: 'El frijol espesa la sopa de forma natural, sin necesidad de harina.',
      mensajeChef: 'La sopa tarasca ya tiene cuerpo antes de cocerse.',
      señalCorrecta: 'Mezcla tersa, color rojo oscuro, aroma a chile y frijol.',
      errorEvitar: 'Muy espesa (se pega) o muy líquida (pierde textura).',
    },
    {
      numero: 4,
      titulo: 'Sofríe la base',
      descripcion:
        'En olla, calienta aceite y vierte la mezcla. Cocina 8 minutos a fuego medio hasta que cambie de color y espese.',
      tiempo: '8 minutos',
      consejo: 'Cocer la salsa elimina acidez cruda y concentra.',
      porQue: 'El sofrito integra los sabores y prepara la sopa para recibir el caldo.',
      mensajeChef: 'El sofrito transforma.',
      señalCorrecta: 'Mezcla espesa, color oscuro, aroma cocinado.',
      errorEvitar: 'Agregar caldo sin sofreír primero.',
    },
    {
      numero: 5,
      titulo: 'Agrega caldo y epazote',
      descripcion:
        'Incorpora el caldo de pollo caliente y el epazote. Cocina 10 minutos a fuego medio, moviendo de vez en cuando.',
      tiempo: '10 minutos',
      consejo: 'El epazote da aroma mexicano; si no lo tienes, usa cilantro al final.',
      porQue: 'El caldo da cuerpo y el epazote perfume al platillo.',
      mensajeChef: 'El epazote es el alma de muchas sopas mexicanas.',
      señalCorrecta: 'Sopa con cuerpo, aroma a epazote, sin grumos.',
      errorEvitar: 'Caldo frío (se corta la mezcla) o sin epazote (pierde identidad).',
    },
    {
      numero: 6,
      titulo: 'Fríe tiras de tortilla',
      descripcion:
        'Corta tortillas en tiras y fríelas en aceite caliente hasta que estén doradas y crujientes. Escurre en papel.',
      tiempo: '6 minutos',
      consejo: 'Tiras finas y aceite caliente: si se doran muy rápido, el aceite está muy caliente.',
      porQue: 'Las tiras de tortilla son el contraste crujiente de la sopa.',
      mensajeChef: 'La sopa también se come con los ojos.',
      señalCorrecta: 'Tiras doradas, crujientes, sin grasa.',
      errorEvitar: 'Freír poco o quemarlas.',
    },
    {
      numero: 7,
      titulo: 'Sirve con crema, queso y tortilla',
      descripcion:
        'Sirve la sopa caliente y corona con tiras de tortilla, crema, queso rayado y un poco de chile pasilla molido.',
      tiempo: '3 minutos',
      consejo: 'La crema y el queso se agregan al servir, no antes.',
      porQue: 'La crema suaviza el picor y el queso aporta sal y textura.',
      mensajeChef: 'Listo. Michoacán en un plato.',
      señalCorrecta: 'Sopa caliente con guarniciones frescas, aroma a chile y epazote.',
      errorEvitar: 'Servir fría o sin guarniciones.',
    },
  ],
  historiaChef:
    'La sopa tarasca es un platillo emblemático de Michoacán, especialmente de la región de Pátzcuaro. Su nombre viene de los tarascos, pueblo originario de la zona. Combina jitomate, frijol, chile pasilla y epazote, con guarniciones de tortilla frita, crema y queso.',
  trucoChef:
    'El frijol cocido hace de espesante natural: no necesitas harina ni maicena. Aprovecha el caldo de cocción del frijol para más sabor.',
  tip: 'Si quieres una versión más ligera, usa menos frijol y más caldo. Si quieres más contundente, agrega más frijol.',
  sustituciones: [
    { falta: 'frijol_negro', reemplazo: 'frijol rojo o bayo cocido' },
    { falta: 'chile_pasilla', reemplazo: 'chile ancho o guajillo (sabor diferente, pero funciona)' },
    { falta: 'epazote', reemplazo: 'cilantro fresco al servir' },
  ],
  chefInicio:
    'Hoy vas a preparar una sopa tarasca michoacana: jitomate, frijol, chile pasilla y tortilla frita. Aprenderás a espesar una sopa con frijol y a freír tiras de tortilla.',
  chefFinal:
    'Listo. Tienes una sopa tarasca con cuerpo, aroma a epazote y guarniciones crujientes. Un pedazo de Michoacán en tu cocina.',
  erroresComunes: [
    'No rehidratar bien los chiles',
    'Quemar el chile o el jitomate al tatemar',
    'No sofreír la base antes de agregar el caldo',
    'Servir sin las tiras de tortilla',
  ],
  señalesExito: {
    vista: 'Sopa roja espesa con tiras de tortilla doradas, crema y queso.',
    olor: 'Aroma a chile pasilla, epazote y frijol.',
    textura: 'Sopa con cuerpo, no aguada; tiras crujientes.',
  },
  rescates: [
    {
      problema: 'La sopa quedó muy espesa',
      solucion: 'Agrega caldo caliente poco a poco hasta lograr la consistencia.',
    },
    {
      problema: 'Quedó muy picante',
      solucion: 'Agrega más crema, queso o un poco de caldo.',
    },
  ],
  tags: ['mexicana', 'michoacan', 'bajio', 'sopa', 'frijol', 'chile', 'regional'],
  popularidad: 90,
};