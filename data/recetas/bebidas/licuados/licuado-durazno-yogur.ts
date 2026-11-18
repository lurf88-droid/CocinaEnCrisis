import type { Receta } from '@/types/receta';

export const LICUADO_DURAZNO_YOGUR: Receta = {
  id: 'licuado-durazno-yogur',
  titulo: 'Licuado de durazno con yogur',
  imagen: require('../../../../assets/images/recetas/bebidas/licuados/licuado-durazno-yogur.webp'),
  descripcion: 'Cremoso, dulce y con un toque ácido del yogur que lo hace refrescante. Perfecto para la temporada de duraznos.',
  cocina: 'internacional',
  tecnicaPrincipal: 'licuado con yogur y fruta',
  categoria: 'bebida',
  rolCulinario: 'bebida',
  porciones: 2,
  tiempoMinutos: 6,
  dificultad: 'facil',
  nivelChef: 1,
  aprendizajes: ['uso de yogur en licuados', 'balance dulce-ácido'],
  ingredientes: [
    { id: 'durazno', cantidad: 0.300, unidad: 'kg' },
    { id: 'yogur', cantidad: 0.150, unidad: 'kg' },
    { id: 'leche', cantidad: 0.200, unidad: 'litro' },
    { id: 'miel', cantidad: 0.010, unidad: 'kg' },
    { id: 'hielo', cantidad: 0.100, unidad: 'kg' },
  ],
  pasos: [
    { numero: 1, titulo: 'Prepara el durazno', descripcion: 'Lava el durazno y córtalo. Puedes dejarlo con cáscara si está bien lavado.', tiempo: '2 minutos', nivelImportancia: 'clave' },
    { numero: 2, titulo: 'Licúa', descripcion: 'Licúa el yogur, la leche, el durazno y la miel hasta que quede cremoso.', tiempo: '2 minutos', porQue: 'El yogur aporta textura y un sabor ligeramente ácido que equilibra el dulzor del durazno.', señalCorrecta: 'Color melocotón, textura espesa.', nivelImportancia: 'critico' },
    { numero: 3, titulo: 'Sirve', descripcion: 'Sirve con hielo y decora con una rebanada de durazno.', tiempo: '2 minutos' },
  ],
  tip: 'Si los duraznos están muy ácidos, agrega un plátano para endulzar.',
  ahorro: 'Rinde 2 vasos por menos de $30 MXN.',
  errorComun: 'Usar duraznos en almíbar; tienen demasiada azúcar y el sabor es artificial.',
  popularidad: 86,
  tags: ['vegetariano', 'bebida', 'licuado', 'desayuno', 'temporada'],
 
  historiaChef: 'El durazno llegó a México en la época colonial y hoy es una de las frutas de temporada más esperadas del año.',
  trucoChef: 'Un toque de jengibre fresco rallado le da un sabor más complejo.',
  sustituciones: [{ falta: 'durazno', reemplazo: 'nectarina, chabacano o mango' }],
  chefInicio: 'Hoy vamos a hacer un licuado de durazno con yogur, una combinación que enamora.',
  chefFinal: '¡Listo! Cremoso, dulce y con un toque ácido perfecto.',
  señalesExito: { vista: 'Color melocotón, textura espesa.', olor: 'Aroma a durazno fresco.', textura: 'Cremosa con acidez equilibrada.' },
  rescates: [
    { problema: 'Quedó muy líquido', solucion: 'Agrega más yogur y licúa.' },
    { problema: 'Sabe muy ácido', solucion: 'Agrega más miel o un plátano.' },
  ]
};