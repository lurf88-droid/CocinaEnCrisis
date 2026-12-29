// data/recetas/mundial/italia/pasta-fresca-tagliatelle.ts
import type { Receta } from '@/types/receta';

export const PASTA_FRESCA_TAGLIATELLE: Receta = {
  id: 'pasta-fresca-tagliatelle',
  titulo: 'Pasta fresca tagliatelle',
  imagen: require('../../../../assets/images/recetas/pasta-fresca-tagliatelle.webp'),
  descripcion:
    'La pasta fresca hecha a mano es una de las técnicas más antiguas y satisfactorias de la cocina italiana. Harina, huevos y un poco de aceite de oliva: nada más. Amasada, reposada, estirada y cortada en tiras anchas que se sirven con mantequilla, parmesano y pimienta negra. Un plato de la Emilia-Romaña que te enseña a amasar, a leer la masa y a cocinar pasta fresca al momento.',
  cocina: 'italiana',
  tecnicaPrincipal: 'amasado, laminado y corte de pasta fresca al huevo',
  nivelChef: 4,
  categoria: 'comida',
  rolCulinario: 'plato_principal',
  porciones: 4,
  tiempoMinutos: 90,
  dificultad: 'media',
  esPremium: true,
  regionMundo: 'italiana',
  ingredientes: [
    { id: 'harina', cantidad: 0.4, unidad: 'kg' },
    { id: 'semola_trigo', cantidad: 0.05, unidad: 'kg' },
    { id: 'huevo', cantidad: 4, unidad: 'pieza' },
    { id: 'aceite_oliva', cantidad: 0.015, unidad: 'litro' },
    { id: 'sal', cantidad: 0.005, unidad: 'kg' },
    { id: 'mantequilla', cantidad: 0.08, unidad: 'kg' },
    { id: 'queso_parmesano', cantidad: 0.08, unidad: 'kg' },
    { id: 'pimienta_negra', cantidad: 0.003, unidad: 'kg' },
    { id: 'albahaca_fresca', cantidad: 0.01, unidad: 'kg' },
  ],
  aprendizajes: [
    'hacer la fontana y mezclar la masa desde el centro',
    'amasar hasta obtener una masa lisa y elástica',
    'leer el punto de la masa (no pegajosa, no seca)',
    'reposar la masa para que se relaje el gluten',
    'laminar la masa con rodillo o máquina',
    'cortar tagliatelle al ancho correcto',
    'cocer pasta fresca en agua bien salada',
    'emulsionar mantequilla y parmesano para una salsa cremosa',
  ],
  tecnicas: [
    'amasado',
    'reposo-masa',
    'laminado',
    'corte-pasta',
    'hervido-pasta',
    'emulsion',
    'salsa-mantequilla',
  ],
  pasos: [
    {
      numero: 1,
      titulo: 'Forma la fontana con la harina',
      descripcion:
        'En una mesa de trabajo (o en un tazón grande), vierte la harina y la sémola en forma de montaña. Haz un hueco en el centro con la mano, como un cráter. Este hueco es donde irán los huevos y el aceite.',
      tiempo: '2 minutos',
      consejo:
        'Usa una mesa de trabajo lisa y limpia. Si trabajas en tazón, la fontana se hace igual, solo que más pequeña.',
      porQue:
        'La fontana permite incorporar los líquidos poco a poco, controlando la hidratación. Es la técnica tradicional italiana para hacer pasta al huevo.',
      mensajeChef:
        'La fontana es el inicio de toda pasta fresca. La harina recibe a los huevos.',
      señalCorrecta:
        'Montaña de harina con un hueco en el centro, sin derramar.',
      errorEvitar:
        'Hacer el hueco demasiado grande o demasiado pequeño: los huevos se escapan o no caben.',
      nivelImportancia: 'normal',
    },
    {
      numero: 2,
      titulo: 'Mezcla los huevos en el centro',
      descripcion:
        'Rompe los huevos en el centro de la fontana, agrega el aceite de oliva y la sal. Con un tenedor, bate los huevos sin romper las paredes de harina. Empieza a incorporar la harina del borde interior hacia el centro, mezclando con el tenedor hasta que los huevos formen una pasta espesa.',
      tiempo: '3 minutos',
      consejo:
        'Si la harina se rompe por un lado, tapa el hueco con un poco de harina. No entres en pánico: la masa se puede recuperar.',
      porQue:
        'Incorporar la harina poco a poco evita que la masa quede dura o seca. La sal y el aceite se integran desde el principio.',
      mensajeChef:
        'Los huevos se incorporan despacio. La prisa hace grumos.',
      señalCorrecta:
        'Mezcla espesa color amarillo pálido, con la harina integrándose desde los bordes.',
      errorEvitar:
        'Echar los huevos sin batir o integrar toda la harina de golpe (se forman grumos).',
      nivelImportancia: 'clave',
    },
    {
      numero: 3,
      titulo: 'Amasa la masa',
      descripcion:
        'Cuando la mezcla ya no se pueda trabajar con tenedor, pásala a la mesa y amasa con las manos durante 10 minutos. Empuja con la base de la palma hacia adelante, dobla la masa sobre sí misma y gira. Sigue hasta que la masa quede lisa, elástica y no pegajosa.',
      tiempo: '10 minutos',
      consejo:
        'Si la masa se pega, agrega un poco de sémola (no harina). Si está muy seca, un poco de agua. La masa debe quedar suave como la piel.',
      porQue:
        'El amasado desarrolla el gluten: la proteína que da elasticidad a la pasta. Sin gluten desarrollado, la pasta se rompe al estirarla.',
      mensajeChef:
        'La masa se amasa hasta que se siente como una mejilla. Suave, elástica, viva.',
      señalCorrecta:
        'Masa lisa, brillante, elástica. Al presionar con un dedo, vuelve a su forma.',
      errorEvitar:
        'Amasar poco (la masa se rompe al estirar) o amasar con harina en exceso (se seca).',
      nivelImportancia: 'critico',
    },
    {
      numero: 4,
      titulo: 'Reposa la masa',
      descripcion:
        'Envuelve la masa en film transparente o en un tazón tapado con un plato. Déjala reposar a temperatura ambiente durante 30 minutos. Este reposo es fundamental: el gluten se relaja y la masa se vuelve más fácil de estirar.',
      tiempo: '30 minutos',
      consejo:
        'No te saltes este paso. La masa reposada se estira sin encogerse ni romperse. La masa recién amasada se resiste.',
      porQue:
        'El reposo permite que el gluten se relaje. La masa se vuelve más extensible y el laminado es mucho más fácil.',
      mensajeChef:
        'La masa descansa. El gluten se relaja. El cocinero espera.',
      señalCorrecta:
        'Masa envuelta, a temperatura ambiente, después de 30 minutos se siente más suave.',
      errorEvitar:
        'No reposar (la masa se encoge al estirarla) o dejar reposar en el refrigerador (se endurece).',
      nivelImportancia: 'critico',
    },
    {
      numero: 5,
      titulo: 'Lamina la masa',
      descripcion:
        'Espolvorea la mesa con sémola. Corta la masa en porciones y estírala con rodillo o máquina para pasta. Si usas rodillo: estira desde el centro hacia afuera, girando la masa. Si usas máquina: pasa por los rodillos desde el ajuste más ancho hasta el más fino, enharinando entre cada pasada. La lámina debe quedar delgada y uniforme, casi translúcida.',
      tiempo: '15 minutos',
      consejo:
        'La sémola es mejor que la harina para espolvorear: evita que la masa se pegue y no la endurece. La lámina ideal es tan delgada que puedes leer el periódico a través.',
      porQue:
        'El laminado es el paso clave. Una lámina demasiado gruesa da una pasta pesada; demasiado delgada, se rompe al cortar. La pasta fresca debe quedar fina y uniforme.',
      mensajeChef:
        'La lámina de pasta se estira hasta que la luz la atraviesa. Ahí está el punto.',
      señalCorrecta:
        'Lámina delgada, uniforme, casi translúcida, sin agujeros ni partes más gruesas.',
      errorEvitar:
        'Estirar con harina en exceso (se seca y se rompe) o dejar la lámina muy gruesa (pasta pesada).',
      nivelImportancia: 'clave',
    },
    {
      numero: 6,
      titulo: 'Corta las tagliatelle',
      descripcion:
        'Espolvorea la lámina con sémola y enróllala sobre sí misma (como un rollo). Con un cuchillo afilado, corta el rollo en tiras de aproximadamente 6–8 mm de ancho. Desenrolla las tiras con cuidado, espolvoréalas con sémola para que no se peguen y colócalas en nidos o extiéndelas sobre la mesa.',
      tiempo: '10 minutos',
      consejo:
        'Tagliatelle significa "cortadas": no son espaguetis finos. El ancho clásico es el de un dedo meñique, unos 6–8 mm.',
      porQue:
        'El ancho de corte define la pasta. Tagliatelle anchas atrapan mejor la salsa cremosa de mantequilla y parmesano. Un corte demasiado fino sería fettuccine o incluso cabello de ángel.',
      mensajeChef:
        'Las tagliatelle se cortan al ancho de un dedo meñique. Ni más, ni menos.',
      señalCorrecta:
        'Tiras anchas y uniformes, espolvoreadas con sémola, sin pegarse.',
      errorEvitar:
        'Cortar demasiado fino (pasta equivocada) o no espolvorear con sémola entre tiras (se pegan en nidos).',
      nivelImportancia: 'clave',
    },
    {
      numero: 7,
      titulo: 'Cuece la pasta fresca',
      descripcion:
        'En una olla grande, pon abundante agua a hervir y agrega sal generosa (1 cucharada por cada litro de agua). Cuando hierva, agrega las tagliatelle y cuece durante 3–4 minutos, removiendo al inicio para que no se peguen. Prueba: la pasta fresca está al dente cuando cede ligeramente al morderla pero mantiene firmeza.',
      tiempo: '4 minutos',
      consejo:
        'La pasta fresca se cuece MUCHO más rápido que la seca: 3–4 minutos, no más. Saca una tira y pruébala a los 3 minutos. El punto es al dente.',
      porQue:
        'La pasta fresca ya está hidratada y solo necesita cocerse un par de minutos. Si te pasas, queda blanda. El agua bien salada es lo que da sabor a la pasta desde dentro.',
      mensajeChef:
        'La pasta fresca se cuece en minutos. Si te distraes, se pasa.',
      señalCorrecta:
        'Pasta al dente: firme al morder, cede ligeramente, no blanda.',
      errorEvitar:
        'Cocer demasiado (se pasa) o usar poca sal en el agua (pasta insípida).',
      nivelImportancia: 'critico',
    },
    {
      numero: 8,
      titulo: 'Saltea con mantequilla y parmesano',
      descripcion:
        'Escurre las tagliatelle reservando un poco de agua de cocción. En un sartén grande, derrite la mantequilla a fuego medio. Agrega la pasta escurrida, un cucharón de agua de cocción y el parmesano rallado. Saltea durante 30 segundos, moviendo constantemente, hasta que la mantequilla y el parmesano formen una salsa cremosa que cubra la pasta. Agrega pimienta negra recién molida y albahaca fresca en tiras.',
      tiempo: '2 minutos',
      consejo:
        'El agua de cocción es mágica: contiene almidón que ayuda a emulsionar la mantequilla y el parmesano en una salsa cremosa. No la tires.',
      porQue:
        'La emulsión de mantequilla, parmesano y agua de cocción crea una salsa cremosa sin necesidad de crema. Es la técnica clásica italiana de la pasta al burro e parmigiano.',
      mensajeChef:
        'La pasta se termina en el sartén, no en la olla. La salsa se emulsiona con el calor y el agua de cocción.',
      señalCorrecta:
        'Pasta envuelta en una salsa cremosa, brillante, sin grumos de queso.',
      errorEvitar:
        'Agregar el parmesano en frío y sin agua (se pega en grumos) o saltear con fuego muy alto (la mantequilla se quema).',
      nivelImportancia: 'critico',
    },
  ],
  historiaChef:
    'La pasta fresca al huevo es una tradición de la Italia central y del norte, especialmente de la Emilia-Romaña, donde nació la tagliatelle. La leyenda cuenta que en 1487, el cocinero del señor de Bolonia, Giovanni II Bentivoglio, creó la tagliatelle inspirado en los cabellos dorados de Lucrecia Borgia, que pasaba por la ciudad. Sea verdad o no, la tagliatelle es hoy una de las pastas más emblemáticas de Italia, servida clásicamente con ragú boloñés, o al burro e parmigiano como en esta receta. La técnica de la fontana, el amasado, el reposo y el laminado a mano es la misma que se ha usado durante siglos en las cocinas caseras italianas.',
  trucoChef:
    'Tres secretos para una pasta fresca perfecta: (1) la masa debe amasarse hasta que quede suave como la piel, ni pegajosa ni seca; (2) el reposo de 30 minutos no se salta: relaja el gluten y facilita el laminado; (3) el agua de cocción es mágica: contiene almidón que emulsiona la salsa de mantequilla y parmesano. Y el punto de la pasta fresca es 3–4 minutos: más, se pasa.',
  tip: 'La pasta fresca se puede preparar con anticipación. Córtala en tagliatelle, espolvorea con sémola, forma nidos y déjala secar 1 hora a temperatura ambiente, o congélala en bolsas herméticas hasta 1 mes. Al cocinarla congelada, échala directo al agua hirviendo: no la descongeles antes.',
  ahorro:
    'La pasta fresca es muy económica: harina, huevos y poco más. Rinde mucho y se puede hacer en grandes cantidades para congelar. El parmesano es lo más caro, pero rinde para muchas recetas y le da el sabor característico. No escatimes en él: un buen parmesano hace la diferencia.',
  errorComun:
    'Cocer la pasta fresca demasiado tiempo. La pasta fresca se cuece en 3–4 minutos, no en 10 como la seca. Si la dejas más, queda blanda y pierde textura. Prueba una tira a los 3 minutos para encontrar el punto al dente.',
  sustituciones: [
    { falta: 'semola_trigo', reemplazo: 'harina (la masa queda más suave pero funciona)' },
    { falta: 'queso_parmesano', reemplazo: 'queso manchego curado o grana padano rallado' },
    { falta: 'mantequilla', reemplazo: 'aceite de oliva (sabor distinto, pero funciona)' },
    { falta: 'albahaca_fresca', reemplazo: 'perejil fresco picado o dejar sin hierba' },
  ],
  chefInicio:
    'Hoy vamos a hacer pasta fresca tagliatelle a mano: harina, huevos, un poco de aceite de oliva. La amasamos, la dejamos reposar, la estiramos hasta que quede casi translúcida y la cortamos en tiras anchas. Luego la servimos con mantequilla, parmesano y pimienta negra. Es una de las técnicas más antiguas y satisfactorias de la cocina italiana.',
  chefFinal:
    'Listo. Tienes tagliatelle frescas hechas a mano, envueltas en una salsa cremosa de mantequilla y parmesano, con pimienta negra y albahaca. Un plato de la Emilia-Romaña en tu mesa. ¡A disfrutar!',
  erroresComunes: [
    'No amasar suficiente (la masa se rompe al estirar)',
    'No dejar reposar la masa (se encoge al estirar)',
    'Estirar con harina en exceso (la masa se seca)',
    'Cocer la pasta fresca más de 4 minutos (se pasa)',
    'Agregar el parmesano sin agua de cocción (se forman grumos)',
  ],
  señalesExito: {
    vista: 'Tagliatelle anchas, brillantes, envueltas en una salsa cremosa de mantequilla y parmesano, con pimienta negra y albahaca fresca por encima.',
    olor: 'Aroma a mantequilla derretida, parmesano curado, pimienta negra y albahaca fresca.',
    textura: 'Pasta al dente, firme al morder pero suave, salsa cremosa y brillante que cubre cada tira.',
  },
  rescates: [
    {
      problema: 'La masa se rompe al estirarla',
      solucion: 'Falta amasado o la masa no reposó lo suficiente. Amasa 5 minutos más y deja reposar otros 30 minutos. Si la masa se rompe igual, estírala más gruesa (menos fina) y corta tagliatelle más anchas.',
    },
    {
      problema: 'La masa se pega a la mesa o al rodillo',
      solucion: 'Falta sémola. Espolvorea sémola (no harina) sobre la masa y la mesa. La harina se absorbe y endurece la masa; la sémola evita que se pegue sin absorber humedad.',
    },
    {
      problema: 'La pasta quedó blanda o pasada',
      solucion: 'Se coció demasiado tiempo. La pasta fresca se cuece en 3–4 minutos, no más. La próxima vez, prueba una tira a los 3 minutos. Si ya está pasada, sírvela igual: la salsa cremosa la disimula.',
    },
  ],
  tags: [
    'italiana',
    'mediterranea',
    'pasta-fresca',
    'tagliatelle',
    'huevo',
    'amasado',
    'laminado',
    'parmesano',
    'mantequilla',
    'premium',
  ],
  popularidad: 97,
};