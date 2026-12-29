import {
  CATALOGO_INGREDIENTES,
} from './catalogo-ingredientes';

import type {
  Receta,
} from '@/types/receta';


// ======================================================
// 🇲🇽 NACIONAL
// ======================================================

import {
  HUEVOS_RANCHEROS,
} from './recetas/desayunos_mexicanos/nacional/huevos-rancheros';

import {
  ENFRIJOLADAS_MEXICANAS,
} from './recetas/desayunos_mexicanos/nacional/enfrijoladas-mexicanas';

import {
  MOLLETES_MEXICANOS,
} from './recetas/desayunos_mexicanos/nacional/molletes-mexicanos';

import {
  HUEVOS_MEXICANA,
} from './recetas/desayunos_mexicanos/nacional/huevos-mexicana';


// ======================================================
// 🏙 CIUDAD DE MÉXICO
// ======================================================

import {
  CHILAQUILES_VERDES_POLLO,
} from './recetas/desayunos_mexicanos/ciudad_de_mexico/chilaquiles-verdes-pollo';

import {
  CHILAQUILES_ROJOS_POLLO,
} from './recetas/desayunos_mexicanos/ciudad_de_mexico/chilaquiles-rojos-pollo';

import {
  GUAJOLOTA,
} from './recetas/desayunos_mexicanos/ciudad_de_mexico/guajolota';

import {
  TLACOYOS,
} from './recetas/desayunos_mexicanos/ciudad_de_mexico/tlacoyos';

import {
  TACOS_CANASTA_CHICHARRON,
} from './recetas/desayunos_mexicanos/ciudad_de_mexico/tacos-canasta-chicharron';


// ======================================================
// 🌿 CHIAPAS
// ======================================================

import {
  MACHACA_HUEVO_CHIAPACORCENA,
} from './recetas/desayunos_mexicanos/chiapas/machaca-huevo-chiapacorcena';

import {
  PAN_COMPUESTO_COMITECO,
} from './recetas/desayunos_mexicanos/chiapas/pan-compuesto-comiteco';

import {
  PICTE_ELOTE_CHIAPANECO,
} from './recetas/desayunos_mexicanos/chiapas/picte-elote-chiapaneco';

import {
  TAMAL_BOLA_CHIAPANECO,
} from './recetas/desayunos_mexicanos/chiapas/tamal-bola-chiapaneco';

import {
  TAMAL_CAMBRAY_CHIAPANECO,
} from './recetas/desayunos_mexicanos/chiapas/tamal-cambray-chiapaneco';

import {
  TAMAL_CHIPILIN_QUESO,
} from './recetas/desayunos_mexicanos/chiapas/tamal-chipilin-queso';

import {
  TAMAL_JUACANE_CHIAPANECO,
} from './recetas/desayunos_mexicanos/chiapas/tamal-juacane-chiapaneco';


// ======================================================
// 🌋 PUEBLA
// ======================================================

import {
  CHALUPAS_POBLANAS,
} from './recetas/desayunos_mexicanos/puebla/chalupas-poblanas';

import {
  MOLOTES_POBLANOS,
} from './recetas/desayunos_mexicanos/puebla/molotes-poblanos';

import {
  MEMELAS_POBLANAS,
} from './recetas/desayunos_mexicanos/puebla/memelas-poblanas';

import {
  TLAYOYOS_POBLANOS,
} from './recetas/desayunos_mexicanos/puebla/tlayoyos-poblanos';

import {
  TAMALES_FRIJOL_POBLANOS,
} from './recetas/desayunos_mexicanos/puebla/tamales-frijol-poblanos';

import {
  CEMITA_POBLANA,
} from './recetas/desayunos_mexicanos/puebla/cemita_poblana';


// ======================================================
// 🫔 OAXACA
// ======================================================

import {
  MEMELAS_OAXAQUENAS,
} from './recetas/desayunos_mexicanos/oaxaca/memelas-oaxaquenas';

import {
  TAMAL_CHEPIL_OAXAQUENO,
} from './recetas/desayunos_mexicanos/oaxaca/tamal-chepil-oaxaqueno';

import {
  TAMAL_OAXAQUENO_MOLE_NEGRO,
} from './recetas/desayunos_mexicanos/oaxaca/tamal-oaxaqueno-mole-negro';

import {
  EMPANADA_OAXAQUENA_MOLE_AMARILLO,
} from './recetas/desayunos_mexicanos/oaxaca/empanada-oaxaquena-mole-amarillo';

import {
  ENMOLADAS_OAXAQUENAS_MOLE_NEGRO_HUEVO,
} from './recetas/desayunos_mexicanos/oaxaca/enmoladas-oaxaquenas-mole-negro-huevo';

import {
  ENFRIJOLADAS_OAXAQUENAS_TASAJO,
} from './recetas/desayunos_mexicanos/oaxaca/enfrijoladas-oaxaquenas-tasajo';


// ======================================================
// ☕ VERACRUZ
// ======================================================

import {
  PICADAS_VERACRUZANAS,
} from './recetas/desayunos_mexicanos/veracruz/picadas-veracruzanas';

import {
  CAFE_LECHERO_VERACRUZANO,
} from './recetas/desayunos_mexicanos/veracruz/cafe-lechero-veracruzano';

import {
  HUEVOS_TIRADOS,
} from './recetas/desayunos_mexicanos/veracruz/huevos-tirados';

import {
  BOCOLES_VERACRUZANOS,
} from './recetas/desayunos_mexicanos/veracruz/bocoles-veracruzanos';

import {
  GORDITAS_VERACRUZANAS,
} from './recetas/desayunos_mexicanos/veracruz/gorditas-veracruzanas';

import {
  TAMALES_VERACRUZANOS_FRIJOL,
} from './recetas/desayunos_mexicanos/veracruz/tamales-veracruzanos-frijol';


// ======================================================
// 🌴 YUCATÁN
// ======================================================

