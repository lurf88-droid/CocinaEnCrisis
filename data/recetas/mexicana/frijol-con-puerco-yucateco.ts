import type { Receta } from '@/types/receta';

export const FRIJOL_CON_PUERCO_YUCATECO: Receta = {
  id: 'frijol-con-puerco-yucateco',
  titulo: 'Frijol con puerco yucateco',
  imagen: require('../../../assets/images/recetas/frijol-con-puerco-yucateco.webp'),
  descripcion:
    'Un guiso tradicional de la península de Yucatán: trozos de carne de cerdo cocidos lentamente en un caldo espeso de frijol negro con epazote, cebolla y especias. Se sirve con arroz blanco o negro, y una mesa de guarniciones frescas (rábano, cilantro, cebolla, aguacate, limón) y chiltomate. Es el plato por excelencia de los lunes en Yucatán, un ejemplo perfecto de la cocina mestiza y de la tradición de aprovechar la matanza del fin de semana.',
  cocina: 'mexicana',
  tecnicaPrincipal: 'cocción lenta de frijol negro con carne de cerdo',
  nivelChef: 2,
  categoria: 'comida',
  rolCulinario: 'plato_principal',
  porciones: 8,
  tiempoMinutos: 180, // 30 min activos + 2.5 h de cocción
  dificultad: 'media',
  ingredientes: [
    // --- Base del guiso ---
    { id: 'frijol_negro', cantidad: 1, unidad: 'kg' },
    { id: 'costilla_cerdo', cantidad: 1, unidad: 'kg' }, // o lomo/pierna en trozos
    { id: 'filete_cerdo', cantidad: 0.5, unidad: 'kg' }, // lomo o pierna en trozos
    { id: 'cebolla_blanca', cantidad: 1, unidad: 'pieza' }, // en cuartos
  { id: 'epazote', cantidad: 0.01, unidad: 'kg' },  // 2 ramas ≈ 10 g
    { id: 'chile_habanero', cantidad: 1, unidad: 'pieza' }, // entero, opcional
    { id: 'ajo', cantidad: 4, unidad: 'pieza' },
    { id: 'agua', cantidad: 4, unidad: 'litro' }, // para la cocción
    { id: 'sal', cantidad: 0.015, unidad: 'kg' },
    // --- Para el sofrito (opcional, pero muy tradicional) ---
    { id: 'manteca_cerdo', cantidad: 0.03, unidad: 'kg' },
    { id: 'jitomate', cantidad: 0.3, unidad: 'kg' },
    // --- Para acompañar (guarniciones) ---
   { id: 'rabano', cantidad: 0.5, unidad: 'kg' },  // 1 manojo ≈ 500 g
    { id: 'cilantro', cantidad: 1, unidad: 'manojo' },
    { id: 'cebolla_morada', cantidad: 1, unidad: 'pieza' }, // para picar
    { id: 'aguacate', cantidad: 2, unidad: 'pieza' },
    { id: 'limon', cantidad: 3, unidad: 'pieza' },
    { id: 'arroz_blanco', cantidad: 0.4, unidad: 'kg' }, // para acompañar
    { id: 'tortilla_maiz', cantidad: 20, unidad: 'pieza' },
  ],
  aprendizajes: [
    'cocción lenta de frijol negro',
    'incorporación de carne de cerdo en un guiso de frijol',
    'uso del epazote como aromatizante',
    'elaboración de un sofrito para enriquecer el caldo',
    'preparación de una mesa de guarniciones yucateca',
    'tradición del "lunes de frijol con puerco"',
  ],
  tecnicas: [
    'coccion-lenta',
    'guiso-de-leguminosas',
    'sofrito',
    'equilibrio-sabores',
    'armado-de-mesa',
  ],
  pasos: [
    {
      numero: 1,
      titulo: 'Limpia y remoja el frijol',
      descripcion:
        'La noche anterior (o al menos 8 horas antes), limpia el frijol negro, lávalo y ponlo a remojar en abundante agua. Esto reduce el tiempo de cocción y ayuda a que el frijol quede más tierno y cremoso. Escurre y desecha el agua de remojo.',
      tiempo: '8 horas (o toda la noche)',
      consejo:
        'El remojo es opcional, pero muy recomendado. Si no tienes tiempo, puedes cocer el frijol directamente, pero necesitarás más agua y más tiempo de cocción.',
      porQue:
        'El remojo hidrata el frijol, suaviza la piel y reduce los compuestos que causan gases. Además, permite una cocción más uniforme.',
      mensajeChef:
        'El frijol se respeta desde la noche anterior. El remojo es parte de la receta.',
      señalCorrecta:
        'Frijoles hidratados, de tamaño ligeramente mayor, con la piel suave.',
      errorEvitar:
        'Omitir el remojo (la cocción tarda mucho más) o usar agua sucia para el remojo.',
    },
    {
      numero: 2,
      titulo: 'Cuece el frijol con los aromáticos',
      descripcion:
        'En una olla grande, coloca el frijol escurrido, la cebolla en cuartos, los ajos enteros, el epazote y el chile habanero entero (si lo usas). Cubre con 3-4 litros de agua. Lleva a ebullición a fuego alto, luego reduce a fuego medio-bajo y cocina, con la olla parcialmente tapada, durante aproximadamente 1 hora, o hasta que el frijol esté casi tierno.',
      tiempo: '1 hora',
      consejo:
        'El chile habanero entero aporta un aroma y un picor sutil sin que el plato quede demasiado picante. Si prefieres un picor más intenso, puedes partirlo ligeramente.',
      porQue:
        'El frijol se cocina en un caldo aromatizado con cebolla, ajo y epazote, que le da su sabor característico. El chile habanero, aunque no se coma, infunde un aroma único.',
      mensajeChef:
        'El frijol se cuece con calma, con sus aromáticos, y sin sal todavía. La sal se reserva para el final.',
      señalCorrecta:
        'Frijoles casi tiernos, caldo oscuro y aromático, con la cebolla y el ajo suaves.',
      errorEvitar:
        'Agregar la sal al principio (endurece la piel del frijol) o cocer a fuego alto (el frijol se rompe).',
    },
    {
      numero: 3,
      titulo: 'Prepara y añade la carne de cerdo',
      descripcion:
        'Mientras el frijol se cuece, corta la carne de cerdo (costilla y lomo/pierna) en trozos de aproximadamente 5 cm. Si lo deseas, sala ligeramente la carne. Cuando el frijol esté casi tierno, agrega la carne a la olla, junto con un poco más de agua caliente si es necesario para cubrir todo. Cocina a fuego medio-bajo durante 1 a 1.5 horas más, hasta que la carne esté muy tierna y el frijol se haya suavizado por completo.',
      tiempo: '1 - 1.5 horas',
      consejo:
        'La carne de cerdo se cocina directamente en el caldo de frijol, sin freírla antes. Esto hace que el guiso sea más ligero y que la carne absorba todos los sabores del caldo.',
      porQue:
        'La cocción lenta de la carne en el caldo de frijol permite que se vuelva tierna y que sus jugos se integren en el guiso, enriqueciendo el sabor.',
      mensajeChef:
        'La carne se sumerge en el caldo de frijol y se cocina a fuego lento. Así se integran los sabores.',
      señalCorrecta:
        'Carne de cerdo tierna que se desprende del hueso, frijoles cremosos y caldo espeso.',
      errorEvitar:
        'Cocer la carne por separado (se pierde la integración de sabores) o añadirla demasiado pronto (se deshace).',
    },
    {
      numero: 4,
      titulo: 'Prepara el sofrito (opcional)',
      descripcion:
        'Si deseas un sabor más profundo, prepara un sofrito: en una sartén, calienta la manteca de cerdo y sofríe la cebolla picada hasta que esté dorada. Agrega el jitomate picado y cocina hasta que se deshaga. Incorpora este sofrito a la olla de frijoles y mezcla bien. Cocina 15 minutos más para integrar los sabores.',
      tiempo: '15 minutos',
      consejo:
        'El sofrito es opcional, pero muchas familias yucatecas lo preparan para darle al guiso un color y un sabor más intensos. Si no lo haces, el plato será más ligero y el sabor del frijol será más directo.',
      porQue:
        'El sofrito de cebolla y jitomate aporta dulzor y acidez, y ayuda a que el caldo tenga un color más profundo y un sabor más complejo.',
      mensajeChef:
        'El sofrito es el toque que convierte un buen guiso en un guiso memorable.',
      señalCorrecta:
        'Sofrito dorado, integrado en el caldo, con un aroma más intenso.',
      errorEvitar:
        'Quemar el sofrito (amarga el guiso) o añadirlo demasiado tarde (no se integran los sabores).',
    },
    {
      numero: 5,
      titulo: 'Sazona y ajusta la consistencia',
      descripcion:
        'Prueba el caldo y agrega sal al gusto. Si el guiso está demasiado espeso, añade un poco de agua caliente. Si está demasiado líquido, cocina destapado unos minutos más para que reduzca. El frijol con puerco debe tener una consistencia de guiso, no de sopa: el caldo debe cubrir los frijoles y la carne, pero no ser abundante.',
      tiempo: '10 minutos',
      consejo:
        'La consistencia ideal es la de un guiso espeso. El frijol debe estar cremoso y el caldo debe tener cuerpo, casi como una salsa.',
      porQue:
        'La textura del guiso es parte de su identidad. Un caldo demasiado líquido se siente como una sopa, mientras que uno demasiado espeso se vuelve pesado.',
      mensajeChef:
        'El frijol con puerco se sirve en plato hondo, no en sopera. El caldo debe tener cuerpo.',
      señalCorrecta:
        'Caldo espeso que cubre los frijoles y la carne, con un brillo aceitoso sutil.',
      errorEvitar:
        'Dejar el guiso demasiado aguado o cocerlo hasta que se seque por completo.',
    },
    {
      numero: 6,
      titulo: 'Prepara la mesa de guarniciones',
      descripcion:
        'Mientras el guiso reposa, prepara las guarniciones: rábano en rodajas finas, cilantro picado, cebolla morada picada en cuadritos, aguacate en gajos, limones partidos en cuartos y chiltomate (salsa de jitomate asado). Cocina también arroz blanco para acompañar.',
      tiempo: '20 minutos',
      consejo:
        'La mesa de guarniciones es esencial en el frijol con puerco: cada comensal arma su plato a su gusto, añadiendo rábano, cilantro, cebolla, aguacate y un toque de limón.',
      porQue:
        'Las guarniciones frescas y ácidas contrastan con la riqueza del guiso y permiten que cada comensal ajuste el sabor a su preferencia.',
      mensajeChef:
        'El frijol con puerco se sirve con una mesa llena de colores y frescura. Cada quien arma su plato.',
      señalCorrecta:
        'Guarniciones frescas, coloridas y bien presentadas, listas para ser añadidas al plato.',
      errorEvitar:
        'Servir el guiso sin guarniciones (el plato se siente pesado) o picar las guarniciones demasiado gruesas.',
    },
    {
      numero: 7,
      titulo: 'Sirve',
      descripcion:
        'Sirve el frijol con puerco en platos hondos, asegurándote de que cada plato tenga una porción generosa de frijoles, caldo y carne. Acompaña con arroz blanco y las guarniciones al centro de la mesa. Cada comensal añade rábano, cilantro, cebolla, aguacate, limón y chiltomate al gusto. Sirve con tortillas de maíz calientes.',
      tiempo: '5 minutos',
      consejo:
        'El frijol con puerco se disfruta mucho con una cucharada de chiltomate y un chorrito de limón. El rábano y el cilantro aportan frescura, y el aguacate cremosidad.',
      porQue:
        'La combinación de guiso, arroz, tortillas y guarniciones frescas crea una experiencia completa y equilibrada, típica de la comida yucateca.',
      mensajeChef:
        'El frijol con puerco se sirve como se sirve una tradición: con generosidad y con todos los acompañamientos.',
      señalCorrecta:
        'Plato hondo con guiso, arroz al lado, guarniciones coloridas y tortillas calientes.',
      errorEvitar:
        'Servir el guiso frío o sin las guarniciones que lo complementan.',
    },
  ],
  historiaChef:
    'El frijol con puerco es el plato más emblemático de los lunes en Yucatán. Su origen es mestizo: el frijol negro es de origen americano y el cerdo fue introducido por los españoles, por lo que se trata de un guiso colonial que surge del encuentro de dos mundos. La tradición de comerlo los lunes tiene una explicación práctica: en la península, la matanza de cerdos se realizaba los sábados y, ante la falta de refrigeración, la carne se salaba para conservarla. El lunes, al reincorporarse a las labores, lo más sencillo era cocer frijoles con esa carne salada. Otra versión sugiere que el plato tiene raíces en la comida de los esclavos africanos, quienes recibían frijoles y los cortes y huesos de cerdo desechados por sus amos, una preparación similar a la feijoada de Brasil. Con el tiempo, el plato evolucionó con la adición de ingredientes locales como el aguacate, el rábano y el chiltomate, hasta convertirse en el guiso que hoy conocemos y que se sirve cada lunes en los hogares yucatecos.[reference:2][reference:3]',
  trucoChef:
    'La clave está en la cocción lenta y en no añadir la sal hasta el final (la sal endurece la piel del frijol). Si quieres un sabor más profundo, prepara el sofrito de cebolla y jitomate y añádelo al guiso. La carne de cerdo debe cocerse directamente en el caldo de frijol, sin freírla antes. Y no olvides el epazote: es el aromatizante que le da el carácter yucateco al plato.',
  tip: 'El frijol con puerco sabe mejor al día siguiente, cuando los sabores se han asentado. Puedes prepararlo con un día de anticipación y recalentarlo suavemente. Acompaña con arroz blanco, tortillas de maíz calientes y una mesa generosa de guarniciones frescas. Si quieres un toque más auténtico, sirve el caldo en una jarrita de barro aparte, como se acostumbra en Yucatán.[reference:4]',
  sustituciones: [
    { falta: 'costilla_cerdo', reemplazo: 'lomo de cerdo, pierna o una mezcla de cortes en trozos' },
    { falta: 'frijol_negro', reemplazo: 'frijol bayo o pinto (el sabor cambia, pero la técnica es la misma)' },
    { falta: 'epazote', reemplazo: 'cilantro (un manojo, atado con hilo de cocina)' },
    { falta: 'manteca_cerdo', reemplazo: 'aceite vegetal para el sofrito' },
  ],
  chefInicio:
    'Hoy vas a preparar un frijol con puerco yucateco, el plato de los lunes en Yucatán. Vamos a cocer frijoles negros con epazote y especias, a añadir carne de cerdo para que se cocine lentamente en el caldo, y a preparar una mesa de guarniciones frescas. Es un guiso sencillo pero lleno de historia y de sabor.',
  chefFinal:
    'Listo. Tienes un frijol con puerco yucateco con frijoles cremosos, carne tierna y un caldo lleno de sabor. Acompáñalo con arroz, rábano, cilantro, cebolla, aguacate y chiltomate. Un pedazo de la tradición de Yucatán en tu mesa.',
  erroresComunes: [
    'No remojar el frijol (la cocción tarda demasiado y queda menos tierno)',
    'Agregar la sal al principio (endurece la piel del frijol)',
    'Cocer la carne por separado (se pierde la integración de sabores)',
    'Dejar el guiso demasiado aguado (debe tener consistencia de guiso espeso)',
    'Servir sin guarniciones frescas (el plato se siente pesado)',
  ],
  señalesExito: {
    vista: 'Guiso de frijol negro espeso, con trozos de carne de cerdo tiernos, un caldo oscuro y brillante, y una mesa llena de guarniciones coloridas.',
    olor: 'Aroma a frijol cocido, epazote, cebolla y carne de cerdo, con un ligero toque de chile habanero.',
    textura: 'Frijoles cremosos y tiernos, carne de cerdo que se deshace fácilmente, caldo espeso con cuerpo.',
  },
  rescates: [
    {
      problema: 'El frijol quedó duro',
      solucion: 'Faltó tiempo de cocción o se añadió sal demasiado pronto. Cocina por más tiempo a fuego bajo, añadiendo agua caliente si es necesario, hasta que el frijol se ablande.',
    },
    {
      problema: 'El guiso quedó demasiado aguado',
      solucion: 'Cocina destapado a fuego medio-alto durante unos minutos, moviendo ocasionalmente, hasta que el caldo reduzca y espese. También puedes machacar un poco de frijol con una cuchara para espesar el caldo.',
    },
    {
      problema: 'La carne quedó dura o seca',
      solucion: 'La carne necesitaba más tiempo de cocción o era un corte demasiado magro. Cocina por 30 minutos más a fuego bajo. Para la próxima, usa cortes con un poco de grasa, como la costilla o el lomo con capa de grasa.',
    },
  ],
  tags: [
    'mexicana',
    'yucatan',
    'peninsula',
    'frijol-con-puerco',
    'frijol-negro',
    'cerdo',
    'lunes',
    'tradicion',
    'mestizo',
    'guiso',
  ],
  popularidad: 96,
};