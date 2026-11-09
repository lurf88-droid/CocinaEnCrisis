import type { Receta } from '@/types/receta';

export const CAPUCHINO_CASERO: Receta = {
  id: 'capuchino-casero',
  titulo: 'Capuchino casero',
  imagen: require('../../../../assets/images/recetas/bebidas/cafes/capuchino-casero.webp'),
  descripcion: 'Un capuchino de cafetería sin máquina de espresso. Café fuerte, leche vaporizada y espuma cremosa, hecho con lo que tengas en casa.',
  cocina: 'italiana',
  tecnicaPrincipal: 'vaporización de leche y emulsión',
  categoria: 'bebida',
  rolCulinario: 'bebida',
  porciones: 2,
  tiempoMinutos: 10,
  dificultad: 'media',
  nivelChef: 2,
  aprendizajes: ['vaporizar leche', 'hacer espuma sin máquina', 'proporción espresso-leche-espuma'],
  ingredientes: [
    { id: 'cafe', cantidad: 0.020, unidad: 'kg' },
    { id: 'leche', cantidad: 0.200, unidad: 'litro' },
    { id: 'azucar', cantidad: 0.010, unidad: 'kg' },
    { id: 'canela', cantidad: 0.002, unidad: 'kg' },
  ],
  pasos: [
    { numero: 1, titulo: 'Prepara el café concentrado', descripcion: 'Prepara un café muy concentrado (como espresso): 20g de café en 100ml de agua.', tiempo: '3 minutos', nivelImportancia: 'clave' },
    { numero: 2, titulo: 'Vaporiza la leche', descripcion: 'Calienta la leche en una olla hasta 65°C. Con un batidor de mano o un frasco, agita enérgicamente hasta crear espuma.', tiempo: '4 minutos', porQue: 'La leche debe hacer espuma sin hervir; si hierve pierde textura.', señalCorrecta: 'Espuma densa y brillante que cubre la superficie.', nivelImportancia: 'critico' },
    { numero: 3, titulo: 'Ensambla', descripcion: 'Sirve el café en tazas, agrega la leche vaporizada y corona con la espuma. Espolvorea canela.', tiempo: '2 minutos', chefPregunta: '¿Cuál es la proporción clásica de un capuchino?', respuestaEsperada: 'Un tercio espresso, un tercio leche vaporizada, un tercio espuma de leche.', nivelImportancia: 'clave' },
  ],
  tip: 'Si tienes prensa francesa, puedes espumar la leche moviendo el émbolo rápido.',
  ahorro: 'Rinde 2 capuchinos por menos de $15 MXN.',
  errorComun: 'Hervir la leche y que la espuma se deshaga.',
  popularidad: 94,
  tags: ['vegetariano', 'bebida', 'cafe', 'italiano'],
  
  historiaChef: 'El capuchino nació en Italia en el siglo XVII, nombrado por el color de los hábitos de los frailes capuchinos.',
  trucoChef: 'Usa leche entera fría, produce más espuma que la descremada.',
  sustituciones: [{ falta: 'leche', reemplazo: 'leche de avena o almendra' }],
  chefInicio: 'Hoy hacemos capuchino en casa, sin máquina de espresso.',
  chefFinal: '¡Mira esa espuma! Un capuchino de cafetería, sin salir de casa.',
  señalesExito: { vista: 'Café marrón con capa de espuma blanca arriba.', olor: 'Aroma a café y leche tostada.', textura: 'Espuma densa y cremosa.' },
  rescates: [
    { problema: 'No se formó espuma', solucion: 'La leche estaba muy caliente o muy fría. Debe estar entre 60-65°C al batir.' },
    { problema: 'Sabe muy amargo', solucion: 'Reduce el café o agrega más leche.' },
  ]
};