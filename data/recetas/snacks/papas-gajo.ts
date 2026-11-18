import type { Receta } from '@/types/receta';

export const PAPAS_GAJO: Receta = {
  id: 'papas-gajo',
  titulo: 'Papas gajo con dip de chipotle',
  imagen: require('../../../assets/images/recetas/snacks/papas-gajo.webp'),
  descripcion: 'Papas cortadas en gajos, sazonadas y horneadas hasta quedar crujientes. Acompañadas de un dip cremoso de chipotle.',
  cocina: 'americana',
  tecnicaPrincipal: 'horneado y dip cremoso',
  categoria: 'snack',
 
  porciones: 4,
  tiempoMinutos: 40,
  dificultad: 'facil',
  nivelChef: 1,
  aprendizajes: ['corte de papa gajo', 'horneado crujiente', 'dip cremoso'],
  ingredientes: [
    { id: 'papa', cantidad: 1.000, unidad: 'kg' },
    { id: 'aceite_oliva', cantidad: 0.050, unidad: 'litro' },
    { id: 'pimenton', cantidad: 0.005, unidad: 'kg' },
{ id: 'ajo', cantidad: 0.010, unidad: 'kg' }, 
    { id: 'sal', cantidad: 0.005, unidad: 'kg' },
    { id: 'crema', cantidad: 0.200, unidad: 'litro' },
    { id: 'chile_chipotle', cantidad: 2, unidad: 'pieza' },
    { id: 'limon', cantidad: 1, unidad: 'pieza' },
  ],
  pasos: [
    { numero: 1, titulo: 'Corta las papas', descripcion: 'Lava las papas y córtalas en gajos (sin pelar).', tiempo: '10 minutos', consejo: 'Dejar la cáscara les da más textura y nutrientes.', nivelImportancia: 'clave' },
    { numero: 2, titulo: 'Sazona', descripcion: 'Mezcla con aceite, pimentón, ajo en polvo y sal. Revuelve bien.', tiempo: '5 minutos' },
    { numero: 3, titulo: 'Hornea', descripcion: 'Coloca en una charola en una sola capa y hornea a 200°C por 30-35 minutos, volteando a la mitad.', tiempo: '35 minutos', porQue: 'Una sola capa permite que se doren uniformemente y no se apelen.', señalCorrecta: 'Doradas por fuera y suaves por dentro.', nivelImportancia: 'critico' },
    { numero: 4, titulo: 'Haz el dip', descripcion: 'Licúa la crema con el chipotle y el jugo de limón. Sazona con sal.', tiempo: '3 minutos', señalCorrecta: 'Dip rosado, terso y ligeramente picante.' },
  ],
  tip: 'Si quieres que estén extra crujientes, remoja las papas en agua fría 30 min antes de hornear.',
  ahorro: 'Rinde para 4 personas por menos de $40 MXN.',
  errorComun: 'Amontonar las papas en la charola; no se doran, se cuecen al vapor.',
  popularidad: 92,
  tags: ['snack', 'botana', 'papas', 'vegetariano', 'horneado', 'bar'],
  tipoComida: 'barata',
  historiaChef: 'Las papas gajo son una alternativa más rústica y gruesa a las papas a la francesa. Su popularidad creció en los bares deportivos por su tamaño y textura.',
  trucoChef: 'Un toque de queso parmesano rallado al salir del horno las hace aún mejores.',
  sustituciones: [{ falta: 'pimenton', reemplazo: 'pimienta negra y paprika' }],
  chefInicio: 'Hoy vamos a hacer papas gajo crujientes con un dip de chipotle.',
  chefFinal: '¡Doradas, crujientes y con un dip que pica rico!',
  señalesExito: { vista: 'Papas doradas, corte rústico.', olor: 'Aroma a pimentón y papa horneada.', textura: 'Crujientes por fuera, suaves por dentro.' },
  rescates: [
    { problema: 'Quedaron suaves', solucion: 'Hornea más tiempo o sube la temperatura a 220°C los últimos 5 min.' },
    { problema: 'Muy saladas', solucion: 'No salar hasta después de hornear.' },
  ]
};