import {
  HUEVOS_MOTULENOS,
} from './recetas/desayunos_mexicanos/yucatan/huevos-motulenos';


// ======================================================
// 🇲🇽 COCINA MEXICANA
// ======================================================

import {
  TINGA_POLLO,
} from './recetas/mexicana/tinga-pollo';

import {
  CHILE_EN_NOGADA,
} from './recetas/mexicana/chile-en-nogada';

import {
  BIRRIA_JALISCO,
} from './recetas/mexicana/birria-jalisco';

import {
  AGUACHILE_SINALOA,
} from './recetas/mexicana/aguachile-sinaloa';

import {
  TACOS_AL_PASTOR,
} from './recetas/mexicana/tacos-al-pastor';

import {
  CALDO_POLLO,
} from './recetas/mexicana/caldo-pollo';

import {
  SOPA_TORTILLA,
} from './recetas/mexicana/sopa-tortilla';

import {
  TAMALES_MOLE,
} from './recetas/mexicana/tamales-mole';

import {
  QUESADILLAS_HUITLACOCHE,
} from './recetas/mexicana/quesadillas-huitlacoche';

import {
  POZOLE_ROJO,
} from './recetas/mexicana/pozole-rojo';

import {
  COCHINITA_PIBIL,
} from './recetas/mexicana/cochinita-pibil';

import {
  MOLE_POBLANO,
} from './recetas/mexicana/mole-poblano';

import {
  BARBACOA_MEXICANA,
} from './recetas/mexicana/barbacoa-mexicana';

import {
  CARNITAS_TRADICIONALES,
} from './recetas/mexicana/carnitas-tradicionales';
import {
  PAMBAZO_TINGA,
} from './recetas/mexicana/pambazo-tinga';

import {
  PAMBAZO_PICADILLO,
} from './recetas/mexicana/pambazo-picadillo';
import { BISTEC_MEXICANA } from './recetas/mexicana/bistec-mexicana';
import { ARROZ_ROJO } from './recetas/mexicana/arroz-rojo';
import { ALBONDIGAS_CHIPOTLE } from './recetas/mexicana/albondigas-chipotle';
import { POZOLE_VERDE } from './recetas/mexicana/pozole-verde';
import { SOPA_LIMA } from './recetas/mexicana/sopa-lima';
import { PIPIAN_VERDE } from './recetas/mexicana/pipian-verde';
import { CHILES_RELLENOS_TRADICIONALES } from './recetas/mexicana/chiles-rellenos-tradicionales';
import { PESCADO_VERACRUZANA } from './recetas/mexicana/pescado-veracruzana';
import { TLAYUDA_OAXAQUENA } from './recetas/mexicana/tlayuda-oaxaquena';
import { PESCADO_ZARANDEADO } from './recetas/mexicana/pescado-zarandeado';
import { SOPA_TARASCA } from './recetas/mexicana/sopa-tarasca';
import { QUESO_RELLENO_YUCATECO } from './recetas/mexicana/queso-relleno-yucateco';
import { RELLENO_NEGRO_YUCATECO } from './recetas/mexicana/relleno-negro-yucateco';
import { TIKIN_XIC } from './recetas/mexicana/tikin-xic';
import { POC_CHUC } from './recetas/mexicana/poc-chuc';
import { MUCBIL_POLLO_YUCATECO } from './recetas/mexicana/mucbil-pollo-yucateco';
import { POLLO_PIBIL } from './recetas/mexicana/pollo-pibil';
import { FRIJOL_CON_PUERCO_YUCATECO } from './recetas/mexicana/frijol-con-puerco-yucateco';
import { PANUCHOS } from './recetas/mexicana/panuchos';
import { CHAMORRO_PIBIL_YUCATECO } from './recetas/mexicana/chamorro-pibil-yucateco';
import { POLLO_TICULENO } from './recetas/mexicana/pollo-ticuleno';
import { CARNITAS_MICHOACANAS } from './recetas/mexicana/carnitas-michoacanas';
import { TINGA_POLLO_VERDE } from './recetas/mexicana/tinga-pollo-verde';
import { MENUDO_ROJO } from './recetas/mexicana/menudo-rojo';
import { BIRRIA_TIJUANA } from './recetas/mexicana/birria-tijuana';
import { TAMAL_RAJAS_QUESO } from './recetas/mexicana/tamal-rajas-queso';import { ENCHILADAS_MINERAS } from './recetas/mexicana/enchiladas-mineras';

import { SOPA_DE_MARISCOS } from './recetas/mexicana/sopa-de-mariscos';
import { TAMAL_DE_DULCE } from './recetas/mexicana/tamal-de-dulce';
// ======================================================
// 🌶 DESAYUNOS MEXICANOS GENERALES
// ======================================================

import {
  ENCHILADAS_VERDES_POLLO,
} from './recetas/desayunos_mexicanos/enchiladas-verdes-pollo';

import {
  ENCHILADAS_ROJAS_POLLO,
} from './recetas/desayunos_mexicanos/enchiladas-rojas-pollo';


// ======================================================
// 🍳 RECETAS GENERALES
// ======================================================

import {
  ARROZ_HUEVO,
} from './recetas/arroz-huevo';

import {
  BURRITO_FRIJOL,
} from './recetas/burrito-frijol';



import {
  PAPAS_HUEVO,
} from './recetas/papas-huevo';

import {
  QUESADILLAS_OAXACA,
} from './recetas/quesadillas-oaxaca';

import {
  SINCRONIZADAS,
} from './recetas/sincronizadas';

import {
  SOPA_PASTA_JITOMATE,
} from './recetas/sopa-pasta-jitomate';

import {
  TACOS_DORADOS_PAPA,
} from './recetas/tacos-dorados-papa';

import {
  TOSTADAS_ATUN,
} from './recetas/tostadas-atun';

import {
  LASAGNA_CASERA,
} from './recetas/lasagna-casera';

