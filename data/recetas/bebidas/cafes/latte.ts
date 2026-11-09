import type { Receta } from '@/types/receta';

export const LATTE: Receta = {
  id: 'latte',
  titulo: 'Latte',
  imagen: require('../../../../assets/images/recetas/bebidas/cafes/latte.webp'),
  descripcion: 'El café con leche italiano por excelencia. Suave, cremoso y perfecto para empezar el día.',
  cocina: 'italiana',
  tecnicaPrincipal: 'emulsión de espresso con leche',
  categoria: 'bebida',
  rolCulinario: 'bebida',
  porciones: 2,
  tiempoMinutos: 8,
  dificultad: 'facil',
  nivelChef: 1,
  aprendizajes: ['proporción latte', 'textura de leche', 'temperatura ideal'],
  ingredientes: [
    { id: 'cafe', cantidad: 0.018, unidad: 'kg' },
    { id: 'leche', cantidad: 0.300, unidad: 'litro' },
    { id: 'azucar', cantidad: 0.010, unidad: 'kg' },
  ],
  pasos: [
    { numero: 1, titulo: 'Café concentrado', descripcion: 'Prepara un espresso o café muy concentrado.', tiempo: '2 minutos', nivelImportancia: 'clave' },
    { numero: 2, titulo: 'Calienta la leche', descripcion: 'Calienta la leche hasta 65°C sin hervir. No necesita mucha espuma.', tiempo: '3 minutos', porQue: 'El latte tiene más leche y menos espuma que el capuchino.', nivelImportancia: 'clave' },
    { numero: 3, titulo: 'Ensambla', descripcion: 'Vierte el café en la taza y agrega la leche caliente en hilo. Corona con una capa fina de espuma.', tiempo: '2 minutos' },
  ],
  tip: 'Un latte bien hecho se puede tomar sin azúcar porque la leche endulza naturalmente.',
  ahorro: 'Rinde 2 lattes por menos de $15 MXN.',
  errorComun: 'Usar demasiada espuma; el latte es mayormente leche.',
  popularidad: 95,
  tags: ['vegetariano', 'bebida', 'cafe', 'italiano'],

  historiaChef: 'El latte ("leche" en italiano) se popularizó en Seattle en los 80s como una versión más suave del capuchino.',
  trucoChef: 'La proporción ideal es 1/4 café y 3/4 leche.',
  sustituciones: [{ falta: 'leche', reemplazo: 'leche de soya o avena' }],
  chefInicio: 'Hoy hacemos un latte suave y cremoso.',
  chefFinal: '¡Listo! Un latte perfecto para empezar el día.',
  señalesExito: { vista: 'Color caramelo claro, con capa fina de espuma.', olor: 'Aroma a café y leche caliente.', textura: 'Cremosa, ligeramente espumosa.' },
  rescates: [
    { problema: 'Sabe muy aguado', solucion: 'Usa más café o menos leche.' },
    { problema: 'Sabe muy fuerte', solucion: 'Agrega más leche caliente.' },
  ]
};