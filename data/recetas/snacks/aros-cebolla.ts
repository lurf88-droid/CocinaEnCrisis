import type { Receta } from '@/types/receta';

export const AROS_CEBOLLA: Receta = {
  id: 'aros-cebolla',
  titulo: 'Aros de cebolla',
  imagen: require('../../../assets/images/recetas/snacks/aros-cebolla.webp'),
  descripcion: 'Aros de cebolla empanizados y fritos hasta quedar dorados y crujientes. Un clásico que nunca pasa de moda.',
  cocina: 'americana',
  tecnicaPrincipal: 'empanizado y fritura',
  categoria: 'snack',
  
  porciones: 4,
  tiempoMinutos: 25,
  dificultad: 'media',
  nivelChef: 2,
  aprendizajes: ['corte de cebolla en aros', 'empanizado crujiente'],
  ingredientes: [
    { id: 'cebolla_blanca', cantidad: 2, unidad: 'pieza' },
    { id: 'harina', cantidad: 0.150, unidad: 'kg' },
    { id: 'huevo', cantidad: 2, unidad: 'pieza' },
    { id: 'pan_molido', cantidad: 0.150, unidad: 'kg' },
    { id: 'leche', cantidad: 0.200, unidad: 'litro' },
    { id: 'aceite_vegetal', cantidad: 0.500, unidad: 'litro' },
    { id: 'sal', cantidad: 0.005, unidad: 'kg' },
    { id: 'pimienta', cantidad: 0.002, unidad: 'kg' },
  ],
  pasos: [
    { numero: 1, titulo: 'Corta la cebolla', descripcion: 'Corta la cebolla en rodajas gruesas (1cm) y separa los aros.', tiempo: '5 minutos', nivelImportancia: 'clave' },
    { numero: 2, titulo: 'Empaniza', descripcion: 'Pasa cada aro por harina, luego huevo batido con leche y finalmente pan molido.', tiempo: '10 minutos', porQue: 'El huevo con leche hace que el pan molido se adhiera mejor.', señalCorrecta: 'Aros bien cubiertos, sin huecos.', nivelImportancia: 'critico' },
    { numero: 3, titulo: 'Fríe', descripcion: 'Fríe a 180°C hasta que estén dorados (3-4 minutos). Escurre.', tiempo: '10 minutos' },
    { numero: 4, titulo: 'Sirve', descripcion: 'Sirve calientes con salsa catsup, ranch o aderezo de chipotle.', tiempo: '2 minutos' },
  ],
  tip: 'Remoja los aros de cebolla en leche fría 15 min antes de empanizar; quedan más suaves.',
  ahorro: 'Rinde para 4 personas por menos de $30 MXN.',
  errorComun: 'Cortar los aros muy delgados; se quiebran al empanizar.',
  popularidad: 90,
  tags: ['snack', 'botana', 'cebolla', 'vegetariano', 'frito', 'bar'],
  tipoComida: 'barata',
  historiaChef: 'Los aros de cebolla son un clásico de la comida rápida estadounidense desde los años 20. Su popularidad se extendió a México como acompañamiento de hamburguesas.',
  trucoChef: 'Agrega un poco de pimentón al pan molido para dar color y sabor.',
  sustituciones: [{ falta: 'pan_molido', reemplazo: 'galleta molida o cereal triturado' }],
  chefInicio: 'Hoy vamos a hacer aros de cebolla crujientes, el acompañamiento perfecto.',
  chefFinal: '¡Dorados, crujientes y adictivos!',
  señalesExito: { vista: 'Aros dorados y crujientes.', olor: 'Aroma a cebolla frita.', textura: 'Crujiente por fuera, suave por dentro.' },
  rescates: [
    { problema: 'El empanizado se despegó', solucion: 'Presiona bien el pan molido y refrigera 10 min antes de freír.' },
    { problema: 'Muy grasosos', solucion: 'Fríe a temperatura constante y escurre bien.' },
  ]
};