import {
  CREMA_CHAMPINONES,
} from './recetas/crema-champinones';

import {
  QUICHE_LORRAINE,
} from './recetas/quiche-lorraine';
import {
  PASTEL_CARNE_MOLIDA,
} from './recetas/pastel-carne-molida';
// ECONOMICAS//
import { QUESADILLAS_FRIJOL_SALSA_ROJA } from './recetas/economicas/quesadillas-frijol-salsa-roja';
import { TACOS_DORADOS_FRIJOL } from './recetas/economicas/tacos-dorados-frijol';
import { PASTA_ATUN_JITOMATE } from './recetas/economicas/pasta-atun-jitomate';
import { TORTITAS_ATUN_SALSA_ROJA } from './recetas/economicas/tortitas-atun-salsa-roja';
import { TACOS_SALCHICHA_PAPAS } from './recetas/economicas/tacos-salchicha-papas';
import { TOSTADAS_FRIJOL_QUESO } from './recetas/economicas/tostadas-frijol-queso';
import { SANDWICH_ATUN } from './recetas/economicas/sandwich-atun';
import { SOPA_CODITOS_VERDURAS } from './recetas/economicas/sopa-coditos-verduras';

//AGUAS//
import { AGUA_LIMON_CHIA } from './recetas/bebidas/aguas/agua-limon-chia';
import { AGUA_HORCHATA } from './recetas/bebidas/aguas/agua-horchata';
import { AGUA_JAMAICA } from './recetas/bebidas/aguas/agua-jamaica';
import { AGUA_TAMARINDO } from './recetas/bebidas/aguas/agua-tamarindo';
import { AGUA_SANDIA } from './recetas/bebidas/aguas/agua-sandia';
import { AGUA_MELON } from './recetas/bebidas/aguas/agua-melon';
import { AGUA_PEPINO_LIMON } from './recetas/bebidas/aguas/agua-pepino-limon';
import { AGUA_FRESA } from './recetas/bebidas/aguas/agua-fresa';
import { AGUA_PINA } from './recetas/bebidas/aguas/agua-pina';
import { AGUA_GUAYABA_LIMON } from './recetas/bebidas/aguas/agua-guayaba-limon';
import { AGUA_MANGO_CHILE } from './recetas/bebidas/aguas/agua-mango-chile';
import { AGUA_JENGIBRE_MENTA } from './recetas/bebidas/aguas/agua-jengibre-menta';
import { AGUA_COCO_LIMON } from './recetas/bebidas/aguas/agua-coco-limon';
import { AGUA_JAMAICA_JENGIBRE } from './recetas/bebidas/aguas/agua-jamaica-jengibre';
import { AGUA_MARACUYA } from './recetas/bebidas/aguas/agua-maracuya';
import { LIMONADA_COCO } from './recetas/bebidas/aguas/limonada-coco';
import { AGUA_TUNA_ROJA } from './recetas/bebidas/aguas/agua-tuna-roja';
import { LIMONADA_LAVANDA } from './recetas/bebidas/aguas/limonada-lavanda';
import { TE_HELADO_FRUTOS_ROJOS } from './recetas/bebidas/aguas/te-helado-frutos-rojos';
import { AGUA_CHIA_MANGO_COCO } from './recetas/bebidas/aguas/agua-chia-mango-coco';
import { AGUA_TAMARINDO_CHIPOTLE } from './recetas/bebidas/aguas/agua-tamarindo-chipotle';
import { AGUA_CAJETA } from './recetas/bebidas/aguas/agua-cajeta';
import { HORCHATA_FRESA } from './recetas/bebidas/aguas/horchata-fresa';
import { AGUA_FRUTAS } from './recetas/bebidas/aguas/agua-frutas';
import { AGUA_LIMON_PEPINO_CHIA } from './recetas/bebidas/aguas/agua-limon-pepino-chia';
import { AGUA_MANGO_MARACUYA } from './recetas/bebidas/aguas/agua-mango-maracuya';
//LICUADOS//
import {
  LICUADO_PLATANO,
} from './recetas/bebidas/licuados/licuado-platano';
import { LICUADO_AVENA_PLATANO } from './recetas/bebidas/licuados/licuado-avena-platano';
import { LICUADO_MELON } from './recetas/bebidas/licuados/licuado-melon';
import { LICUADO_DURAZNO_YOGUR } from './recetas/bebidas/licuados/licuado-durazno-yogur';
import { LICUADO_FRESA_PLATANO } from './recetas/bebidas/licuados/licuado-fresa-platano';
import { LICUADO_VERDE } from './recetas/bebidas/licuados/licuado-verde';
import { LICUADO_MAMEY } from './recetas/bebidas/licuados/licuado-mamey';
import { LICUADO_GUAYABA } from './recetas/bebidas/licuados/licuado-guayaba';
import { LICUADO_CHOCOLATE_PLATANO } from './recetas/bebidas/licuados/licuado-chocolate-platano';
import { LICUADO_PAPAYA_AVENA } from './recetas/bebidas/licuados/licuado-papaya-avena';
import { LICUADO_FRUTOS_ROJOS } from './recetas/bebidas/licuados/licuado-frutos-rojos';
import { LICUADO_TROPICAL_PINA_COCO } from './recetas/bebidas/licuados/licuado-tropical-pina-coco';
import { LICUADO_MANZANA_CANELA } from './recetas/bebidas/licuados/licuado-manzana-canela';
import { LICUADO_AVENA_CANELA } from './recetas/bebidas/licuados/licuado-avena-canela';
import { LICUADO_PLATANO_NUEZ } from './recetas/bebidas/licuados/licuado-platano-nuez';
import { LICUADO_COCO } from './recetas/bebidas/licuados/licuado-coco';
import { LICUADO_FRESA } from './recetas/bebidas/licuados/licuado-fresa';
import { LICUADO_MANGO } from './recetas/bebidas/licuados/licuado-mango';
import { LICUADO_CAFE } from './recetas/bebidas/licuados/licuado-cafe';
import { LICUADO_CACAHUATE } from './recetas/bebidas/licuados/licuado-cacahuate';
import { LICUADO_OREO } from './recetas/bebidas/licuados/licuado-oreo';

