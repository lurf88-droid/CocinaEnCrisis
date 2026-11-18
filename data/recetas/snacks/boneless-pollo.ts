import type { Receta } from '@/types/receta';

export const BONELESS_POLLO: Receta = {
  id: 'boneless-pollo',
  titulo: 'Boneless de pollo',
  imagen: require('../../../assets/images/recetas/snacks/boneless-pollo.webp'),
  descripcion: 'Trozos de pechuga de pollo empanizados y fritos, bañados en salsa. La botana favorita para compartir.',
  cocina: 'americana',
  tecnicaPrincipal: 'empanizado y glaseado',
  categoria: 'snack',
 
  porciones: 4,
  tiempoMinutos: 30,
  dificultad: 'media',
  nivelChef: 2,
  aprendizajes: ['empanizado de pollo', 'glaseado de salsa'],
  ingredientes: [
    { id: 'pechuga_pollo', cantidad: 0.800, unidad: 'kg' },
    { id: 'harina', cantidad: 0.150, unidad: 'kg' },
    { id: 'huevo', cantidad: 2, unidad: 'pieza' },
    { id: 'pan_molido', cantidad: 0.200, unidad: 'kg' },
    { id: 'salsa_bbq', cantidad: 0.150, unidad: 'litro' },
    { id: 'aceite_vegetal', cantidad: 0.500, unidad: 'litro' },
    { id: 'sal', cantidad: 0.005, unidad: 'kg' },
    { id: 'pimienta', cantidad: 0.002, unidad: 'kg' },
  ],
  pasos: [
    { numero: 1, titulo: 'Corta el pollo', descripcion: 'Corta la pechuga en trozos del tamaño de un bocado. Sazona con sal y pimienta.', tiempo: '5 minutos', nivelImportancia: 'clave' },
    { numero: 2, titulo: 'Empaniza', descripcion: 'Pasa cada trozo por harina, luego huevo batido y finalmente pan molido.', tiempo: '10 minutos', nivelImportancia: 'clave' },
    { numero: 3, titulo: 'Fríe', descripcion: 'Fríe a 180°C hasta que estén dorados y cocidos por dentro (5-6 minutos). Escurre.', tiempo: '10 minutos', señalCorrecta: 'Dorados, jugosos por dentro.' },
    { numero: 4, titulo: 'Glasea', descripcion: 'Mezcla el pollo con la salsa BBQ caliente y sirve con aderezo ranch.', tiempo: '5 minutos', nivelImportancia: 'critico' },
  ],
  tip: 'Puedes usar la salsa que prefieras: BBQ, buffalo, búfalo o mango habanero.',
  ahorro: 'Rinde para 4 personas por menos de $100 MXN.',
  errorComun: 'Cortar el pollo muy grande; no se cocina bien por dentro.',
  popularidad: 96,
  tags: ['snack', 'botana', 'pollo', 'frito', 'bar', 'para_compartir'],
  
  historiaChef: 'El boneless es una adaptación mexicana de los nuggets de pollo. Su nombre se debe a que no tiene hueso, a diferencia de las alitas. Es un éxito en las cadenas de comida rápida.',
  trucoChef: 'Marina el pollo en buttermilk o leche con limón 2 horas antes para que quede más jugoso.',
  sustituciones: [{ falta: 'pechuga_pollo', reemplazo: 'muslo de pollo deshuesado' }],
  chefInicio: 'Hoy vamos a hacer boneless de pollo, el snack que todos piden.',
  chefFinal: '¡Crujientes, jugosos y glaseados!',
  señalesExito: { vista: 'Trozos de pollo dorados cubiertos de salsa.', olor: 'Aroma a pollo frito y BBQ.', textura: 'Crujiente por fuera, jugoso por dentro.' },
  rescates: [
    { problema: 'Quedaron secos', solucion: 'Fríe menos tiempo y marina antes.' },
    { problema: 'El empanizado se cayó', solucion: 'Presiona bien el pan molido y refrigera 10 min antes de freír.' },
  ]
};
