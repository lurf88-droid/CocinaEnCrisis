// data/contenido-academia.ts
import type { ContenidoLeccion } from '@/data/academia';

/**
 * Contenido de lectura para las lecciones que vienen de TECNICAS
 * (que originalmente solo tenían metadata de práctica: señal + errores).
 *
 * Cada entrada se mergea por id en `LECCIONES_MIGRADAS`.
 */
export const CONTENIDO_MIGRADAS: Record<string, ContenidoLeccion> = {
  // ======================================================
  // 🔪 FUNDAMENTOS
  // ======================================================

  'cortes-basicos': {
    introduccion:
      'El cuchillo es lo primero que tocas cada vez que cocinas. Si los cortes son parejos, todo lo demás se vuelve más fácil: la cocción es uniforme, el sabor se distribuye igual y el platillo se ve mejor.',
    bloques: [
      {
        titulo: 'Juliana',
        texto:
          'Tiras finas y largas. Se usa para zanahoria, calabaza y pimiento. Corta en láminas y luego en tiras de unos 4 cm por 3 mm. Es el corte clásico de las ensaladas y guarniciones.',
      },
      {
        titulo: 'Brunoise',
        texto:
          'Cubos pequeños de 2-3 mm. El punto de partida de sofritos, salsas y guarniciones finas. Primero juliana, luego giras 90° y cortas cubos. Es el corte más usado en la cocina clásica.',
      },
      {
        titulo: 'Chiffonade',
        texto:
          'Tiras finas de hojas verdes. Enrolla la albahaca, espinaca o col como un cigarro y corta en tiras delgadas. Para ensaladas, guarniciones y salsas que piden hierbas frescas.',
      },
      {
        titulo: 'Mirepoix',
        texto:
          'El trío de cebolla, zanahoria y apio en brunoise. Base aromática de casi toda la cocina francesa. No es solo un corte: es un método de sabor. Se sofríe antes de agregar líquidos.',
      },
      {
        titulo: 'El cuchillo correcto',
        texto:
          'Cuchillo de chef para casi todo. Serrucho para pan y tomate. Puntilla para pelar y cortar pequeño. Un cuchillo filoso es más seguro que uno desafilado: el desafilado se resbala y corta donde no debe.',
      },
    ],
    cierre:
      'Cuando cortas parejo, cocinas parejo. El cuchillo es la base invisible de toda receta.',
    datoCurioso:
      'La palabra "brunoise" viene del francés antiguo "brounoisse", que significaba "tostado". En el siglo XVII se aplicaba a carnes doradas; hoy es solo el corte en cubos.',
  },

  'coccion-huevo': {
    introduccion:
      'El huevo es la prueba definitiva del cocinero. Quien domina un huevo poché, un huevo duro sin anillo verde y un estrellado con yema líquida, entiende de verdad el fuego.',
    bloques: [
      {
        titulo: 'Huevo duro perfecto',
        texto:
          'Agua a hervor, huevo sumergido con cuchara. 8 minutos para yema cremosa, 10 minutos para yema firme. Choque térmico inmediato en agua con hielo para cortar la cocción. Eso evita el anillo verde (sulfuro de hierro).',
      },
      {
        titulo: 'Huevo poché',
        texto:
          'Agua apenas hirviendo, un chorro de vinagre. Rompe el huevo en un bol, forma un remolino con la cuchara y vierte el huevo al centro. 3 minutos. La clara debe quedar firme pero la yema líquida.',
      },
      {
        titulo: 'Huevo estrellado',
        texto:
          'Sartén antiadherente caliente, aceite o mantequilla, huevo directo. Fuego medio. Si quieres clara cocida y yema líquida, tapa 30 segundos. No lo muevas: el huevo se cocina solo.',
      },
      {
        titulo: 'Huevo revuelto cremoso',
        texto:
          'Fuego bajo, huevo batido, mantequilla. Revuelve lento y sin parar. Retira del fuego antes de que termine: la cocción sigue con el calor residual de la sartén. Ese es el secreto de los huevos cremosos.',
      },
    ],
    cierre:
      'Un huevo bien hecho dice más de un cocinero que un plato complicado. Es la prueba de fuego.',
    datoCurioso:
      'El anillo verde del huevo duro es sulfuro de hierro. Se forma por sobrecocción. No es tóxico, pero sí es prueba visible de que te pasaste del tiempo.',
  },

  'coccion-arroz': {
    introduccion:
      'El arroz tiene una regla que nadie te dice: cada variedad pide agua distinta. Aprender a leer la cantidad correcta y respetar el reposo es el 90% de la técnica.',
    bloques: [
      {
        titulo: 'Proporciones por tipo',
        texto:
          'Arroz blanco de grano largo: 1 taza de arroz por 2 de agua. Arroz integral: 1 por 2.5 y 40 minutos. Arroz para sushi: 1 por 1.2 de agua. Arroz rojo mexicano: 1 por 1.5 más el sofrito.',
      },
      {
        titulo: 'Tostar primero',
        texto:
          'En la cocina mexicana el arroz se dora en aceite antes de agregar el líquido. Esto sella los granos, evita que se peguen y da sabor a nuez. Es la diferencia entre arroz "con agua" y arroz "guisado".',
      },
      {
        titulo: 'El reposo',
        texto:
          'Una vez que el líquido se absorbe, apaga el fuego y deja reposar 10 minutos tapado. El vapor termina de cocer el centro del grano. Si lo destapas antes, queda duro en el corazón.',
      },
      {
        titulo: 'No revolver',
        texto:
          'Una vez que el agua hierve con el arroz, no lo revuelvas. El arroz se pega al soltar el almidón y la textura se arruina. Si necesitas mover, agita la olla con las asas, no metas cuchara.',
      },
    ],
    cierre:
      'El arroz no se cocina, se deja cocinar. La paciencia es el ingrediente principal.',
    datoCurioso:
      'En Japón el arroz se lava hasta que el agua sale clara. En México, no se lava. Las dos técnicas son correctas: depende de qué variedad estés usando.',
  },

  'coccion-proteina': {
    introduccion:
      'Cocinar carne es controlar dos cosas: fuego y temperatura interna. Si dominas eso, cualquier corte queda bien. El resto es costumbre.',
    bloques: [
      {
        titulo: 'El sellado',
        texto:
          'Sartén muy caliente, carne seca por fuera (sécate con papel). No la muevas los primeros 2 minutos. Cuando se despega sola, está lista para voltear. Esto es la reacción de Maillard: la corteza dorada que da sabor.',
      },
      {
        titulo: 'Temperatura interna',
        texto:
          'Res: 55°C término medio, 63°C tres cuartos, 71°C bien cocido. Cerdo: 63°C. Pollo: 74°C (no hay término medio seguro). Un termómetro de cocina te ahorra años de prueba y error.',
      },
      {
        titulo: 'El reposo',
        texto:
          'Después de cocinar, deja reposar la carne 5-10 minutos antes de cortar. Los jugos se redistribuyen. Si la cortas caliente, se escapan a la tabla y la carne queda seca.',
      },
      {
        titulo: 'Cuándo salar',
        texto:
          'Salar 40 minutos antes (o hasta 24 horas) para carnes gruesas. Salar justo antes de cocinar para cortes delgados. Salar al final solo si no tienes tiempo. Demasiado pronto = carne seca; demasiado tarde = sabor plano.',
      },
    ],
    cierre:
      'La carne no se quema: se sobrecuece. El termómetro es tu mejor amigo en la cocina.',
    datoCurioso:
      'El "reposo" de la carne se estudió científicamente apenas en el siglo XX. Antes se creía que era un mito de cocineros. Hoy es técnica obligatoria en cualquier restaurante.',
  },

  sofrito: {
    introduccion:
      'El sofrito es la base de la cocina mexicana y mediterránea. Es el momento en que la cebolla, el ajo y el jitomate se transforman en el sabor de todo lo que viene después.',
    bloques: [
      {
        titulo: 'Qué es',
        texto:
          'Cocinar aromáticos (cebolla, ajo, pimiento, jitomate) en grasa a fuego medio-bajo, hasta que se vuelven dulces y translúcidos. No se doran: se suavizan. Esa diferencia es toda la técnica.',
      },
      {
        titulo: 'La secuencia',
        texto:
          'Primero cebolla (más tiempo), luego ajo (se quema rápido), luego jitomate u otros (sueltan líquido). Cada ingrediente tiene su tiempo. Agregar todo junto = cebolla cruda con ajo quemado.',
      },
      {
        titulo: 'Fuego correcto',
        texto:
          'Medio-bajo. Si chisporrotea fuerte, está muy alto. La cebolla debe volverse transparente, no dorada. La diferencia entre dulce y amargo es solo temperatura.',
      },
      {
        titulo: 'Cuándo termina',
        texto:
          'Cuando el jitomate cambia de color (de rojo brillante a rojo oscuro), cuando la mezcla se ve espesa, cuando el aroma llena la cocina. Ese es el punto. No hay reloj: hay olfato.',
      },
    ],
    cierre:
      'El sofrito es la base del sabor mexicano. Un sofrito bien hecho se huele desde la otra habitación.',
    datoCurioso:
      'En Italia el soffritto usa cebolla, zanahoria y apio. En México el sofrito usa cebolla, ajo y jitomate. La técnica es la misma: cocinar aromáticos en grasa para crear sabor base.',
  },

  'deshebrar-pollo': {
    introduccion:
      'El pollo deshebrado es versátil, económico y rinde para muchas comidas. La técnica importa: si lo hierves mal queda seco; si lo deshebras mal queda fibroso.',
    bloques: [
      {
        titulo: 'Cómo cocerlo',
        texto:
          'Pechuga o muslo en agua con sal, ajo, cebolla y laurel. Hervor suave 15-20 minutos (pechuga) o 25-30 (muslo). No hervor violento: la carne se seca y queda fibrosa.',
      },
      {
        titulo: 'Cómo deshebrarlo',
        texto:
          'Deja enfriar un poco (no frío del todo). Con dos tenedores, tira en direcciones opuestas. Si está caliente, se deshace. Si está muy frío, se resiste y se rompe en lugar de separarse en hebras.',
      },
      {
        titulo: 'El truco del caldo',
        texto:
          'Usa el caldo de la cocción para humedecer el pollo deshebrado. Un chorrito antes de usarlo en tacos, enchiladas o ensaladas. Sabor extra gratis que la mayoría tira.',
      },
      {
        titulo: 'Los usos',
        texto:
          'Tinga, enchiladas, tacos dorados, ensalada César, quesadillas, tamales. El pollo deshebrado es la base de media cocina mexicana casera. Domínalo y multiplicas tu recetario.',
      },
    ],
    cierre:
      'El pollo deshebrado no es sobrante: es ingrediente. Y bien hecho, es un comodín.',
    datoCurioso:
      'En México se dice "pollo deshebrado" y en España "pollo desmenuzado". El método es el mismo. La palabra "deshebrar" viene de "hebra", que es como se separa la fibra.',
  },

  fritura: {
    introduccion:
      'Freír no es solo cocinar en aceite. Es controlar temperatura, cantidad y tiempo. Freír mal quema por fuera y deja crudo por dentro; freír bien es crujiente y dorado.',
    bloques: [
      {
        titulo: 'Temperatura',
        texto:
          'Aceite a 170-180°C. Si no tienes termómetro: un cubo de pan se dora en 60 segundos cuando está listo. Si se dora antes, muy caliente. Si tarda más, frío. No frías a fuego alto: el aceite se quema antes de que el alimento se cocine.',
      },
      {
        titulo: 'No sobrecargar',
        texto:
          'Pocos alimentos a la vez. Si llenas la sartén, la temperatura baja y el alimento se humedece en lugar de freírse. Frita en tandas. La paciencia es la diferencia entre crujiente y grasoso.',
      },
      {
        titulo: 'Escurrir bien',
        texto:
          'Sobre papel absorbente o rejilla. Nunca en un plato: el vapor se condensa y ablanda el crujiente. Si el alimento está grasoso, tu aceite estaba frío. No es culpa del aceite, es de la temperatura.',
      },
      {
        titulo: 'Seguridad',
        texto:
          'No uses agua cerca del aceite caliente. Si se prende, tapa la sartén con una tapa metálica. No uses agua. El aceite caliente no perdona y esto no es opcional.',
      },
    ],
    cierre:
      'La fritura perfecta es crujiente por fuera, jugosa por dentro. Todo se reduce a temperatura.',
    datoCurioso:
      'En Japón la fritura se llama tempura y llegó con los portugueses en el siglo XVI. Los japoneses perfeccionaron la técnica hasta convertirla en un arte marcial culinario.',
  },

  'reposteria-basica': {
    introduccion:
      'La repostería es química comestible. A diferencia de la cocina salada, en repostería no puedes "corregir" a mitad del proceso. La precisión importa desde el primer gramo.',
    bloques: [
      {
        titulo: 'Medir con precisión',
        texto:
          'Harina al ras del medidor, no apretada. Azúcar compacta, luego al ras. Mantequilla a temperatura ambiente (no derretida). Un gramo de más arruina una receta. Una balanza de cocina es inversión obligatoria.',
      },
      {
        titulo: 'Temperatura ambiente',
        texto:
          'Huevos, mantequilla, leche a temperatura ambiente. Si están fríos, la mezcla no emulsiona y el resultado es irregular. Sacar los ingredientes 30 minutos antes no es capricho: es técnica.',
      },
      {
        titulo: 'No abrir el horno',
        texto:
          'Los primeros 15 minutos son críticos. La estructura se forma. Si abres el horno antes, se colapsa. La paciencia es parte de la receta, y ver a través del vidrio no es opcional.',
      },
      {
        titulo: 'Por qué fallan los pasteles',
        texto:
          'Horno poco caliente (no sube). Horno muy caliente (se dora por fuera, crudo por dentro). Mezcla demasiado (gluten se desarrolla, queda duro). Olvidar polvo de hornear (no leuda). Cada error tiene nombre y solución.',
      },
    ],
    cierre:
      'En repostería, la receta es un contrato. Síguela al pie de la letra y el resultado será el prometido.',
    datoCurioso:
      'El brownie fue inventado por accidente en 1893 en el Palmer House Hotel de Chicago. Un cocinero olvidó el polvo de hornear y creó un postre más famoso que el original que intentaba hacer.',
  },

  'equilibrio-sabores': {
    introduccion:
      'Un buen platillo no es "sabroso". Es "equilibrado". Los sabores básicos (dulce, salado, ácido, amargo, umami) se sostienen entre sí como una orquesta. Si uno falla, todo se siente.',
    bloques: [
      {
        titulo: 'Los cinco sabores',
        texto:
          'Dulce, salado, ácido, amargo, umami. No son opuestos: son complementarios. Un platillo con solo sal y grasa se siente "plano". Un chorrito de limón lo transforma por completo.',
      },
      {
        titulo: 'El rol del ácido',
        texto:
          'El ácido (limón, vinagre, tomate verde) corta la grasa, despierta el sabor y equilibra el dulzor. Casi todo platillo mejora con un toque de ácido al final. Pruébalo antes de servir. Es el ajuste más fácil y más ignorado.',
      },
      {
        titulo: 'El rol de la grasa',
        texto:
          'La grasa lleva sabor y da textura. Sin grasa, el platillo se siente seco y plano. Con demasiada, se siente pesado. El balance está en el medio, y depende del platillo.',
      },
      {
        titulo: 'El punto de sal',
        texto:
          'Salar no es "agregar sal". Es ajustar el sabor. Prueba, ajusta, prueba otra vez. La sal intensifica todos los demás sabores. Un platillo sin sal se siente "incompleto" aunque tenga muchos ingredientes.',
      },
      {
        titulo: 'El umami',
        texto:
          'El quinto sabor. Está en el jitomate, el queso, la carne, la salsa de soya, los champiñones. Da profundidad y "sensación de lleno". Es lo que hace que un platillo se sienta completo.',
      },
    ],
    cierre:
      'Cocinar es equilibrar. Probar y ajustar es la técnica más importante de todas, y la que menos se enseña.',
    datoCurioso:
      'El umami fue identificado por el químico japonés Kikunae Ikeda en 1908, analizando el caldo dashi. Tardaron 80 años en aceptarlo como el quinto sabor básico.',
  },

  // ======================================================
  // 🥫 SALSAS
  // ======================================================

  'salsa-roja': {
    introduccion:
      'La salsa roja es el corazón de la cocina mexicana. No es solo "jitomate molido": es la base de chilaquiles, huevos rancheros, enchiladas, pastel azteca y media despensa nacional.',
    bloques: [
      {
        titulo: 'El jitomate: asado vs hervido',
        texto:
          'Asado (comal o plancha) = sabor más intenso, ligeramente ahumado. Hervido = más suave, dulce, "fresco". Cada versión tiene su platillo: enchiladas = asado; huevos rancheros = hervido.',
      },
      {
        titulo: 'Rehidratar los chiles',
        texto:
          'Chiles secos (guajillo, ancho, pasilla) en agua caliente 15-20 minutos. Escurre, licua con jitomate, ajo, cebolla y un poco del agua de remojo. Cuela si quieres textura fina.',
      },
      {
        titulo: 'El sofrito final',
        texto:
          'Licuar todo junto no es suficiente. Hay que sofreír la salsa 5-10 minutos en aceite caliente. Esto desarrolla sabor, evapora el exceso de agua y la hace "salsa" en lugar de "jugo".',
      },
      {
        titulo: 'El colado',
        texto:
          'Para enchiladas y platillos que requieren textura lisa, cuela la salsa. Para chilaquiles o guisos rústicos, no cueles. La textura cambia el platillo. No es lo mismo.',
      },
    ],
    cierre:
      'Una buena salsa roja tarda 30 minutos. Una salsa roja perfecta tarda 2 horas. La diferencia se siente en cada bocado.',
    datoCurioso:
      'Los aztecas llamaban "chilmolli" a las salsas de chile. La palabra "salsa" llegó con los españoles. La técnica, sin embargo, es anterior a la conquista por siglos.',
  },

  'salsa-verde': {
    introduccion:
      'La salsa verde es el contrapunto ácido de la cocina mexicana. Tomate verde, chile serrano, cilantro. Tres ingredientes que se convierten en la salsa más versátil de México.',
    bloques: [
      {
        titulo: 'El tomate verde',
        texto:
          'No es un tomate. Es un tomatillo, una fruta emparentada con la ciruela. Se cuece en cáscara (la cáscara se quita después). Ácido, brillante, es la base de la salsa y de media cocina mexicana.',
      },
      {
        titulo: 'El chile serrano',
        texto:
          'Verde, fresco, picoso. Se usa crudo (sabor fresco, picoso fuerte) o cocido (sabor suave, picoso dulce). La cantidad define el nivel: 1 chile = suave, 4 = medio, 8 = picoso de verdad.',
      },
      {
        titulo: 'Cruda vs cocida',
        texto:
          'Cruda: sabor fresco, vegetal, picoso fuerte. Cocida (hervida 10 min): sabor más dulce, picoso suave, color menos intenso. La cruda es para tacos; la cocida para guisos.',
      },
      {
        titulo: 'El cilantro',
        texto:
          'Se agrega al final, nunca antes. El calor destruye el sabor fresco. Licuar con la salsa en el último momento. O picar fresco y agregar por encima al servir. El cilantro no se cuece: se corona.',
      },
    ],
    cierre:
      'La salsa verde no es "la otra salsa". Es la salsa que define el carácter mexicano: ácida, fresca, picoso justo.',
    datoCurioso:
      'El tomate verde es originario de México y fue domesticado antes que el jitomate rojo. Los aztecas lo llamaban "tomatl", los españoles lo llamaron "tomate" y luego el rojo se quedó con el nombre.',
  },

  'reduccion-salsa': {
    introduccion:
      'Reducir es concentrar. Cuando quitas agua de una salsa por evaporación, intensificas todos los sabores. Es la técnica más simple pero también la más poderosa.',
    bloques: [
      {
        titulo: 'Qué es reducir',
        texto:
          'Cocer una salsa a fuego medio-alto sin tapa hasta que pierda parte de su volumen por evaporación. Los sabores se concentran, la textura se espesa. No se agrega espesante: se quita líquido.',
      },
      {
        titulo: 'Cuándo reducir',
        texto:
          'Salsas de vino para carnes, salsas de tomate para pasta, glaseados, demi-glace. Cualquier salsa que se sienta "aguada" o "débil" puede mejorarse con reducción.',
      },
      {
        titulo: 'Cómo saber si está lista',
        texto:
          'El punto "nappé": la salsa cubre el dorso de una cuchara y se mantiene sin escurrir. Si se escurre, sigue aguada. Si se pega, está demasiado espesa. Es una prueba visual, no de reloj.',
      },
      {
        titulo: 'Cuándo no reducir',
        texto:
          'Salsas que ya son espesas (crema, mayonesa, purés). Salsas con mucho almidón (se pegan). Salsas con huevo (se cuajan). Cada salsa tiene su técnica y no todas aceptan reducción.',
      },
      {
        titulo: 'El cuidado con la sal',
        texto:
          'Reducir concentra también la sal. Si la salsa está salada antes de reducir, se vuelve insoportable. Sal al final, siempre. Y prueba antes de reducir.',
      },
    ],
    cierre:
      'Una reducción perfecta es sabor concentrado. Es la diferencia entre "una salsa" y "una gran salsa".',
    datoCurioso:
      'Los chefs franceses llaman "glace" al resultado de reducir un fondo hasta que se vuelve jarabe. Un litro de fondo se convierte en 200 ml de glace. Es intenso y vale oro en la cocina.',
  },

  'rehidratar-chiles': {
    introduccion:
      'Los chiles secos son un mundo. Cuando los rehidratas, pasan de ser "ingrediente seco" a "base de salsa". La técnica importa: mal rehidratado = amargo; bien rehidratado = dulce y complejo.',
    bloques: [
      {
        titulo: 'Por qué rehidratar',
        texto:
          'Los chiles secos tienen sabor concentrado pero textura dura. Rehidratar los vuelve flexibles, listos para licuar. Sin rehidratar, se muelen en polvo (que también sirve, pero diferente).',
      },
      {
        titulo: 'El agua vs el caldo',
        texto:
          'Agua caliente: rehidratación básica. Caldo de pollo o verduras: añade sabor. Vino o cerveza: añade carácter. Cada líquido cambia el resultado final. Elige según el platillo.',
      },
      {
        titulo: 'Tostar primero',
        texto:
          'El chile seco se puede tostar 30 segundos por lado en comal caliente antes de rehidratar. Esto desarrolla sabor (Maillard) y lo hace más aromático. Cuidado: se quema rápido y el amargor es irreversible.',
      },
      {
        titulo: 'Cuánto tiempo',
        texto:
          '15-20 minutos en agua caliente. Si dejas más, se ablandan demasiado y pierden sabor. Si menos, quedan duros. La textura correcta: flexibles pero firmes. Como cuero suave.',
      },
      {
        titulo: 'El agua de remojo',
        texto:
          'El agua donde se remojaron los chiles guarda sabor. Se puede usar en la salsa (1 taza aproximadamente). Cuidado: amarga si los chiles son viejos. Prueba primero antes de agregarla.',
      },
    ],
    cierre:
      'El chile seco no es especia: es ingrediente. Rehidratado bien, es base de la salsa mexicana.',
    datoCurioso:
      'México tiene más de 64 variedades de chiles. Los secos (ancho, guajillo, pasilla, chipotle) son variedades frescas deshidratadas, no son especies diferentes.',
  },

  // ======================================================
  // 🇲🇽 MÉXICO
  // ======================================================

  'guiso-tradicional': {
    introduccion:
      'El guiso es el plato más mexicano. Es una técnica de cocción lenta, con salsa, con ingredientes que se integran. No es una receta: es una categoría.',
    bloques: [
      {
        titulo: 'La secuencia',
        texto:
          'Sofrito → proteína → salsa → cocción lenta. Cada paso desarrolla sabor. Un guiso hecho con prisa no es guiso: es proteína con salsa. La secuencia no es opcional.',
      },
      {
        titulo: 'Cocción lenta',
        texto:
          'El guiso se hace a fuego bajo durante 30-60 minutos. El colágeno de la carne se rompe, la salsa se integra. Si el guiso se hace en 10 minutos, queda "separado": carne por un lado, salsa por otro.',
      },
      {
        titulo: 'El punto de sazón',
        texto:
          'El guiso está listo cuando la carne se deshace con el tenedor, la salsa es espesa (no aguada) y el sabor es "uno" (no "carne" y "salsa" por separado). El punto de sazón es cuando todo se integra.',
      },
      {
        titulo: 'Los guisos de olla',
        texto:
          'Olla de barro = sabor tradicional. Olla de presión = tiempo corto, sabor "cocido" (diferente). Olla de hierro = sabor más intenso, color más oscuro. Cada olla cambia el resultado. Elige según el platillo.',
      },
    ],
    cierre:
      'Un guiso bien hecho se huele desde la puerta. Es la prueba de que la paciencia es ingrediente.',
    datoCurioso:
      'La palabra "guisar" viene del germánico "wisan", que significa "preparar". Los mexicanos guisamos desde antes de la conquista; los españoles solo le dieron nombre.',
  },

  'bano-salsa': {
    introduccion:
      'Bañar en salsa es una técnica mexicana única. No es solo "cubrir con salsa": es una técnica que transforma textura y sabor de la proteína o vegetal.',
    bloques: [
      {
        titulo: 'Qué es',
        texto:
          'Cocinar un alimento (generalmente proteína o verdura) y luego cubrirlo con salsa caliente, sin terminar de cocinarlo en ella. La salsa se sirve por encima, no se integra.',
      },
      {
        titulo: 'Cuándo usarlo',
        texto:
          'Enchiladas (tortillas bañadas en salsa). Huevos rancheros (huevos bañados en salsa roja). Chiles rellenos (bañados en salsa). La técnica protege la textura original del alimento.',
      },
      {
        titulo: 'El baño no es hervir',
        texto:
          'Bañar significa cubrir con salsa caliente, no sumergir en salsa hirviendo. Si la salsa hierve sobre el alimento, lo cuece en exceso. La salsa debe estar caliente pero no hirviendo.',
      },
      {
        titulo: 'El queso fresco',
        texto:
          'En México se agrega queso fresco rallado por encima de los platillos bañados en salsa. Esto añade textura y sabor. Es parte del baño, no un extra. Sin el queso, el platillo está incompleto.',
      },
    ],
    cierre:
      'El baño en salsa es el gesto final que convierte un plato en platillo mexicano.',
    datoCurioso:
      'Las enchiladas son literalmente "bañadas en chile". La palabra viene del náhuatl "chilli". Las enchiladas suizas son una variante con crema y queso, inventada en México a mediados del siglo XX.',
  },

  'masa-maiz': {
    introduccion:
      'La masa de maíz es la base de la cocina mexicana. Tortillas, tamales, tlacoyos, gorditas, sopes. Todo empieza con la masa y todo depende de su punto.',
    bloques: [
      {
        titulo: 'La masa nixtamalizada',
        texto:
          'Maíz nixtamalizado (cocido con cal) molido en metate o molino. La masa correcta tiene la textura de plastilina suave: ni seca ni pegajosa. Se amasa con agua y sal.',
      },
      {
        titulo: 'El punto de masa',
        texto:
          'Pellizca un trozo. Si se pega a los dedos, falta harina (o masa seca). Si se agrieta, falta agua. Si se forma una bolita lisa sin pegarse, es el punto perfecto. Es una prueba de tacto, no de receta.',
      },
      {
        titulo: 'Tortillas vs gorditas',
        texto:
          'Tortillas: masa más suave, se prensa. Gorditas: masa más firme, se moldea con la mano. La diferencia está en la hidratación: más agua = tortillas; menos agua = gorditas.',
      },
      {
        titulo: 'El comal',
        texto:
          'Comal de barro o hierro, a fuego medio-alto. La tortilla se cocina 30 segundos por lado, luego 15 más. La tortilla se "infla" cuando está lista. Si no se infla, el comal está frío o la masa muy húmeda.',
      },
      {
        titulo: 'Cuidado con la humedad',
        texto:
          'La masa se seca rápido. Cubrir con trapo húmedo mientras se trabaja. Si se seca, se agrieta y no se puede usar. La masa no espera: se trabaja y se cocina.',
      },
    ],
    cierre:
      'La masa de maíz no se compra: se hace. Y hacerla bien es un arte mexicano que se hereda.',
    datoCurioso:
      'El nixtamal (del náhuatl nextli, cal, y tamalli, masa) es la base de la cocina mexicana. Sin nixtamalización, no hay tortillas, no hay tamales, no hay cocina mexicana.',
  },

  tamales: {
    introduccion:
      'El tamal es el platillo mexicano más antiguo y más versátil. Masa, relleno, envuelto, cocido al vapor. La técnica importa tanto como los ingredientes.',
    bloques: [
      {
        titulo: 'La masa',
        texto:
          'Masa de maíz (nixtamalizado) batida con manteca o aceite hasta que flote en agua. Esta es la prueba: si la masa flota, tiene suficiente aire. Si se hunde, falta batido. No es opcional.',
      },
      {
        titulo: 'El relleno',
        texto:
          'Pollo con salsa verde, cerdo con mole, rajas con queso, frijol. El relleno debe ser sabroso pero no aguado (si es aguado, la masa se humedece). La grasa del relleno es la que da sabor.',
      },
      {
        titulo: 'El envuelto',
        texto:
          'Hoja de maíz (para tamales clásicos) o hoja de plátano (para Oaxaca y sur). Las hojas se remojan antes de usar. Se envuelve la masa con el relleno, se cierra. El envuelto es parte de la técnica.',
      },
      {
        titulo: 'La cocción',
        texto:
          'Al vapor, 1-1.5 horas. La olla debe tener agua suficiente pero sin tocar el vapor. La prueba: si la hoja se separa fácil de la masa, está listo. Si se pega, falta cocción.',
      },
      {
        titulo: 'Los errores comunes',
        texto:
          'Masa poco batida = tamales duros. Masa muy húmeda = tamales aguados. Relleno muy líquido = tamales deshechos. Cocción corta = masa cruda. Cocción larga = masa seca.',
      },
    ],
    cierre:
      'El tamal es el platillo mexicano más perfecto: masa, relleno y envuelto en una sola pieza. Un tamal bien hecho es una obra de arte.',
    datoCurioso:
      'Los tamales existen en México desde al menos 5,000 años antes de la conquista. Los aztecas los comían en ceremonias religiosas y fiestas. Hoy siguen siendo el platillo de las fiestas.',
  },

  mole: {
    introduccion:
      'El mole es el plato más complejo de la cocina mexicana. Decenas de ingredientes, horas de cocción, sabor profundo. Un buen mole es un proyecto, no una receta.',
    bloques: [
      {
        titulo: 'Los componentes',
        texto:
          'Chiles secos (ancho, guajillo, pasilla), especias (canela, clavo, pimienta, comino), semillas (ajonjolí, almendra, cacahuate), chocolate, jitomate, tomate verde. Cada uno se tuesta o se fríe por separado.',
      },
      {
        titulo: 'Tostar los chiles',
        texto:
          'Los chiles se tuestan 30 segundos por lado en comal caliente. Se queman si te descuidas. Se rehidratan en agua caliente. Se licuan con especias. El tueste es donde nace el sabor.',
      },
      {
        titulo: 'La licuada',
        texto:
          'Todos los ingredientes se licuan con caldo de pollo hasta obtener una pasta espesa. Se cuela (si quieres textura fina) o se deja rústica (si quieres autenticidad). Cuela o no cuela: decisión personal.',
      },
      {
        titulo: 'El secreto: el tiempo',
        texto:
          'El mole se fríe en manteca o aceite durante 30-45 minutos, revolviendo constantemente. La pasta se vuelve oscura, espesa, aromática. Este paso es el que "hace" el mole. No se puede acelerar.',
      },
      {
        titulo: 'El chocolate',
        texto:
          'Se agrega al final, fuera del fuego. Si se agrega antes, se quema. Si se agrega al final, da dulzor y profundidad. El chocolate es el "secreto" de muchos moles, pero no el único.',
      },
    ],
    cierre:
      'El mole no se hace en una hora: se hace en un día. Y por eso sabe como sabe.',
    datoCurioso:
      'Existen más de 300 variedades de mole en México. El más famoso es el mole poblano, pero hay moles de Oaxaca (negro, coloradito, manchamanteles), Veracruz, Tlaxcala. Cada región tiene su versión.',
  },

  'coccion-larga': {
    introduccion:
      'La cocción larga es la técnica de transformar cortes duros en manjares. Carne que no se puede asar, se cocina a fuego lento durante horas hasta que se deshace.',
    bloques: [
      {
        titulo: 'Cortes adecuados',
        texto:
          'Cortes con mucho colágeno (falda, diezmillo, chamorro, espinazo, rabo). No es carne de asar: es carne de cocer. El colágeno se rompe con calor lento y tiempo. Sin ambas cosas, la carne sigue dura.',
      },
      {
        titulo: 'Temperaturas',
        texto:
          'Fuego bajo (90-100°C) durante 3-6 horas. Si el guiso hierve fuerte, la carne se endurece. Si está a fuego muy bajo, la cocción es más lenta. El punto es "apenas hierve". No es hervor.',
      },
      {
        titulo: 'El tiempo',
        texto:
          'El tiempo no tiene atajo. 3 horas para cortes pequeños, 6 para cortes grandes. La cocción lenta no se puede acelerar sin perder calidad. La prisa arruina el platillo.',
      },
      {
        titulo: 'Cuándo parar',
        texto:
          'La carne se deshebra con el tenedor sin esfuerzo. Esto es la señal. Si hay resistencia, sigue cocinando. Si se deshace demasiado, se sobrecoció. El punto exacto es cuando cede, no cuando se deshace.',
      },
    ],
    cierre:
      'La cocción larga es la técnica más antigua de la humanidad. No es rápida, no es moderna, pero transforma.',
    datoCurioso:
      'La barbacoa mexicana es un ejemplo perfecto de cocción larga: carne de borrego envuelta en hojas de maguey, enterrada con carbón caliente, durante horas. Técnica prehispánica.',
  },

  // ======================================================
  // 👨‍🍳 AVANZADO
  // ======================================================

  capear: {
    introduccion:
      'Capear es la técnica de envolver un ingrediente en huevo batido y freírlo. Los chiles rellenos capeados son el ejemplo más famoso. La técnica importa: mal capeado = empanizado grasoso.',
    bloques: [
      {
        titulo: 'El huevo batido',
        texto:
          'El huevo se separa: claras a punto de nieve, yemas integradas al final. Esto da volumen y textura aireada. Si bates todo junto, el capeado queda denso. La separación no es opcional.',
      },
      {
        titulo: 'Los chiles capeados',
        texto:
          'El chile relleno (poblano o jalapeño) se rellena con queso, se envuelve en harina (para que el huevo se adhiera), se baña en huevo batido y se fríe en aceite caliente.',
      },
      {
        titulo: 'El aceite caliente',
        texto:
          'Aceite a 180°C. Si está frío, el huevo se humedece y queda grasoso. Si está muy caliente, el huevo se quema y el chile queda crudo. Temperatura controlada es todo.',
      },
      {
        titulo: 'No sobrecapear',
        texto:
          'El huevo debe ser una capa fina, no una masa gruesa. Si el huevo es demasiado, el platillo se siente pesado. La técnica perfecta se siente en cada bocado.',
      },
      {
        titulo: 'Los chiles más comunes',
        texto:
          'Chile poblano (más grande, más suave), chile jalapeño (más pequeño, más picoso), chile serrano (muy picoso, no suele capearse). El chile poblano es el rey del capeado.',
      },
    ],
    cierre:
      'Capear bien es arte: el huevo debe proteger el relleno sin ahogarlo. La técnica perfecta se siente en cada bocado.',
    datoCurioso:
      'Los chiles rellenos capeados son un platillo mexicano clásico. Los chiles poblanos se cultivan en Puebla desde antes de la conquista. Los españoles trajeron el queso y el huevo: nació el chile relleno.',
  },
};