//CAFES//
import { CAFE_DE_OLLA } from './recetas/bebidas/cafes/cafe-de-olla';
import { CAFE_AMERICANO } from './recetas/bebidas/cafes/cafe-americano';
import { CAPUCHINO_CASERO } from './recetas/bebidas/cafes/capuchino-casero';
import { LATTE } from './recetas/bebidas/cafes/latte';
import { CAFE_CON_LECHE } from './recetas/bebidas/cafes/cafe-con-leche';

//BEBIDAS CALIENTES//
import { ATOLE_VAINILLA } from './recetas/bebidas/calientes/atole-vainilla';
import { CHAMPURRADO } from './recetas/bebidas/calientes/champurrado';
import { CHOCOLATE_CALIENTE } from './recetas/bebidas/calientes/chocolate-caliente';
import { TE_MANZANILLA } from './recetas/bebidas/calientes/te-manzanilla';
import { TE_LIMON_MIEL } from './recetas/bebidas/calientes/te-limon-miel';
import { PONCHE_NAVIDENO } from './recetas/bebidas/calientes/ponche-navideno';


//SNACKS//
import { GUACAMOLE_TRADICIONAL } from './recetas/snacks/guacamole-tradicional';
import { ALITAS_BBQ } from './recetas/snacks/alitas-bbq';
import { ALITAS_BUFFALO } from './recetas/snacks/alitas-buffalo';
import { DEDOS_QUESO } from './recetas/snacks/dedos-queso';
import { PAPAS_GAJO } from './recetas/snacks/papas-gajo';
import { NACHOS_QUESO } from './recetas/snacks/nachos-queso';
import { BANDERILLAS_SALCHICHA } from './recetas/snacks/banderillas-salchicha';
import { PAPAS_CARGADAS } from './recetas/snacks/papas-cargadas';
import { AROS_CEBOLLA } from './recetas/snacks/aros-cebolla';
import { BONELESS_POLLO } from './recetas/snacks/boneless-pollo';
import { CHICHARRON_QUESO } from './recetas/snacks/chicharron-queso';

//VEGETARIANOS//
import { TORTITAS_BROCOLI } from './recetas/vegetarianos/tortitas-brocoli';
import { CURRY_GARBANZO } from './recetas/vegetarianos/curry-garbanzo';
import { CHAMPINONES_AJILLO } from './recetas/vegetarianos/champinones-ajillo';
import { TACOS_NOPAL } from './recetas/vegetarianos/tacos-nopal';
import { PASTA_ALFREDO_BROCOLI } from './recetas/vegetarianos/pasta-alfredo-brocoli';
import { HAMBURGUESA_LENTEJAS } from './recetas/vegetarianos/hamburguesa-lentejas';
import { BROCOLI_BECHAMEL } from './recetas/vegetarianos/brocoli-bechamel';
import { TORTITAS_CALABACITA } from './recetas/vegetarianos/tortitas-calabacita';
import { CHILES_RELLENOS_QUESO } from './recetas/vegetarianos/chiles-rellenos-queso';
import { LASANA_CALABACITA } from './recetas/vegetarianos/lasana-calabacita';
import { RISOTTO_CHAMPINONES } from './recetas/vegetarianos/risotto-champinones';
import { BERENJENAS_PARMESANA } from './recetas/vegetarianos/berenjenas-parmesana';
import { CHILES_NOGADA_VEGETARIANOS } from './recetas/vegetarianos/chiles-nogada-vegetarianos';
import { PASTA_BOLONESA_LENTEJAS } from './recetas/vegetarianos/pasta-bolonesa-lentejas';
import { PORTOBELLOS_RELLENOS } from './recetas/vegetarianos/portobellos-rellenos';
import { TACOS_CHAMPINONES_PASTOR } from './recetas/vegetarianos/tacos-champinones-pastor';
import { TARTA_CEBOLLA_QUESO } from './recetas/vegetarianos/tarta-cebolla-queso';
//ENSALADAS//
import { ENSALADA_HUERTA } from './recetas/ensaladas/ensalada-huerta';
import { ENSALADA_CESAR } from './recetas/ensaladas/ensalada-cesar';
import { ENSALADA_ATUN_ELOTE } from './recetas/ensaladas/ensalada-atun-elote';
import { ENSALADA_BETABEL_NUEZ } from './recetas/ensaladas/ensalada-betabel-nuez';
import { ENSALADA_POLLO_AGUACATE } from './recetas/ensaladas/ensalada-pollo-aguacate';
import { ENSALADA_RUSA } from './recetas/ensaladas/ensalada-rusa';
import { ENSALADA_ESPINACA_FRESA } from './recetas/ensaladas/ensalada-espinaca-fresa';
import { ENSALADA_CODITOS } from './recetas/ensaladas/ensalada-coditos';
import { ENSALADA_GARBANZOS } from './recetas/ensaladas/ensalada-garbanzos';
import { ENSALADA_MANZANA } from './recetas/ensaladas/ensalada-manzana';
import { ENSALADA_NOPALES } from './recetas/ensaladas/ensalada-nopales';
import { ENSALADA_ELOTE_CALABACITA } from './recetas/ensaladas/ensalada-elote-calabacita';
import { ENSALADA_LENTEJAS } from './recetas/ensaladas/ensalada-lentejas';
import { ENSALADA_CAMARON } from './recetas/ensaladas/ensalada-camaron';
import { ENSALADA_PERA_NUEZ } from './recetas/ensaladas/ensalada-pera-nuez';
import { ENSALADA_BISTEC } from './recetas/ensaladas/ensalada-bistec';
import { ENSALADA_POLLO_PARRILLA } from './recetas/ensaladas/ensalada-pollo-parrilla';
import { ENSALADA_PAPA_HUEVO } from './recetas/ensaladas/ensalada-papa-huevo';
import { AGUACATE_RELLENO_ATUN } from './recetas/ensaladas/aguacate-relleno-atun';

