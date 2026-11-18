import type { Receta } from '@/types/receta';

export const LICUADO_CHOCOLATE_PLATANO: Receta = {
  id: 'licuado-chocolate-platano',
  titulo: 'Malteada de chocolate y plátano',
  imagen: require('../../../../assets/images/recetas/bebidas/licuados/licuado-chocolate-platano.webp'),
  descripcion: 'El capricho perfecto: cremoso, dulce y con todo el sabor del chocolate. Una malteada que compite con cualquier cafetería.',
  cocina: 'internacional',
  tecnicaPrincipal: 'licuado tipo malteada',
  categoria: 'bebida',
  rolCulinario: 'postre',
  porciones: 2,
  tiempoMinutos: 5,
  dificultad: 'facil',
  nivelChef: 1,
  aprendizajes: ['textura de malteada', 'uso de plátano congelado'],
  ingredientes: [
    { id: 'platano', cantidad: 2, unidad: 'pieza' },
    { id: 'leche', cantidad: 0.300, unidad: 'litro' },
    { id: 'chocolate', cantidad: 0.050, unidad: 'kg' },
    { id: 'azucar', cantidad: 0.010, unidad: 'kg' },
    { id: 'hielo', cantidad: 0.100, unidad: 'kg' },
  ],
  pasos: [
    { numero: 1, titulo: 'Congela el plátano', descripcion: 'Corta el plátano en rodajas y congélalo al menos 2 horas (o usa plátano congelado).', tiempo: '2 horas', consejo: 'El plátano congelado es el secreto de una textura espesa sin necesidad de hielo.', nivelImportancia: 'critico' },
    { numero: 2, titulo: 'Licúa', descripcion: 'Licúa la leche, el plátano congelado, el chocolate derretido y el azúcar hasta que quede espeso.', tiempo: '2 minutos', porQue: 'El chocolate debe estar derretido y tibio para integrarse bien.', señalCorrecta: 'Color marrón oscuro, textura de malteada espesa.', nivelImportancia: 'clave' },
    { numero: 3, titulo: 'Sirve', descripcion: 'Sirve en vasos altos con popote y chispas de chocolate encima.', tiempo: '1 minuto' },
  ],
  tip: 'Si la quieres aún más espesa, usa crema en lugar de leche.',
  ahorro: 'Rinde 2 malteadas por menos de $30 MXN.',
  errorComun: 'Usar chocolate caliente; puede cuajar la leche y arruinar la textura.',
  popularidad: 94,
  tags: ['vegetariano', 'bebida', 'licuado', 'postre', 'rapida'],

  historiaChef: 'Las malteadas llegaron a México con los restaurantes americanos de los años 50, y el plátano se convirtió en el complemento favorito.',
  trucoChef: 'Un toque de extracto de vainilla o una pizca de sal realza el sabor del chocolate.',
  sustituciones: [{ falta: 'chocolate', reemplazo: '2 cucharadas de cacao en polvo' }],
  chefInicio: 'Hoy vamos a hacer una malteada que va a competir con la de tu cafetería favorita.',
  chefFinal: '¡Mira qué espesor! Esto es puro placer en un vaso.',
  señalesExito: { vista: 'Color marrón oscuro, textura espesa.', olor: 'Aroma a chocolate y plátano.', textura: 'Cremosa y espesa como malteada.' },
  rescates: [
    { problema: 'Quedó muy líquida', solucion: 'Agrega más plátano congelado y licúa.' },
    { problema: 'Sabe muy simple', solucion: 'Agrega más chocolate o una pizca de sal.' },
  ]
};