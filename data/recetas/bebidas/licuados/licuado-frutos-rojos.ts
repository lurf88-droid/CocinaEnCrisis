import type { Receta } from '@/types/receta';

export const LICUADO_FRUTOS_ROJOS: Receta = {
  id: 'licuado-frutos-rojos',
  titulo: 'Licuado de frutos rojos',
  imagen: require('../../../../assets/images/recetas/bebidas/licuados/licuado-frutos-rojos.webp'),
  descripcion: 'Un clásico de las cafeterías, pero hecho en casa. Lleno de antioxidantes, color vibrante y sabor dulce con acidez justa.',
  cocina: 'internacional',
  tecnicaPrincipal: 'licuado de frutos rojos y yogur',
  categoria: 'bebida',
  rolCulinario: 'bebida',
  porciones: 2,
  tiempoMinutos: 5,
  dificultad: 'facil',
  nivelChef: 1,
  aprendizajes: ['combinación de frutos rojos', 'uso de yogur para textura'],
  ingredientes: [
    { id: 'fresa', cantidad: 0.100, unidad: 'kg' },
    { id: 'arandano', cantidad: 0.050, unidad: 'kg' },
    { id: 'yogur', cantidad: 0.150, unidad: 'kg' },
    { id: 'leche', cantidad: 0.200, unidad: 'litro' },
    { id: 'miel', cantidad: 0.010, unidad: 'kg' },
    { id: 'hielo', cantidad: 0.100, unidad: 'kg' },
  ],
  pasos: [
    { numero: 1, titulo: 'Prepara los frutos rojos', descripcion: 'Lava las fresas, retira el rabo y pártelas. Lava los arándanos.', tiempo: '2 minutos', nivelImportancia: 'clave' },
    { numero: 2, titulo: 'Licúa', descripcion: 'Licúa la leche, el yogur, los frutos rojos y la miel hasta que quede terso.', tiempo: '2 minutos', porQue: 'El yogur aporta cremosidad y un toque ácido que equilibra los frutos.', señalCorrecta: 'Color rojo intenso, textura cremosa.', nivelImportancia: 'critico' },
    { numero: 3, titulo: 'Sirve', descripcion: 'Sirve con hielo y decora con arándanos enteros.', tiempo: '1 minuto' },
  ],
  tip: 'Si no tienes yogur, usa leche y un poco más de fruta.',
  ahorro: 'Rinde 2 vasos por menos de $35 MXN.',
  errorComun: 'Usar frutos rojos congelados sin descongelar; el licuado queda muy frío y aguado.',
  popularidad: 92,
  tags: ['vegetariano', 'bebida', 'licuado', 'saludable', 'frutos_rojos'],
  
  historiaChef: 'Los frutos rojos son ricos en antioxidantes y su popularidad en licuados creció con la cultura del bienestar en los años 2000.',
  trucoChef: 'Una cucharadita de chía encima aporta textura y nutrientes extra.',
  sustituciones: [{ falta: 'yogur', reemplazo: 'crema o leche evaporada' }],
  chefInicio: 'Hoy vamos a hacer un licuado de frutos rojos de color intenso y sabor delicioso.',
  chefFinal: '¡Mira ese color! Rojo intenso y lleno de sabor.',
  señalesExito: { vista: 'Color rojo intenso con textura cremosa.', olor: 'Aroma a fresa y arándano.', textura: 'Cremosa con acidez justa.' },
  rescates: [
    { problema: 'Quedó muy ácido', solucion: 'Agrega más miel o un plátano.' },
    { problema: 'Quedó muy líquido', solucion: 'Agrega más yogur y licúa.' },
  ]
};