// data/recetas/mundial/tailandia/pad-thai.ts
import type { Receta } from '@/types/receta';

export const PAD_THAI: Receta = {
  id: 'pad-thai',
  titulo: 'Pad Thai auténtico',
  imagen: require('../../../../assets/images/recetas/pad-thai.webp'),
  descripcion:
    'El plato callejero más famoso de Tailandia: fideos de arroz salteados al wok con salsa de tamarindo, cacahuate tostado, huevo, brotes de soja y cebollín. Un equilibrio exacto de dulce, ácido, salado y picante que se aprende a dominar en el wok. La técnica está en preparar todos los ingredientes antes de encender el fuego, porque el salteado tarda menos de 4 minutos.',
  cocina: 'tailandesa',
  tecnicaPrincipal: 'salteado al wok y equilibrio agridulce-salado',
  nivelChef: 3,
  categoria: 'comida',
  rolCulinario: 'plato_principal',
  porciones: 4,
  tiempoMinutos: 40,
  dificultad: 'media',
  esPremium: true,
  regionMundo: 'asiatica',
  ingredientes: [
    { id: 'fideos_arroz', cantidad: 0.25, unidad: 'kg' },
    { id: 'pechuga_pollo', cantidad: 0.35, unidad: 'kg' },
    { id: 'huevo', cantidad: 2, unidad: 'pieza' },
    { id: 'tamarindo', cantidad: 0.04, unidad: 'kg' },
    { id: 'salsa_pescado', cantidad: 0.04, unidad: 'litro' },
    { id: 'azucar_morena', cantidad: 0.03, unidad: 'kg' },
    { id: 'ajo', cantidad: 3, unidad: 'pieza' },
   { id: 'chalota', cantidad: 0.06, unidad: 'kg' },  // 2 × 30g = 60g
    { id: 'cebollin', cantidad: 4, unidad: 'pieza' },
    { id: 'brotes_soja', cantidad: 0.1, unidad: 'kg' },
    { id: 'cacahuate', cantidad: 0.05, unidad: 'kg' },
    { id: 'limon', cantidad: 2, unidad: 'pieza' },
    { id: 'chile_seco', cantidad: 2, unidad: 'pieza' },
    { id: 'aceite', cantidad: 0.03, unidad: 'litro' },
  ],
  aprendizajes: [
    'preparar la mise en place antes de saltear',
    'rehidratar fideos de arroz sin pasarlos',
    'balancear dulce-ácido-salado-picante',
    'usar el wok a fuego alto',
    'armar la salsa Pad Thai base',
    'tostar cacahuate para toppings',
  ],
  tecnicas: [
    'salteado-wok',
    'mise-en-place',
    'equilibrio-sabores',
    'hidratacion-fideos',
    'tostado-frutos-secos',
  ],
  pasos: [
    {
      numero: 1,
      titulo: 'Rehidrata los fideos de arroz',
      descripcion:
        'Coloca los fideos de arroz en un tazón grande y cúbrelos con agua tibia (no caliente). Deja reposar 20–25 minutos hasta que estén flexibles pero aún firmes al centro. Escurre bien antes de saltear.',
      tiempo: '25 minutos',
      consejo:
        'Si los dejas demasiado tiempo se vuelven pasta. Si están muy firmes, saltearán mal. Deben doblarse sin romperse.',
      porQue:
        'Los fideos de arroz no se hierven como la pasta italiana: se hidratan para que el wok termine de cocerlos con la salsa.',
      mensajeChef:
        'El fideo de arroz no se cuece: se despierta en agua tibia y termina en el wok.',
      señalCorrecta:
        'Fideos flexibles, translúcidos en los bordes, opacos en el centro, sin romperse al doblarlos.',
      errorEvitar:
        'Usar agua hirviendo (se pegan) o dejarlos 1 hora (se deshacen).',
      nivelImportancia: 'clave',
    },
    {
      numero: 2,
      titulo: 'Prepara la salsa Pad Thai',
      descripcion:
        'En un tazón pequeño disuelve la pasta de tamarindo en 3 cucharadas de agua caliente. Agrega la salsa de pescado y el azúcar morena. Revuelve hasta que el azúcar se disuelva por completo. Prueba: debe saber dulce primero, ácido después y salado al final.',
      tiempo: '5 minutos',
      consejo:
        'Si tu tamarindo es muy ácido, aumenta el azúcar. Si es muy dulce, agrega un poco más de salsa de pescado.',
      porQue:
        'El balance exacto dulce-ácido-salado es el corazón del Pad Thai. La salsa se prepara aparte para no tener que corregir en el wok.',
      mensajeChef:
        'La salsa Pad Thai se prueba antes de tocar el fuego. Después ya no hay tiempo.',
      señalCorrecta:
        'Salsa color caramelo, espesa, con brillo, que sabe dulce-ácido-salado en ese orden.',
      errorEvitar:
        'Agregar los ingredientes directo al wok sin mezclarlos: no se integran bien.',
      nivelImportancia: 'critico',
    },
    {
      numero: 3,
      titulo: 'Prepara la mise en place',
      descripcion:
        'Antes de encender el fuego, ten todo listo: pollo en tiras finas, ajo y chalota picados, cebollín en tiras de 3 cm, brotes de soja escurridos, huevos batidos, cacahuate tostado y molido, limones partidos en cuartos y chile seco en hojuelas. El salteado es tan rápido que no tendrás tiempo de picar nada después.',
      tiempo: '15 minutos',
      consejo:
        'Pon todo en tazones pequeños, en el orden en que lo vas a usar. Es la técnica francesa de la mise en place aplicada al wok tailandés.',
      porQue:
        'El wok se cocina a fuego muy alto y cada ingrediente tarda segundos. Si no tienes todo listo, algo se quema.',
      mensajeChef:
        'En el wok no se cocina: se ejecuta. Todo debe estar listo antes de encender.',
      señalCorrecta:
        'Cada ingrediente en su tazón, todo al alcance de la mano, el wok ya caliente.',
      errorEvitar:
        'Saltear con ingredientes a medio picar o en tazones lejos del fuego.',
      nivelImportancia: 'critico',
    },
    {
      numero: 4,
      titulo: 'Saltea el pollo y el huevo',
      descripcion:
        'Calienta el wok a fuego alto hasta que humee ligeramente. Agrega 1 cucharada de aceite, luego el ajo y la chalota, y saltea 15 segundos. Agrega el pollo y saltea 2 minutos hasta que dore por fuera. Empuja el pollo a un lado del wok y agrega los huevos batidos. Revuelve rápido para hacer un huevo revuelto suave y mezcla con el pollo.',
      tiempo: '3 minutos',
      consejo:
        'El wok debe estar MUY caliente antes de agregar el aceite. Si no humea, no está listo.',
      porQue:
        'El salteado a fuego alto sella la carne, dora el ajo y cocina el huevo en segundos. Si bajas el fuego, todo se cuece al vapor y pierde textura.',
      mensajeChef:
        'El wok caliente es el alma de la cocina tailandesa. Sin humo, no hay salteado.',
      señalCorrecta:
        'Pollo dorado por fuera, jugoso por dentro. Huevo suave, aún brillante.',
      errorEvitar:
        'Wok tibio (el pollo suelta agua y se cuece) o huevo demasiado cocido (se vuelve seco).',
      nivelImportancia: 'clave',
    },
    {
      numero: 5,
      titulo: 'Agrega los fideos y la salsa',
      descripcion:
        'Incorpora los fideos escurridos al wok y saltea 30 segundos. Vierte la salsa Pad Thai y saltea 1–2 minutos hasta que los fideos la absorban. Deben quedar brillantes y ligeramente tiernos, no aguados.',
      tiempo: '3 minutos',
      consejo:
        'Si los fideos se pegan, agrega 1–2 cucharadas de agua caliente, no más aceite.',
      porQue:
        'Los fideos ya están hidratados, solo necesitan absorber la salsa y terminar de suavizarse con el calor del wok.',
      mensajeChef:
        'El fideo absorbe la salsa y se vuelve brillante. Si lo ves opaco, le falta fuego.',
      señalCorrecta:
        'Fideos brillantes, cubiertos de salsa, suaves pero con un ligero bocado.',
      errorEvitar:
        'Saltear demasiado (los fideos se pasan y se pegan) o muy poco (queda crudo al centro).',
      nivelImportancia: 'clave',
    },
    {
      numero: 6,
      titulo: 'Termina con brotes y cebollín',
      descripcion:
        'Apaga el fuego. Agrega los brotes de soja y el cebollín. Mezcla rápido: el calor residual los suaviza ligeramente pero conservan su textura crujiente.',
      tiempo: '30 segundos',
      consejo:
        'Los brotes y el cebollín van al final porque deben quedar crujientes, no cocidos.',
      porQue:
        'El contraste de texturas es parte del Pad Thai: fideos suaves, cacahuate crujiente, brotes frescos, cebollín con filo.',
      mensajeChef:
        'El Pad Thai se termina con frescura, no con más fuego.',
      señalCorrecta:
        'Brotes y cebollín mezclados, aún verdes y crujientes.',
      errorEvitar:
        'Cocinarlos con el fuego prendido: se suavizan y pierden textura.',
      nivelImportancia: 'normal',
    },
    {
      numero: 7,
      titulo: 'Sirve con toppings',
      descripcion:
        'Sirve el Pad Thai en platos calientes. Corona con cacahuate tostado molido, chile seco en hojuelas al gusto y un cuarto de limón al lado para que cada comensal ajuste la acidez.',
      tiempo: '1 minuto',
      consejo:
        'El limón se exprime en el plato, no antes. Cada quien ajusta su acidez al momento.',
      porQue:
        'El cacahuate aporta crocante y grasa, el chile el picante, el limón la acidez fresca. Los tres equilibran el dulce-salado de la salsa.',
      mensajeChef:
        'El Pad Thai se sirve con los toppings aparte. Cada comensal lo termina a su gusto.',
      señalCorrecta:
        'Plato con fideos brillantes, cacahuate crujiente por encima, limón al lado.',
      errorEvitar:
        'Exprimir el limón antes de servir o agregar el cacahuate en el wok.',
      nivelImportancia: 'normal',
    },
  ],
  historiaChef:
    'El Pad Thai es el plato nacional de Tailandia, pero no es tan antiguo como se cree: fue popularizado en los años 30 y 40 por el gobierno del primer ministro Plaek Phibunsongkhram como una forma de unificar la identidad culinaria tailandesa y reducir el consumo de arroz. La receta original mezcla la tradición china (fideos de arroz salteados al wok, traídos por inmigrantes) con ingredientes tailandeses (tamarindo, salsa de pescado, chile, cacahuate). Hoy es un plato callejero en todo el país, con versiones que varían de pueblo en pueblo: con pollo, camarones, tofu, o solo vegetales.',
  trucoChef:
    'La clave está en tres cosas: fideos bien hidratados pero firmes, wok MUY caliente, y la salsa preparada y probada antes de encender el fuego. El Pad Thai se hace en menos de 4 minutos; no hay tiempo para corregir. Si el wok no humea, no está listo. Y si el fideo se pega, agua caliente, no aceite.',
  tip: 'El Pad Thai sabe mejor recién hecho. Si lo vas a preparar para varios comensales, hazlo en tandas: una ración por wok, no más. Los fideos se pasan si se cocinan demasiado.',
  ahorro:
    'La salsa de pescado y el tamarindo son la inversión más alta, pero rinden para 10–15 recetas. El resto son ingredientes baratos y accesibles.',
  errorComun:
    'Sobre-hidratar los fideos antes de saltear. Si los dejas como pasta italiana, se pegan en el wok y se rompen. Deben estar flexibles pero firmes al centro.',
  sustituciones: [
    { falta: 'tamarindo', reemplazo: 'jugo de limón + azúcar morena (sabor distinto, pero funciona)' },
    { falta: 'salsa_pescado', reemplazo: 'salsa de soja + una pizca de sal' },
    { falta: 'brotes_soja', reemplazo: 'tiras finas de zanahoria cruda o lechuga en julianas' },
    { falta: 'chalota', reemplazo: 'cebolla morada en julianas finas' },
    { falta: 'cacahuate', reemplazo: 'almendra tostada molida o ajonjolí tostado' },
  ],
  chefInicio:
    'Hoy vamos a cocinar un Pad Thai auténtico: fideos de arroz salteados al wok con pollo, huevo, salsa de tamarindo y un toque de cacahuate tostado. Es la receta callejera más famosa de Tailandia y te va a enseñar dos cosas clave: cómo preparar tu mise en place como un profesional y cómo usar el wok a fuego alto.',
  chefFinal:
    'Listo. Tienes un Pad Thai con fideos brillantes, pollo dorado, huevo suave y el contraste crujiente del cacahuate y los brotes. Un pedazo de Bangkok en tu sartén. ¡A disfrutar!',
  erroresComunes: [
    'Hidratar los fideos en agua caliente (se pegan)',
    'No preparar la mise en place antes de encender el fuego',
    'Wok poco caliente (todo se cuece al vapor)',
    'Saltear los fideos demasiado tiempo (se pasan)',
    'Exprimir el limón antes de servir (pierde frescura)',
  ],
  señalesExito: {
    vista: 'Fideos brillantes color caramelo, cubiertos de salsa, con cacahuate crujiente por encima y limón al lado.',
    olor: 'Aroma a tamarindo ácido, salsa de pescado salada, ajo dorado y cacahuate tostado.',
    textura: 'Fideos suaves pero con ligero bocado, pollo dorado y jugoso, huevo suave, cacahuate y brotes crujientes.',
  },
  rescates: [
    {
      problema: 'Los fideos se pegaron en el wok',
      solucion: 'Les faltó agua o el wok estaba poco caliente. Agrega 2 cucharadas de agua caliente y mueve rápido. La próxima vez, calienta más el wok y no saltees más de 4 minutos.',
    },
    {
      problema: 'El Pad Thai quedó aguado o empapado',
      solucion: 'Los fideos estaban demasiado hidratados o la salsa tenía mucho líquido. La próxima vez, escurre bien los fideos y reduce el agua de la salsa. Como rescate, saltea 1 minuto más a fuego alto para evaporar líquido.',
    },
    {
      problema: 'El sabor está muy dulce o muy salado',
      solucion: 'Ajusta con limón (si está muy dulce) o con más cacahuate y brotes (si está muy salado). La próxima vez, prueba la salsa antes de usarla.',
    },
  ],
  tags: [
    'tailandesa',
    'asiatica',
    'pad-thai',
    'fideos-arroz',
    'tamarindo',
    'wok',
    'salteado',
    'callejero',
    'premium',
  ],
  popularidad: 96,
};