//VEGANAS//
import { TACOS_LENTEJAS } from './recetas/veganas/tacos-lentejas';
import { BOWL_ARROZ_VERDURAS } from './recetas/veganas/bowl-arroz-verduras';
import { SOPA_LENTEJAS } from './recetas/veganas/sopa-lentejas';
import { ENSALADA_GARBANZOS_AGUACATE } from './recetas/veganas/ensalada-garbanzos-aguacate';
import { NOPALES_ASADOS_SALSA } from './recetas/veganas/nopales-asados-salsa';
import { ARROZ_JARDINERA } from './recetas/veganas/arroz-jardinera';
import { TINGA_SETAS } from './recetas/veganas/tinga-setas';
import { ALBONDIGAS_LENTEJAS_CHIPOTLE } from './recetas/veganas/albondigas-lentejas-chipotle';
import { CHILES_RELLENOS_QUINOA } from './recetas/veganas/chiles-rellenos-quinoa';
import { SOPES_FRIJOL_NOPALES } from './recetas/veganas/sopes-frijol-nopales';
import { PASTA_SALSA_AGUACATE } from './recetas/veganas/pasta-salsa-aguacate';
import { HAMBURGUESA_GARBANZO } from './recetas/veganas/hamburguesa-garbanzo';



import { BIRRIA_JACKFRUIT } from './recetas/veganas/birria-jackfruit';
import { POZOLE_VERDE_VEGANO } from './recetas/veganas/pozole-verde-vegano';
import { COCHINITA_PIBIL_JACKFRUIT } from './recetas/veganas/cochinita-pibil-jackfruit';
import { TAMALES_SETAS_SALSA_VERDE } from './recetas/veganas/tamales-setas-salsa-verde';
import { MOLE_DE_OLLA_VEGANO } from './recetas/veganas/mole-de-olla-vegano';

//POSTRES//
import { PLATANOS_FRITOS_CREMA } from './recetas/postres/platanos-fritos-crema';
import { ARROZ_CON_LECHE } from './recetas/postres/arroz-con-leche';
import { FLAN_NAPOLITANO } from './recetas/postres/flan-napolitano';
import { GELATINA_MOSAICO } from './recetas/postres/gelatina-mosaico';
import { CAPIROTADA } from './recetas/postres/capirotada';
import { JERICALLA } from './recetas/postres/jericalla';
import { BUNUELOS } from './recetas/postres/bunuelos';
import { PAN_DE_ELOTE } from './recetas/postres/pan-de-elote';
import { CALABAZA_EN_TACHA } from './recetas/postres/calabaza-en-tacha';
import { COCADA } from './recetas/postres/cocada';
import { GALLETAS_AVENA } from './recetas/postres/galletas-avena';



// ======================================================
// 🌍 COCINA DEL MUNDO · PREMIUM
// ======================================================

// 🇹🇭 TAILANDIA
import { PAD_THAI } from './recetas/mundial/tailandia/pad-thai';

// 🇯🇵 JAPÓN
import { RAMEN_TONKOTSU } from './recetas/mundial/japon/ramen-tonkotsu';

// 🇮🇹 ITALIA
import { PASTA_FRESCA_TAGLIATELLE } from './recetas/mundial/italia/pasta-fresca-tagliatelle';
import { RISOTTO_AZAFRAN } from './recetas/mundial/italia/risotto-azafran';

// 🇮🇳 INDIA
import { BUTTER_CHICKEN } from './recetas/mundial/india/butter-chicken';

// 🇫🇷 FRANCIA
import { COQ_AU_VIN } from './recetas/mundial/francia/coq-au-vin';
import { BOEUF_BOURGUIGNON } from './recetas/mundial/francia/boeuf-bourguignon';
import { FRENCH_TOAST } from './recetas/mundial/francia/french-toast';
import { CREME_BRULEE } from './recetas/mundial/francia/creme-brulee';
import { RATATOUILLE } from './recetas/mundial/francia/ratatouille';
import { CROISSANTS } from './recetas/mundial/francia/croissants';
import { TARTE_TATIN } from './recetas/mundial/francia/tarte-tatin';
import { BOUILLABAISSE } from './recetas/mundial/francia/bouillabaisse';
import { CONFIT_DE_CANARD } from './recetas/mundial/francia/confit-de-canard';

import { CASSOULET } from './recetas/mundial/francia/cassoulet';
import { SOUFFLE_CHOCOLATE } from './recetas/mundial/francia/souffle-chocolate';
import { MACARONS } from './recetas/mundial/francia/macarons';
import { BOEUF_WELLINGTON } from './recetas/mundial/francia/boeuf-wellington';
import { CANARD_A_L_ORANGE } from './recetas/mundial/francia/canard-a-l-orange';
// ======================================================
// 📚 RECETARIO CENTRAL
// ======================================================

/**
 * Cantidades expresadas usando las unidades
 * soportadas por el catálogo.
 */