/**
 * Contenido extra para las lecciones del track "mundo" que quizás no
 * tengan contenido todavía (risotto, paella, quiche). Si ya los tienes
 * en LECCIONES_NUEVAS, este mapa no se usa (pero no estorba).
 */
export const CONTENIDO_MUNDO_EXTRA: Record<string, ContenidoLeccion> = {
  'risotto-base': {
    introduccion:
      'El risotto no es "arroz con caldo". Es una técnica de liberación de almidón que crea cremosidad sin crema. La paciencia y el caldo caliente son los secretos.',
    bloques: [
      {
        titulo: 'El sofrito',
        texto:
          'Cebolla o chalota en mantequilla hasta transparentar. No dorar: el risotto italiano busca dulzor, no Maillard.',
      },
      {
        titulo: 'El tostado del arroz',
        texto:
          'El arroz se tuesta 2 minutos en la grasa antes de agregar líquido. Esto sella los granos y evita que se rompan.',
      },
      {
        titulo: 'El vino blanco',
        texto:
          'Un chorro de vino blanco seco se evapora parcialmente. Da acidez y profundidad antes del caldo.',
      },
      {
        titulo: 'El caldo, poco a poco',
        texto:
          'El caldo se agrega un cucharón a la vez, revolviendo. Se espera a que se absorba antes de agregar más. Esto libera el almidón y crea la cremosidad.',
      },
      {
        titulo: 'El mantecado final',
        texto:
          'Fuera del fuego: mantequilla fría + parmesano + un poco de caldo. Se llama "mantecatura". Es lo que da la textura cremosa.',
      },
    ],
    cierre:
      "El risotto se sirve \"all'onda\": ondulado, fluido. Si se sostiene en el plato como un pastel, está seco.",
    datoCurioso:
      "En Italia, el risotto se come con tenedor, no cuchara. La cuchara se usa solo para el 'risotto alla milanese' tradicional, y solo en algunas regiones.",
  },

  'paella-valenciana': {
    introduccion:
      'La paella valenciana es al arroz lo que la pizza napolitana a la masa: un plato con reglas estrictas y tradición defendida. No es "arroz con cosas".',
    bloques: [
      {
        titulo: 'La paella original',
        texto:
          'Valencia: pollo, conejo, judía verde, garrofó y azafrán. Nada de mariscos. La paella de mariscos es una variación posterior.',
      },
      {
        titulo: 'El socarrat',
        texto:
          'La capa dorada del fondo. Se logra subiendo el fuego los últimos 2 minutos. Debe oírse un leve chisporroteo. Es el orgullo del paellero.',
      },
      {
        titulo: 'No se revuelve',
        texto:
          'Una vez que el caldo se agrega, el arroz se queda quieto. Revolver activa el almidón y hace el arroz pegajoso. La paella busca granos separados.',
      },
      {
        titulo: 'El azafrán',
        texto:
          'El azafrán es lo que da color y aroma. Se tuesta ligeramente en una sartén seca, se muele, se disuelve en caldo caliente. El azafrán no se agrega en hebras: se disuelve.',
      },
      {
        titulo: 'El caldo',
        texto:
          'El caldo debe ser caliente y sabroso. Se agrega todo de una vez (no poco a poco como el risotto). La proporción: 2-3 tazas de caldo por taza de arroz, según el grano.',
      },
    ],
    cierre:
      'La paella no es un "arroz con cosas". Es una técnica de fuego y paciencia.',
    datoCurioso:
      "Los valencianos usan 'socarrat' para medir a un buen cocinero: si no lo logra, no es paella. Es una técnica, no un platillo.",
  },

  'quiche-lorraine': {
    introduccion:
      'La quiche Lorraine es la prueba definitiva de que sabes manejar masa y horno. Falla en cualquiera de los dos y se nota. Pero cuando sale bien, es un platillo francés perfecto.',
    bloques: [
      {
        titulo: 'La masa quebrada',
        texto:
          'Harina + mantequilla fría + agua helada + sal. La mantequilla no debe derretirse antes de hornear. Masa fría = masa hojaldrada. Masa caliente = masa dura.',
      },
      {
        titulo: 'El prehorneado',
        texto:
          'La masa se hornea sola 15 minutos con peso (frijoles secos encima). Esto evita que se humedezca por el relleno. El prehorneado no es opcional.',
      },
      {
        titulo: 'El relleno',
        texto:
          'Huevos + crema + tocino + queso. La proporción: 2 huevos por cada 200 ml de crema. Demasiada crema = quiche aguado. Demasiados huevos = quiche pesado.',
      },
      {
        titulo: 'El punto de horneado',
        texto:
          'Horno a 180°C durante 30-40 minutos. La quiche está lista cuando el centro está firme pero ligeramente tembloroso (como flan). Si el centro está duro, se sobrecoció.',
      },
      {
        titulo: 'El reposo',
        texto:
          'La quiche se sirve tibia, no caliente. Si está muy caliente, el relleno se deshace. Si está fría, el sabor es más intenso. El punto medio es perfecto.',
      },
    ],
    cierre:
      'Una quiche perfecta se corta en triángulos limpios y se sirve tibia. Falla en algo, se nota.',
    datoCurioso:
      "La quiche Lorraine original no tenía queso. El queso se agregó después, en la versión 'quiche au fromage'. La versión clásica es solo huevo, crema y tocino.",
  },
};