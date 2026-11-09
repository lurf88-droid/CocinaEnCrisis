import type { Receta } from '@/types/receta';

export const CAFE_AMERICANO: Receta = {
  id: 'cafe-americano',
  titulo: 'Café americano',
  imagen: require('../../../../assets/images/recetas/bebidas/cafes/cafe-americano.webp'),
  descripcion: 'El clásico café negro, sin leche ni azúcar añadida en la receta base. Listo en 5 minutos con cafetera, prensa francesa o cafetera de goteo.',
  cocina: 'internacional',
  tecnicaPrincipal: 'extracción por goteo o inmersión',
  categoria: 'bebida',
  rolCulinario: 'bebida',
  porciones: 2,
  tiempoMinutos: 5,
  dificultad: 'facil',
  nivelChef: 1,
  aprendizajes: ['proporción café-agua', 'temperatura del agua', 'molienda correcta'],
  ingredientes: [
    { id: 'cafe', cantidad: 0.020, unidad: 'kg' },
    { id: 'agua', cantidad: 0.300, unidad: 'litro' },
    { id: 'azucar', cantidad: 0.010, unidad: 'kg' },
  ],
  pasos: [
    { numero: 1, titulo: 'Calienta el agua', descripcion: 'Calienta el agua a 90-95°C. No la dejes hervir.', tiempo: '3 minutos', porQue: 'El agua hirviendo quema el café y le da sabor amargo.', nivelImportancia: 'critico' },
    { numero: 2, titulo: 'Prepara el café', descripcion: 'Muele el café con molienda media. Coloca en el filtro o prensa y vierte el agua caliente en círculos.', tiempo: '2 minutos', chefPregunta: '¿Por qué se vierte en círculos y no de golpe?', respuestaEsperada: 'Para que el agua moje todo el café de forma uniforme y la extracción sea pareja.', nivelImportancia: 'clave' },
    { numero: 3, titulo: 'Sirve', descripcion: 'Deja reposar 30 segundos y sirve. Endulza al gusto.', tiempo: '1 minuto' },
  ],
  tip: 'El café recién molido siempre sabe mejor que el molido hace días.',
  ahorro: 'Rinde 2 tazas por menos de $5 MXN.',
  errorComun: 'Usar agua hirviendo: el café sale amargo y quemado.',
  popularidad: 97,
  tags: ['vegano', 'vegetariano', 'sin_lacteos', 'bebida', 'cafe', 'rapida', 'sin_gluten'],
  tipoComida: 'barata',
  historiaChef: 'El café americano se popularizó en Estados Unidos durante la Segunda Guerra Mundial, cuando los soldados diluían el espresso italiano.',
  trucoChef: 'Una pizca de sal en el café reduce el amargor natural.',
  sustituciones: [{ falta: 'cafe', reemplazo: 'cafe_instantaneo (1 cucharadita por taza)' }],
  chefInicio: 'Hoy vamos a hacer un café americano perfecto, sin complicaciones.',
  chefFinal: '¡Ese aroma! Un café limpio, con cuerpo y sin amargor.',
  señalesExito: { vista: 'Líquido oscuro y brillante, sin residuos.', olor: 'Aroma intenso a café tostado.', textura: 'Líquida, ligeramente aceitosa en la superficie.' },
  rescates: [
    { problema: 'Quedó amargo', solucion: 'Usa menos café o agua a menor temperatura (90°C).' },
    { problema: 'Quedó aguado', solucion: 'Aumenta la dosis de café a 15g por taza.' },
  ]
};