export const RECETAS: Receta[] = [

//MUNDIAL///


  // 🇹🇭 TAILANDIA
  PAD_THAI,

  // 🇯🇵 JAPÓN
  RAMEN_TONKOTSU,

    // 🇮🇹 ITALIA
  PASTA_FRESCA_TAGLIATELLE,
    RISOTTO_AZAFRAN,

      // 🇮🇳 INDIA
  BUTTER_CHICKEN,

    // 🇫🇷 FRANCIA
  COQ_AU_VIN,
   BOEUF_BOURGUIGNON,
     FRENCH_TOAST,
      CREME_BRULEE,
      RATATOUILLE,
       CROISSANTS,
  TARTE_TATIN,
   BOUILLABAISSE,
  CONFIT_DE_CANARD,
   CASSOULET,
  SOUFFLE_CHOCOLATE,
   MACARONS,
  BOEUF_WELLINGTON,
    CANARD_A_L_ORANGE,

  // ====================================================
  // 🇲🇽 MEXICANA
  // ====================================================

  TINGA_POLLO,
  CHILE_EN_NOGADA,
  BIRRIA_JALISCO,
  AGUACHILE_SINALOA,
  TACOS_AL_PASTOR,
  CALDO_POLLO,
  POZOLE_ROJO,
  TAMALES_MOLE,
  SOPA_TORTILLA,
  QUESADILLAS_HUITLACOCHE,
  MOLE_POBLANO,
  COCHINITA_PIBIL,
  CARNITAS_TRADICIONALES,
  BARBACOA_MEXICANA,
  PAMBAZO_TINGA,
  PAMBAZO_PICADILLO,
    BISTEC_MEXICANA,
  ARROZ_ROJO,
  ALBONDIGAS_CHIPOTLE,
  POZOLE_VERDE,
  SOPA_LIMA,
    PIPIAN_VERDE,
  CHILES_RELLENOS_TRADICIONALES,
    PESCADO_VERACRUZANA,
  TLAYUDA_OAXAQUENA,
    PESCADO_ZARANDEADO,
  SOPA_TARASCA,
   QUESO_RELLENO_YUCATECO,
   TIKIN_XIC,
    RELLENO_NEGRO_YUCATECO,
      POC_CHUC,
      MUCBIL_POLLO_YUCATECO,
        POLLO_PIBIL,
         FRIJOL_CON_PUERCO_YUCATECO,
           PANUCHOS,
  CHAMORRO_PIBIL_YUCATECO,
 POLLO_TICULENO,

  ENCHILADAS_MINERAS,
 BIRRIA_TIJUANA,
  TAMAL_RAJAS_QUESO,
  TINGA_POLLO_VERDE,
  CARNITAS_MICHOACANAS,
  MENUDO_ROJO,
  SOPA_DE_MARISCOS,
  TAMAL_DE_DULCE,



  // ====================================================
  // 🇲🇽 NACIONAL
  // ====================================================

  HUEVOS_MEXICANA,
  HUEVOS_RANCHEROS,
  MOLLETES_MEXICANOS,
  ENFRIJOLADAS_MEXICANAS,
  ENCHILADAS_VERDES_POLLO,
  ENCHILADAS_ROJAS_POLLO,


  // ====================================================
  // 🏙 CIUDAD DE MÉXICO
  // ====================================================

  CHILAQUILES_VERDES_POLLO,
  CHILAQUILES_ROJOS_POLLO,
  GUAJOLOTA,
  TLACOYOS,
  TACOS_CANASTA_CHICHARRON,


  // ====================================================
  // 🌴 YUCATÁN
  // ====================================================

  HUEVOS_MOTULENOS,


  // ====================================================
  // 🫔 OAXACA
  // ====================================================

  MEMELAS_OAXAQUENAS,
  TAMAL_CHEPIL_OAXAQUENO,
  TAMAL_OAXAQUENO_MOLE_NEGRO,
  EMPANADA_OAXAQUENA_MOLE_AMARILLO,
  ENMOLADAS_OAXAQUENAS_MOLE_NEGRO_HUEVO,
  ENFRIJOLADAS_OAXAQUENAS_TASAJO,


  // ====================================================
  // ☕ VERACRUZ
  // ====================================================

  PICADAS_VERACRUZANAS,
  CAFE_LECHERO_VERACRUZANO,
  HUEVOS_TIRADOS,
  BOCOLES_VERACRUZANOS,
  GORDITAS_VERACRUZANAS,
  TAMALES_VERACRUZANOS_FRIJOL,


  // ====================================================
  // 🌋 PUEBLA
  // ====================================================

  CHALUPAS_POBLANAS,
  MOLOTES_POBLANOS,
  MEMELAS_POBLANAS,
  TLAYOYOS_POBLANOS,
  TAMALES_FRIJOL_POBLANOS,
  CEMITA_POBLANA,


  // ====================================================
  // 🌿 CHIAPAS
  // ====================================================

  MACHACA_HUEVO_CHIAPACORCENA,
  PAN_COMPUESTO_COMITECO,
  PICTE_ELOTE_CHIAPANECO,
  TAMAL_BOLA_CHIAPANECO,
  TAMAL_CAMBRAY_CHIAPANECO,
  TAMAL_CHIPILIN_QUESO,
  TAMAL_JUACANE_CHIAPANECO,


  // ====================================================
  // 🍳 GENERALES
  // ====================================================

  ARROZ_HUEVO,
  QUESADILLAS_OAXACA,
  BURRITO_FRIJOL,
  PAPAS_HUEVO,

  TOSTADAS_ATUN,
  
  SINCRONIZADAS,
  SOPA_PASTA_JITOMATE,
  TACOS_DORADOS_PAPA,

  LASAGNA_CASERA,
  CREMA_CHAMPINONES,
  QUICHE_LORRAINE,
    PASTEL_CARNE_MOLIDA,


    // ====================================================
  // 💰 ECONÓMICAS / RÁPIDAS
  // ====================================================

  QUESADILLAS_FRIJOL_SALSA_ROJA,
  TACOS_DORADOS_FRIJOL,
  PASTA_ATUN_JITOMATE,
  TORTITAS_ATUN_SALSA_ROJA,
  TACOS_SALCHICHA_PAPAS,
  TOSTADAS_FRIJOL_QUESO,
  SANDWICH_ATUN,
  SOPA_CODITOS_VERDURAS,





  
//AGUAS//
AGUA_LIMON_CHIA,
AGUA_HORCHATA,
  AGUA_JAMAICA,
   AGUA_TAMARINDO,
  AGUA_SANDIA,
  AGUA_MELON,
  AGUA_PEPINO_LIMON,
  AGUA_FRESA,
  AGUA_PINA,
 AGUA_GUAYABA_LIMON,
  AGUA_MANGO_CHILE,
  AGUA_JENGIBRE_MENTA,
  AGUA_COCO_LIMON,
  AGUA_JAMAICA_JENGIBRE,
  AGUA_MARACUYA,
   LIMONADA_COCO,
  AGUA_TUNA_ROJA,
  LIMONADA_LAVANDA,
  TE_HELADO_FRUTOS_ROJOS,
  AGUA_CHIA_MANGO_COCO,
  AGUA_TAMARINDO_CHIPOTLE,
    AGUA_CAJETA,
  HORCHATA_FRESA,
  AGUA_FRUTAS,
  AGUA_LIMON_PEPINO_CHIA,
  AGUA_MANGO_MARACUYA,


//LICUADOS//
  LICUADO_AVENA_PLATANO,
LICUADO_PLATANO,


LICUADO_FRESA_PLATANO,

LICUADO_VERDE,
LICUADO_MAMEY,
LICUADO_GUAYABA,
LICUADO_CHOCOLATE_PLATANO,
LICUADO_PAPAYA_AVENA,
LICUADO_FRUTOS_ROJOS,
LICUADO_TROPICAL_PINA_COCO,
LICUADO_MANZANA_CANELA,
LICUADO_MELON,
LICUADO_DURAZNO_YOGUR,
LICUADO_AVENA_CANELA,
LICUADO_PLATANO_NUEZ,
LICUADO_COCO,
LICUADO_FRESA,
LICUADO_MANGO,
LICUADO_CAFE,
LICUADO_CACAHUATE,
LICUADO_OREO,
  //CAFES//
CAFE_DE_OLLA,
CAFE_AMERICANO,
CAPUCHINO_CASERO,
LATTE,
CAFE_CON_LECHE,
//BEBIDAS CALIENTES//
ATOLE_VAINILLA,
CHAMPURRADO,
CHOCOLATE_CALIENTE,
TE_MANZANILLA,
TE_LIMON_MIEL,
PONCHE_NAVIDENO,
  
//snacks//
GUACAMOLE_TRADICIONAL,
ALITAS_BBQ,
ALITAS_BUFFALO,
DEDOS_QUESO,
PAPAS_GAJO,
NACHOS_QUESO,
BANDERILLAS_SALCHICHA,
PAPAS_CARGADAS,
AROS_CEBOLLA,
BONELESS_POLLO,
CHICHARRON_QUESO,
//VEGETARIANO//
TORTITAS_BROCOLI,
 CURRY_GARBANZO,
  CHAMPINONES_AJILLO,
  TACOS_NOPAL,
  PASTA_ALFREDO_BROCOLI,
  HAMBURGUESA_LENTEJAS,
  BROCOLI_BECHAMEL,
  TORTITAS_CALABACITA,
  CHILES_RELLENOS_QUESO,
  LASANA_CALABACITA,
  RISOTTO_CHAMPINONES,
  BERENJENAS_PARMESANA,
  CHILES_NOGADA_VEGETARIANOS,
  PASTA_BOLONESA_LENTEJAS,
  PORTOBELLOS_RELLENOS,
  TACOS_CHAMPINONES_PASTOR,
  TARTA_CEBOLLA_QUESO,

//VEGANAS//
  TACOS_LENTEJAS,
  BOWL_ARROZ_VERDURAS,
  SOPA_LENTEJAS,
  ENSALADA_GARBANZOS_AGUACATE,
  NOPALES_ASADOS_SALSA,
  ARROZ_JARDINERA,
TINGA_SETAS,
ALBONDIGAS_LENTEJAS_CHIPOTLE,
CHILES_RELLENOS_QUINOA,
SOPES_FRIJOL_NOPALES,
PASTA_SALSA_AGUACATE,
HAMBURGUESA_GARBANZO,
BIRRIA_JACKFRUIT,
POZOLE_VERDE_VEGANO,
COCHINITA_PIBIL_JACKFRUIT,
TAMALES_SETAS_SALSA_VERDE,
MOLE_DE_OLLA_VEGANO,


//ENSALADAS//
ENSALADA_HUERTA,
ENSALADA_ATUN_ELOTE,
ENSALADA_BETABEL_NUEZ,
ENSALADA_CESAR,
 ENSALADA_POLLO_AGUACATE,
  ENSALADA_RUSA,
  ENSALADA_ESPINACA_FRESA,
 ENSALADA_CODITOS,
  ENSALADA_GARBANZOS,
  ENSALADA_MANZANA,
   ENSALADA_NOPALES,
  ENSALADA_ELOTE_CALABACITA,
  ENSALADA_LENTEJAS,
 ENSALADA_CAMARON,
  ENSALADA_PERA_NUEZ,
  ENSALADA_BISTEC,
  ENSALADA_POLLO_PARRILLA,
  ENSALADA_PAPA_HUEVO,
  AGUACATE_RELLENO_ATUN,

  // ====================================================
  // POSTRES
  // ====================================================
  
  PLATANOS_FRITOS_CREMA,
  ARROZ_CON_LECHE,
  FLAN_NAPOLITANO,
  GELATINA_MOSAICO,
  CAPIROTADA,
  JERICALLA,
  BUNUELOS,
  PAN_DE_ELOTE,
  CALABAZA_EN_TACHA,
  COCADA,
  GALLETAS_AVENA,


];

