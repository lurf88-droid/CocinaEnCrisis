// data/recetas/mexicana/carnitas-michoacanas.ts
import type { Receta } from '@/types/receta';

export const CARNITAS_MICHOACANAS: Receta = {
  id: 'carnitas-michoacanas',
  titulo: 'Carnitas estilo Michoacán (con leche evaporada y Coca-Cola)',
  imagen: require('../../../assets/images/recetas/carnitas-michoacanas.webp'),
  descripcion:
    'La versión auténtica de las carnitas de plaza michoacanas: carne de cerdo cocida lentamente en su propia grasa con leche evaporada y refresco de cola, que le dan un color dorado profundo y un dulzor sutil. El resultado es una carne tierna por dentro, crujiente por fuera, con ese sabor inconfundible que solo se logra con la olla de cobre y la paciencia.',
  cocina: 'mexicana',
  tecnicaPrincipal: 'confitado lento en grasa con leche evaporada y refresco de cola',
  nivelChef: 3,
  categoria: 'comida',
  rolCulinario: 'plato_principal',
  porciones: 8,
  tiempoMinutos: 180,
  dificultad: 'media',
  ingredientes: [
    { id: 'carne_cerdo', cantidad: 2, unidad: 'kg' },
    { id: 'manteca_cerdo', cantidad: 0.5, unidad: 'kg' },
    { id: 'leche_evaporada', cantidad: 0.4, unidad: 'litro' },
    { id: 'cocacola', cantidad: 0.4, unidad: 'litro' },
    { id: 'naranja', cantidad: 2, unidad: 'pieza' },
    { id: 'cebolla_blanca', cantidad: 0.15, unidad: 'kg' },
    { id: 'ajo', cantidad: 5, unidad: 'pieza' },
    { id: 'laurel', cantidad: 3, unidad: 'pieza' },
    { id: 'tomillo', cantidad: 3, unidad: 'pieza' },
    { id: 'sal', cantidad: 0.03, unidad: 'kg' },
  ],
  aprendizajes: [
    'confitado en grasa de cerdo',
    'uso de leche evaporada y refresco de cola para dorar',
    'cocción lenta de cerdo',
    'equilibrio entre dulzor y sal',
    'tradición michoacana de plaza',
  ],
  tecnicas: ['confitar', 'coccion-larga', 'equilibrio-sabores'],
  pasos: [
    {
      numero: 1,
      titulo: 'Prepara la carne y la grasa',
      descripcion:
        'Corta la carne de cerdo en trozos grandes (5-7 cm). Colócala en una olla amplia con la manteca derretida, la cebolla, el ajo, el laurel, el tomillo y la sal. La grasa debe cubrir la carne al menos hasta la mitad.',
      tiempo: '15 minutos',
      consejo:
        'Usa una olla de hierro, de barro o de cobre. La olla de cobre es la tradicional y da mejor color.',
      porQue:
        'El confitado en grasa da jugosidad y corteza crujiente.',
      mensajeChef:
        'La grasa no es enemiga: es la que hace la carnita.',
      señalCorrecta:
        'Carne cubierta de grasa, con aromáticos visibles.',
      errorEvitar:
        'Usar poca grasa o aceite (la carne se seca).',
    },
    {
      numero: 2,
      titulo: 'Agrega la leche evaporada y el refresco de cola',
      descripcion:
        'Vierte la leche evaporada y la Coca-Cola sobre la carne. Agrega el jugo de las naranjas. Cocina a fuego medio-bajo durante 2 horas, revolviendo cada 20 minutos.',
      tiempo: '2 horas',
      consejo:
        'La leche evaporada y la Coca-Cola son el secreto: dan dulzor y color dorado profundo. No los sustituyas si quieres el sabor auténtico.',
      porQue:
        'El azúcar de la Coca-Cola carameliza la carne y la leche evaporada aporta cremosidad y color.',
      mensajeChef:
        'La leche y el refresco son el toque michoacano: dulzor y dorado.',
      señalCorrecta:
        'Carne tierna, líquido reducido, aroma a naranja y especias.',
      errorEvitar:
        'Fuego alto: la leche se quema y la carne se endurece.',
    },
    {
      numero: 3,
      titulo: 'Dora la carne',
      descripcion:
        'Sube el fuego a medio-alto los últimos 20 minutos para que la carne se dore. Retira y sirve.',
      tiempo: '20 minutos',
      consejo:
        'No la muevas demasiado: la corteza se forma con el contacto con la grasa caliente.',
      porQue:
        'El dorado es la firma de la carnita michoacana.',
      mensajeChef:
        'La carnita se dora al final, no al principio.',
      señalCorrecta:
        'Carne dorada, crujiente por fuera, jugosa por dentro.',
      errorEvitar:
        'Fuego muy alto: se quema antes de dorar.',
    },
    {
      numero: 4,
      titulo: 'Sirve con guarniciones',
      descripcion:
        'Sirve la carnita con tortillas calientes, cilantro, cebolla, limón y salsa verde o roja. También puedes deshebrarla para tacos.',
      tiempo: '5 minutos',
      consejo:
        'La carnita se come en tacos: deshebra un poco la carne y sírvela con las guarniciones.',
      porQue:
        'Las guarniciones frescas contrastan con la riqueza de la carne.',
      mensajeChef:
        'La carnita se comparte: se pone al centro y cada quien arma su taco.',
      señalCorrecta:
        'Carne al centro, guarniciones alrededor.',
      errorEvitar:
        'Servir sin guarniciones frescas.',
    },
  ],
  historiaChef:
    'Las carnitas son originarias de Michoacán, específicamente de Quiroga y Santa Clara del Cobre. La técnica de confitar carne de cerdo en su propia grasa es prehispánica (los purépechas ya la usaban). Con la llegada de los españoles se incorporaron los cítricos, la leche y el refresco de cola, que se popularizó en el siglo XX. Las carnitas se cocinan en ollas de cobre o de barro, y se sirven en tacos con guarniciones frescas.',
  trucoChef:
    'La leche evaporada y la Coca-Cola son clave: dan dulzor y color dorado. El jugo de naranja aporta acidez. La sal debe ser generosa: la carne de cerdo la necesita. No tengas miedo a la grasa: es la que da sabor.',
  tip:
    'Si no tienes Coca-Cola, puedes usar otro refresco de cola o un poco de piloncillo disuelto en agua. Si quieres carnitas más ligeras, usa una mezcla de manteca y aceite.',
  sustituciones: [
    { falta: 'cocacola', reemplazo: 'otro refresco de cola o piloncillo disuelto' },
    { falta: 'leche_evaporada', reemplazo: 'leche entera (sabor menos dulce)' },
    { falta: 'manteca_cerdo', reemplazo: 'aceite vegetal (sabor menos profundo)' },
  ],
  chefInicio:
    'Hoy vas a preparar unas carnitas estilo Michoacán con leche evaporada y Coca-Cola: carne de cerdo confitada en su grasa con naranja y especias, hasta que quede tierna por dentro y dorada por fuera. Un plato michoacano que huele a naranja y a cerdo.',
  chefFinal:
    'Listo. Tienes unas carnitas jugosas, doradas y con ese sabor profundo de Michoacán. ¡A armar los tacos!',
  erroresComunes: [
    'Usar poco aceite o poca grasa',
    'Fuego alto: la leche se quema',
    'No dorar al final',
    'Servir sin guarniciones',
  ],
  señalesExito: {
    vista: 'Carne dorada, crujiente por fuera, jugosa por dentro.',
    olor: 'Aroma a naranja, especias y cerdo confitado.',
    textura: 'Tierna, que se deshebra con tenedor.',
  },
  rescates: [
    {
      problema: 'La carne quedó seca',
      solucion:
        'Falta grasa o tiempo de cocción. Añade un poco más de manteca y cocina a fuego bajo 30 minutos más.',
    },
    {
      problema: 'La leche se quemó',
      solucion:
        'Fuego demasiado alto. Retira la leche quemada, baja el fuego y continúa con la grasa y la naranja.',
    },
  ],
  tags: ['mexicana', 'michoacan', 'carnitas', 'cerdo', 'confitado', 'cocacola'],
  popularidad: 96,
};