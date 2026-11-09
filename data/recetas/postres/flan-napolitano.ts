import type { Receta } from '@/types/receta';

export const FLAN_NAPOLITANO: Receta = {
  id: 'flan-napolitano',
  titulo: 'Flan napolitano',
  imagen: require('../../../assets/images/recetas/postres/flan-napolitano.webp'),
  descripcion: 'El rey de los postres. Un flan extra cremoso con caramelo líquido. Esta versión incluye queso crema para darle esa textura de restaurante.',
  cocina: 'mexicana',
  tecnicaPrincipal: 'baño maría y caramelo',
  categoria: 'postre',
  rolCulinario: 'postre',
  porciones: 8,
  tiempoMinutos: 60,
  dificultad: 'media',
  nivelChef: 2,
  aprendizajes: ['hacer caramelo', 'baño maría', 'cuajado de huevo'],
  ingredientes: [
    { id: 'huevo', cantidad: 4, unidad: 'pieza' },
  { id: 'leche_condensada', cantidad: 0.397, unidad: 'kg' },
{ id: 'leche_evaporada', cantidad: 0.340, unidad: 'litro' },
    { id: 'queso_crema', cantidad: 0.190, unidad: 'kg' },
    { id: 'azucar', cantidad: 0.200, unidad: 'kg' },
    { id: 'vainilla', cantidad: 0.010, unidad: 'litro' },
  ],
  pasos: [
    { numero: 1, titulo: 'Haz el caramelo', descripcion: 'Derrite el azúcar en un molde para flan a fuego medio hasta obtener un caramelo dorado. Mueve el molde para cubrir el fondo.', tiempo: '10 minutos', consejo: 'No lo revuelvas con cuchara, solo mueve el molde para evitar que se cristalice.', nivelImportancia: 'critico' },
    { numero: 2, titulo: 'Licúa la mezcla', descripcion: 'Licúa los huevos, leches, queso crema y vainilla hasta que quede una mezcla tersa.', tiempo: '3 minutos', porQue: 'El queso crema es el secreto de la textura cremosa.', nivelImportancia: 'clave' },
    { numero: 3, titulo: 'Cuela', descripcion: 'Cuela la mezcla sobre el molde con caramelo para eliminar cualquier grumo.', tiempo: '2 minutos' },
    { numero: 4, titulo: 'Baño maría', descripcion: 'Tapa el molde con papel aluminio. Hornea a 180°C a baño maría por 45 minutos.', tiempo: '45 minutos', chefPregunta: '¿Por qué se cocina el flan a baño maría?', respuestaEsperada: 'Porque el calor indirecto del agua evita que el huevo se coagule demasiado rápido, logrando una textura sedosa.', nivelImportancia: 'critico' },
    { numero: 5, titulo: 'Enfría y desmolda', descripcion: 'Deja enfriar, refrigera por 4 horas. Pasa un cuchillo por las orillas y voltea en un plato.', tiempo: '4 horas' },
  ],
  tip: 'Hazlo el día anterior, al reposar toda la noche el sabor es mejor.',
  ahorro: 'Rinde para 8 personas, ideal para reuniones.',
  errorComun: 'Batir demasiado los huevos, lo que incorpora aire y hace que el flan se pique.',
  popularidad: 98,
  tags: ['vegetariano', 'postre', 'fiesta', 'mexicano'],

  historiaChef: 'El flan llegó con los españoles, pero la versión "napolitana" le agrega queso crema para hacerlo ultra cremoso.',
  trucoChef: 'Un toque de licor en la mezcla le da un perfil adulto increíble.',
  sustituciones: [{ falta: 'queso_crema', reemplazo: 'leche entera + 1 yema extra' }],
  chefInicio: 'El flan napolitano es el postre más pedido. Hoy vamos a hacerlo perfecto.',
  chefFinal: 'Mira ese caramelo... y la textura. ¡Un flan de restaurante!',
  señalesExito: { vista: 'Color ámbar uniforme, caramelo líquido al desmoldar.', olor: 'Aroma a vainilla y caramelo.', textura: 'Sedoso, firme pero que se derrite en la boca.' },
  rescates: [
    { problema: 'Se picó', solucion: 'La próxima vez, bate los huevos suavemente sin hacer espuma.' },
  ]
};