if (__DEV__) {
  const arr = RECETAS as any[];

  // 1) Recetas undefined o null
  const rotos: { i: number; valor: any }[] = [];
  arr.forEach((r, i) => {
    if (r === undefined || r === null) rotos.push({ i, valor: r });
  });
  if (rotos.length > 0) {
    console.warn('⚠️ Recetas undefined/rotas:', rotos);
  }

  // 2) Recetas con titulo que no es string
  const tituloNoString: { i: number; id: any; titulo: any }[] = [];
  arr.forEach((r, i) => {
    if (r && typeof r.titulo !== 'string') {
      tituloNoString.push({ i, id: r.id, titulo: r.titulo });
    }
  });
  if (tituloNoString.length > 0) {
    console.warn('⚠️ Recetas con titulo NO-string:', tituloNoString);
  }

  // 3) IDs duplicados
  const ids = arr.map((r) => r?.id).filter((x) => x !== undefined);
  const duplicados = Array.from(new Set(ids.filter((id, i) => ids.indexOf(id) !== i)));
  if (duplicados.length > 0) {
    console.warn('⚠️ IDs duplicados en RECETAS:', duplicados);
  }
}

  const tituloNoString = RECETAS
    .map((r: any, i) => (r && typeof r.titulo !== 'string' ? { i, id: r.id, titulo: r.titulo } : null))
    .filter((x): x is { i: number; id: any; titulo: any } => x !== null);
  if (tituloNoString.length > 0) {
    console.warn('⚠️ Recetas con titulo NO-string:', tituloNoString);
  }

  const ids = RECETAS.map((r: any) => r?.id).filter((x) => x !== undefined);
  const duplicados = Array.from(new Set(ids.filter((id, i) => ids.indexOf(id) !== i)));
  if (duplicados.length > 0) {
    console.warn('⚠️ IDs duplicados en RECETAS:', duplicados);
  }
