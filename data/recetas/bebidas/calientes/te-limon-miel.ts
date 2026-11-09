import type { Receta } from '@/types/receta';

export const TE_LIMON_MIEL: Receta = {
  id: 'te-limon-miel',
  titulo: 'Té de limón con miel',
  imagen: require('../../../../assets/images/recetas/bebidas/calientes/te-limon-miel.webp'),
  descripcion: 'El remedio natural para el resfriado. Caliente, ácido y dulce a la vez. Perfecto para la garganta o para acompañar una tarde tranquila.',
  cocina: 'internacional',
  tecnicaPrincipal: 'infusión con cítricos',
  categoria: 'bebida',
  rolCulinario: 'bebida',
  porciones: 2,
  tiempoMinutos: 5,
  dificultad: 'facil',
  nivelChef: 1,
  aprendizajes: ['temperatura y miel', 'potencia del limón'],
  ingredientes: [
    { id: 'agua', cantidad: 0.500, unidad: 'litro' },
    { id: 'limon', cantidad: 1, unidad: 'pieza' },
    { id: 'miel', cantidad: 0.030, unidad: 'kg' },
  ],
  pasos: [
    { numero: 1, titulo: 'Calienta el agua', descripcion: 'Hierve el agua y deja que baje un poco la temperatura.', tiempo: '3 minutos', porQue: 'La miel pierde propiedades si se agrega al agua hirviendo.', nivelImportancia: 'clave' },
    { numero: 2, titulo: 'Exprime el limón', descripcion: 'Exprime el limón y agrega el jugo al agua caliente.', tiempo: '1 minuto' },
    { numero: 3, titulo: 'Endulza', descripcion: 'Agrega la miel cuando el agua esté tibia. Mueve hasta disolver.', tiempo: '1 minuto', chefPregunta: '¿Por qué la miel no debe hervir?', respuestaEsperada: 'Porque el calor intenso destruye sus enzimas y compuestos aromáticos, además de que puede cristalizarse.', nivelImportancia: 'critico' },
  ],
  tip: 'Agrega una rodaja de jengibre fresco para potenciar el efecto medicinal.',
  ahorro: 'Rinde 2 tazas por menos de $10 MXN.',
  errorComun: 'Agregar la miel al agua hirviendo: pierde propiedades.',
  popularidad: 89,
  tags: ['vegetariano', 'bebida', 'caliente', 'remedios', 'sin_gluten'],
  tipoComida: 'barata',
  historiaChef: 'Este té es un remedio tradicional en todo el mundo. En México se acostumbra con limón, miel y a veces jengibre o canela.',
  trucoChef: 'La ralladura del limón le da un aroma más intenso que solo el jugo.',
  sustituciones: [{ falta: 'miel', reemplazo: 'azúcar o miel de agave' }],
  chefInicio: 'Hoy hacemos té de limón con miel, el remedio que nunca falla.',
  chefFinal: '¡Listo! Una taza que cura el alma.',
  señalesExito: { vista: 'Líquido amarillo pálido, transparente.', olor: 'Aroma cítrico y dulce.', textura: 'Líquida y caliente.' },
  rescates: [
    { problema: 'Sabe muy ácido', solucion: 'Agrega más miel.' },
    { problema: 'Sabe muy dulce', solucion: 'Agrega más limón o agua.' },
  ]
};