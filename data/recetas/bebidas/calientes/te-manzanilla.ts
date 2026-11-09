import type { Receta } from '@/types/receta';

export const TE_MANZANILLA: Receta = {
  id: 'te-manzanilla',
  titulo: 'Té de manzanilla',
  imagen: require('../../../../assets/images/recetas/bebidas/calientes/te-manzanilla.webp'),
  descripcion: 'La infusión relajante por excelencia. Perfecta antes de dormir o para calmar el estómago. Con miel y limón, es el remedio natural de la abuela.',
  cocina: 'internacional',
  tecnicaPrincipal: 'infusión de flores secas',
  categoria: 'bebida',
  rolCulinario: 'bebida',
  porciones: 2,
  tiempoMinutos: 5,
  dificultad: 'facil',
  nivelChef: 1,
  aprendizajes: ['temperatura de infusión', 'tiempo de reposo'],
  ingredientes: [
    { id: 'agua', cantidad: 0.500, unidad: 'litro' },
    { id: 'manzanilla', cantidad: 0.010, unidad: 'kg' },
    { id: 'miel', cantidad: 0.020, unidad: 'kg' },
    { id: 'limon', cantidad: 0.500, unidad: 'pieza' },
  ],
  pasos: [
    { numero: 1, titulo: 'Calienta el agua', descripcion: 'Hierve el agua y deja reposar 1 minuto. Debe estar a 95°C.', tiempo: '3 minutos', porQue: 'El agua hirviendo quema las flores y amarga la infusión.', nivelImportancia: 'clave' },
    { numero: 2, titulo: 'Infusiona', descripcion: 'Agrega la manzanilla y tapa. Deja reposar 3-5 minutos.', tiempo: '4 minutos', nivelImportancia: 'critico', señalCorrecta: 'Color dorado claro, aroma floral.' },
    { numero: 3, titulo: 'Endulza y sirve', descripcion: 'Cuela, agrega miel y unas gotas de limón. Sirve caliente.', tiempo: '1 minuto' },
  ],
  tip: 'No hiervas la manzanilla directamente: pierde sus aceites esenciales.',
  ahorro: 'Rinde 2 tazas por menos de $5 MXN.',
  errorComun: 'Dejar reposar demasiado: la infusión se pone amarga.',
  popularidad: 88,
  tags: ['vegetariano', 'vegano', 'bebida', 'caliente', 'relajante', 'sin_gluten'],
  tipoComida: 'barata',
  historiaChef: 'La manzanilla se ha usado desde la antigüedad por sus propiedades digestivas y relajantes. En México se volvió infaltable en las noches.',
  trucoChef: 'Unas hojas de hierbabuena realzan el sabor floral.',
  sustituciones: [{ falta: 'manzanilla', reemplazo: 'te_de_manzanilla en bolsita' }],
  chefInicio: 'Hoy preparamos té de manzanilla, el abrazo en taza.',
  chefFinal: '¡Perfecto! Una infusión dorada y relajante.',
  señalesExito: { vista: 'Líquido dorado claro y transparente.', olor: 'Aroma floral suave.', textura: 'Líquida y caliente.' },
  rescates: [
    { problema: 'Sabe amargo', solucion: 'Menos tiempo de infusión (3 min máximo).' },
    { problema: 'Muy suave', solucion: 'Agrega más flores o deja reposar 2 min más.' },
  ]
};