if (__DEV__) {
  const premium = RECETAS.filter((r: any) => r?.esPremium);
  const free = RECETAS.filter((r: any) => !r?.esPremium);
  console.log(
    `📊 Recetas: ${RECETAS.length} total · ${premium.length} premium · ${free.length} gratis`,
  );
  console.log(
    `👑 Premium: ${premium.map((r: any) => r.id).join(', ') || '(ninguna todavía)'}`,
  );
}

// ======================================================
// 🔤 NORMALIZAR INGREDIENTE
// ======================================================

export function normalizarIngrediente(
  texto: string
): string {

  return texto
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(
      /[\u0300-\u036f]/g,
      ''
    )
    .replace(
      /[^a-z0-9_\s]/g,
      ''
    )
    .replace(
      /\s+/g,
      ' '
    );

}


// ======================================================
// 🔎 RESOLVER ID DE INGREDIENTE
// ======================================================

export function resolverIdIngrediente(
  texto: string
): string | null {

  const normalizado =
    normalizarIngrediente(
      texto
    );


  if (!normalizado) {
    return null;
  }


  // ====================================================
  // 1. ID EXACTO
  // ====================================================

  const porId =
    CATALOGO_INGREDIENTES.find(
      item =>
        normalizarIngrediente(
          item.id
        ) === normalizado
    );


  if (porId) {
    return porId.id;
  }


  // ====================================================
  // 2. NOMBRE EXACTO
  // ====================================================

  const porNombre =
    CATALOGO_INGREDIENTES.find(
      item =>
        normalizarIngrediente(
          item.nombre
        ) === normalizado
    );


  if (porNombre) {
    return porNombre.id;
  }


  // ====================================================
  // 3. ALIAS EXACTO
  // ====================================================

  const porAlias =
    CATALOGO_INGREDIENTES.find(
      item =>
        item.aliases.some(
          alias =>
            normalizarIngrediente(
              alias
            ) === normalizado
        )
    );


  if (porAlias) {
    return porAlias.id;
  }


  // ====================================================
  // 4. COINCIDENCIA COMPUESTA
  // ====================================================

  /*
    Casos como:

    "pechuga de pollo fresca"
    "queso oaxaca rallado"

    pueden resolverse usando la coincidencia
    válida más específica.

    Evitamos frases menores a 4 caracteres
    para reducir falsos positivos.
  */

  const candidatos =
    CATALOGO_INGREDIENTES
      .map(
        item => {

          const opciones = [
            item.nombre,
            ...item.aliases,
          ]
            .map(
              opcion =>
                normalizarIngrediente(
                  opcion
                )
            )
            .filter(
              opcion =>
                opcion.length >= 4
            );


          const coincidencia =
            opciones
              .filter(
                opcion =>
                  normalizado.includes(
                    opcion
                  )
              )
              .sort(
                (a, b) =>
                  b.length -
                  a.length
              )[0];


          return {
            item,
            coincidencia,
          };

        }
      )
      .filter(
        candidato =>
          Boolean(
            candidato.coincidencia
          )
      )
      .sort(
        (a, b) =>
          (
            b.coincidencia
              ?.length ??
            0
          ) -
          (
            a.coincidencia
              ?.length ??
            0
          )
      );


  return (
    candidatos[0]
      ?.item
      .id ??
    null
  );

}
// Índice rápido para búsquedas por ID O(1)
export const RECETAS_POR_ID = new Map(RECETAS.map(r => [r.id, r]));

// ======================================================
// 💰 FORMATEAR PRECIO
// ======================================================

export function formatearPrecio(
  monto: number
): string {

  const montoSeguro =
    Number.isFinite(
      monto
    )
      ? Math.max(
          0,
          monto
        )
      : 0;


  return (
    `$${montoSeguro.toFixed(
      montoSeguro % 1 === 0
        ? 0
        : 2
    )} MXN`
  );
  } 
// ======================================================
// ⏱ FORMATEAR TIEMPO
// ======================================================

export function formatearTiempo(
  minutos?: number
): string {

  if (
    !minutos ||
    !Number.isFinite(minutos) ||
    minutos <= 0
  ) {
    return '—';
  }

  const total = Math.round(minutos);
  const horas = Math.floor(total / 60);
  const mins = total % 60;

  if (horas === 0) {
    return `${mins} min`;
  }

  if (mins === 0) {
    return `${horas} h`;
  }

  return `${horas} h ${mins} min`;
}
