// data/recetas/mexicana/pescado-a-la-talla.ts
import type { Receta } from '@/types/receta';

export const PESCADO_A_LA_TALLA: Receta = {
  id: 'pescado-a-la-talla',
  titulo: 'Pescado a la talla',
  imagen: require('../../../assets/images/recetas/pescado-a-la-talla.webp'),
  descripcion:
    'Pescado abierto en mariposa, marinado en una pasta de chiles guajillo y ancho con ajo, orégano y limón, y asado a las brasas hasta que la piel cruje. Se sirve con una segunda marinada roja y otra verde, para que cada comensal combine sabores a su gusto. Una técnica costeña de Guerrero que enseña a abrir un pescado entero, a marinar en dos tiempos y a asar a fuego directo.',
  cocina: 'mexicana',
  tecnicaPrincipal: 'marinado en pasta de chiles y asado a las brasas',
  nivelChef: 3,
  categoria: 'comida',
  rolCulinario: 'plato_principal',
  porciones: 4,
  tiempoMinutos: 55,
  dificultad: 'media',
  ingredientes: [
    { id: 'pescado_entero', cantidad: 1.2, unidad: 'kg' },
    { id: 'chile_guajillo', cantidad: 4, unidad: 'pieza' },
    { id: 'chile_ancho', cantidad: 2, unidad: 'pieza' },
    { id: 'ajo', cantidad: 4, unidad: 'pieza' },
    { id: 'oregano_seco', cantidad: 0.005, unidad: 'kg' },
    { id: 'limon', cantidad: 4, unidad: 'pieza' },
    { id: 'sal', cantidad: 0.015, unidad: 'kg' },
    { id: 'aceite_vegetal', cantidad: 0.06, unidad: 'litro' },
    { id: 'cebolla_blanca', cantidad: 1, unidad: 'pieza' },
    { id: 'cilantro', cantidad: 0.05, unidad: 'kg' },
    { id: 'tortilla_maiz', cantidad: 12, unidad: 'pieza' },
  ],
  aprendizajes: [
    'abrir un pescado en mariposa',
    'marinado en dos tiempos',
    'asar a las brasas con fuego directo',
    'equilibrio entre dos marinadas (roja y verde)',
    'cocina costeña de Guerrero',
  ],
  tecnicas: ['marinado', 'asado-brasas', 'equilibrio-sabores', 'rehidratar-chiles'],
  pasos: [
    {
      numero: 1,
      titulo: 'Prepara la marinada roja',
      descripcion:
        'Rehidrata los chiles guajillo y ancho en agua caliente 15 minutos. Escurre, licua con ajo, orégano, sal, el jugo de 2 limones y un chorrito de aceite. Cuela si quieres textura fina.',
      tiempo: '20 minutos',
      consejo:
        'Tuesta los chiles 30 segundos por lado antes de rehidratar. El sabor se vuelve más profundo.',
      porQue:
        'La marinada roja es el sabor dominante. Si los chiles no se tuestan, queda plana.',
      mensajeChef:
        'La marinada roja es la firma de la talla.',
      señalCorrecta:
        'Pasta color rojo oscuro, brillante, con aroma a chile tostado y ajo.',
      errorEvitar:
        'Rehidratar los chiles en agua fría (no se ablandan) o no colar si quieres textura lisa.',
    },
    {
      numero: 2,
      titulo: 'Abre el pescado en mariposa',
      descripcion:
        'Pide al pescadero que lo abra en mariposa (sin espina central) o hazlo tú con cuchillo filetero: corta a lo largo del lomo, abre como un libro, retira la espina con pinzas. Lava y seca bien.',
      tiempo: '10 minutos',
      consejo:
        'Si no te sientes cómodo abriéndolo, pídelo así en la pescadería. El corte debe ser limpio.',
      porQue:
        'Abrirlo en mariposa permite que la marinada cubra toda la superficie y que se cocine parejo.',
      mensajeChef:
        'Un pescado abierto en mariposa se cocina en la mitad del tiempo y absorbe el doble de sabor.',
      señalCorrecta:
        'Pescado abierto como libro, sin espina, piel intacta.',
      errorEvitar:
        'Romper la piel al abrir o dejar restos de espina.',
    },
    {
      numero: 3,
      titulo: 'Marina el pescado',
      descripcion:
        'Úntale la marinada roja por ambos lados. Colócalo en un recipiente, tapa y refrigera 30 minutos. Mientras, prepara la marinada verde: licua cilantro, cebolla, jugo de limón y un poco de aceite.',
      tiempo: '30 minutos',
      consejo:
        'No lo marines más de 30 minutos: el ácido del limón empieza a cocinar la carne.',
      porQue:
        'El marinado corto da sabor sin modificar la textura del pescado.',
      mensajeChef:
        'El pescado se marina con prisa, no con horas.',
      señalCorrecta:
        'Pescado cubierto de pasta roja, con la piel aún firme.',
      errorEvitar:
        'Dejar el pescado marinando horas: se deshace.',
    },
    {
      numero: 4,
      titulo: 'Asa a las brasas',
      descripcion:
        'Calienta la parrilla a fuego medio-alto. Coloca el pescado abierto con la piel hacia abajo. Asa 6-8 minutos, voltea con cuidado y asa 4-5 minutos más. Pincela con la marinada verde los últimos 2 minutos.',
      tiempo: '15 minutos',
      consejo:
        'No lo muevas los primeros 5 minutos: la piel se pega y se rompe si lo mueves antes.',
      porQue:
        'El fuego directo da ese toque ahumado y crujiente que caracteriza a la talla.',
      mensajeChef:
        'El pescado se asa con paciencia, no con ansiedad.',
      señalCorrecta:
        'Piel crujiente, carne blanca opaca, jugos claros.',
      errorEvitar:
        'Fuego demasiado alto (se quema por fuera, crudo por dentro).',
    },
    {
      numero: 5,
      titulo: 'Sirve con las dos marinadas',
      descripcion:
        'Sirve el pescado con la marinada roja restante por un lado y la verde por el otro. Acompaña con cebolla morada curtida, tortillas calientes y limones.',
      tiempo: '5 minutos',
      consejo:
        'Deja que cada comensal elija su mezcla. La talla es un plato de combinación.',
      porQue:
        'Las dos marinadas contrastan: roja (profunda y picante), verde (fresca y ácida).',
      mensajeChef:
        'La talla se sirve con las dos salsas: el comensal decide.',
      señalCorrecta:
        'Pescado entero, con ambas salsas visibles, tortillas calientes.',
      errorEvitar:
        'Servir sin las dos salsas: pierdes la mitad del platillo.',
    },
  ],
  historiaChef:
    'La talla es un platillo originario de las costas de Guerrero, especialmente de Barra de Coyuca y Zihuatanejo. La técnica de abrir el pescado en mariposa y asarlo a las brasas es prehispánica; la marinada de chiles y el limón son aportación mestiza. Se llama "talla" por la técnica de abrir el pescado en dos, y es el platillo de playa por excelencia: se cocina al aire libre, con leña o carbón, y se come con tortillas hechas a mano.',
  trucoChef:
    'El fuego es clave: debe ser medio, no alto. Si tienes leña de mangle, el aroma es auténtico. La marinada verde debe hacerse al momento para que el cilantro esté fresco; si la haces antes, pierde aroma.',
  tip:
    'Si no tienes brasas, asa el pescado en el horno a 220°C con la piel hacia abajo por 12 minutos y luego 3 minutos con el grill encendido para dorar. No es igual, pero se acerca.',
  sustituciones: [
    { falta: 'pescado_entero', reemplazo: 'filetes gruesos de huachinango, dorado o robalo' },
    { falta: 'chile_guajillo', reemplazo: 'chile ancho o pasilla' },
    { falta: 'limon', reemplazo: 'naranja agria o vinagre blanco' },
  ],
  chefInicio:
    'Hoy vas a preparar un pescado a la talla: abierto en mariposa, marinado en chiles y asado a las brasas. Un plato de playa que huele a leña y a mar.',
  chefFinal:
    'Listo. Tienes un pescado a la talla con la piel crujiente, la carne jugosa y dos marinadas para combinar. Un pedazo de la costa de Guerrero en tu mesa.',
  erroresComunes: [
    'Abrir el pescado sin retirar bien la espina',
    'Marinar demasiado tiempo (se deshace)',
    'Asar a fuego muy alto (se quema por fuera, crudo por dentro)',
    'No servir las dos marinadas',
  ],
  señalesExito: {
    vista: 'Pescado abierto, con la piel dorada y crujiente, dos salsas roja y verde a los lados.',
    olor: 'Aroma a chile tostado, limón y un toque de humo.',
    textura: 'Piel crujiente, carne blanca jugosa que se separa en hojas.',
  },
  rescates: [
    {
      problema: 'El pescado se pegó a la parrilla',
      solucion:
        'No lo moviste antes de tiempo o la parrilla no estaba caliente. Para la próxima, calienta la parrilla 10 minutos antes y engrásala con una cebolla pinchada en un tenedor.',
    },
    {
      problema: 'El pescado quedó seco',
      solucion:
        'Se asó demasiado tiempo. Sirve con un poco de la marinada verde por encima para devolver humedad.',
    },
  ],
  tags: ['mexicana', 'guerrero', 'playa', 'pescado', 'brasa', 'talla'],
  popularidad: 87,
};