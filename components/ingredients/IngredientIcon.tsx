import type { ComponentProps } from 'react';
import { View, StyleSheet } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

import { obtenerIngrediente } from '@/data/catalogo-ingredientes';

type IconName = ComponentProps<typeof MaterialCommunityIcons>['name'];

type IngredienteIconoInput = {
  id?: string;
  nombre?: string;
  categoria?: string;
  subcategoria?: string;
  familias?: string[];
  tags?: string[];
};

type IngredientIconProps = {
  id?: string;
  ingrediente?: IngredienteIconoInput | string;
  size?: number;
  color?: string;
};

export const INGREDIENTE_ICON_COLORS = {
  principal: '#E77924',
  secundario: '#F2B35B',
  oscuro: '#1D1410',
  claro: '#FFF3DD',
} as const;

// ======================================================
// 🧠 BASE DE DATOS DE ICONOS (BRUTAL V5)
// ======================================================
// Aquí mapeamos palabras clave a iconos. Si el ID contiene
// la palabra, se asigna el icono.
const DICCIONARIO_ICONOS: { claves: string[]; icono: IconName }[] = [
  // --- CARNES Y PROTEÍNAS ---
  { claves: ['bistec', 'arrachera', 'res', 'filete', 'carne_molida'], icono: 'food-steak' },
  { claves: ['cerdo', 'puerco', 'asiento', 'chicharron', 'costilla'], icono: 'pig' },
  { claves: ['pollo', 'pechuga', 'muslo', 'ala'], icono: 'food-drumstick' },
  { claves: ['pavo'], icono: 'bird' },
  { claves: ['huevo'], icono: 'egg' },
  { claves: ['jamon', 'salchicha', 'tocino', 'chorizo'], icono: 'food-hot-dog' },
  
  // --- PESCADOS Y MARISCOS ---
  { claves: ['pescado', 'atun', 'salmon', 'sardina', 'tilapia', 'bacalao', 'camaron', 'langostino', 'pulpo', 'calamar'], icono: 'fish' },

  // --- LÁCTEOS ---
  { claves: ['leche', 'crema', 'yogurt', 'yoghurt'], icono: 'cup' },
  { claves: ['queso', 'panela', 'oaxaca', 'manchego', 'parmesano'], icono: 'cheese' },
  { claves: ['mantequilla', 'margarina'], icono: 'cube-outline' },

  // --- VERDURAS Y TUBÉRCULOS ---
  { claves: ['jitomate', 'tomate'], icono: 'food-apple' },
  { claves: ['cebolla', 'ajo', 'puerro'], icono: 'leaf' },
  { claves: ['papa', 'camote', 'patata'], icono: 'circle-slice-8' }, // Reemplazo de papa
  { claves: ['zanahoria'], icono: 'carrot' },
  { claves: ['calabaza', 'calabacita', 'chayote'], icono: 'sprout' }, // Reemplazo de squash
  { claves: ['brocoli', 'coliflor', 'espinaca', 'acelga', 'lechuga', 'nopal'], icono: 'sprout' },
  { claves: ['elote', 'maiz'], icono: 'corn' },
  { claves: ['chile', 'jalapeno', 'serrano', 'poblano', 'chipotle', 'habanero'], icono: 'chili-hot' },
  { claves: ['champiñon', 'hongo', 'seta'], icono: 'mushroom' },
  { claves: ['pepino', 'berenjena', 'betabel'], icono: 'food-variant' },

  // --- FRUTAS ---
  { claves: ['limon', 'naranja', 'mandarina', 'toronja'], icono: 'fruit-citrus' },
  { claves: ['manzana'], icono: 'food-apple' },
  { claves: ['platano', 'banana'], icono: 'fruit-pear' },
  { claves: ['fresa', 'frambuesa', 'zarzamora', 'cereza'], icono: 'fruit-cherries' }, // Arreglado
  { claves: ['uva'], icono: 'fruit-grapes' },
  { claves: ['sandia'], icono: 'fruit-watermelon' },
  { claves: ['piña', 'pina'], icono: 'fruit-pineapple' },
  { claves: ['mango', 'durazno', 'pera', 'papaya', 'melocoton', 'aguacate', 'palta'], icono: 'fruit-pear' },
  { claves: ['coco'], icono: 'fruit-watermelon' },

  // --- GRANOS, CEREALES Y PANADERÍA ---
  { claves: ['arroz'], icono: 'rice' },
  { claves: ['pasta', 'fideo', 'lasaña', 'espagueti'], icono: 'pasta' },
  { claves: ['pan', 'bolillo', 'baguette'], icono: 'bread-slice' },
  { claves: ['tortilla', 'tostada', 'totopo'], icono: 'taco' },
  { claves: ['harina', 'avena', 'trigo'], icono: 'barley' },
  { claves: ['galleta'], icono: 'cookie' },

  // --- LEGUMINOSAS Y FRUTOS SECOS ---
  { claves: ['frijol', 'lenteja', 'garbanzo', 'haba'], icono: 'seed' },
  { claves: ['nuez', 'almendra', 'cacahuate', 'pistache', 'semilla'], icono: 'peanut' },

  // --- ESPECIAS Y CONDIMENTOS ---
  { claves: ['sal'], icono: 'shaker' },
  { claves: ['pimienta', 'oregano', 'comino', 'canela', 'paprika', 'curcuma', 'pápalo'], icono: 'shaker-outline' },
  { claves: ['cilantro', 'perejil', 'epazote', 'hierbabuena', 'menta', 'laurel', 'tomillo'], icono: 'leaf' },
  { claves: ['vainilla', 'azucar', 'endulzante'], icono: 'spoon-sugar' },
  { claves: ['miel'], icono: 'bee' },
  { claves: ['chocolate', 'cacao', 'cocoa'], icono: 'candy' },

  // --- ACEITES, SALSAS Y CALDOS ---
  { claves: ['aceite', 'oliva'], icono: 'oil' },
  { claves: ['vinagre'], icono: 'bottle-tonic' },
  { claves: ['salsa', 'ketchup', 'mayonesa', 'mostaza', 'soya'], icono: 'bottle-tonic-outline' },
  { claves: ['caldo', 'consome', 'mole'], icono: 'bowl-mix' },

  // --- BEBIDAS ---
  { claves: ['agua'], icono: 'water' },
  { claves: ['cafe'], icono: 'coffee' },
  { claves: ['te', 'infusion'], icono: 'tea' },
  { claves: ['jugo', 'refresco', 'bebida'], icono: 'cup-water' },
  { claves: ['cerveza', 'vino'], icono: 'glass-mug-variant' },
];

// ======================================================
// 🛡️ FALLBACK POR CATEGORÍA (Si no está en el diccionario)
// ======================================================
const getIconoPorCategoria = (catLower: string): IconName => {
  if (catLower.includes('proteina') || catLower.includes('carne')) return 'food-steak';
  if (catLower.includes('lacteo')) return 'cup';
  if (catLower.includes('verdura') || catLower.includes('vegetal')) return 'carrot';
  if (catLower.includes('fruta')) return 'food-apple';
  if (catLower.includes('grano') || catLower.includes('cereal') || catLower.includes('despensa')) return 'barley';
  if (catLower.includes('condimento') || catLower.includes('especia')) return 'shaker';
  if (catLower.includes('bebida')) return 'cup-water';
  if (catLower.includes('leguminosa')) return 'seed';
  return 'food-variant'; // Icono final por si todo falla
};

// ======================================================
// 🥕 COMPONENTE INGREDIENT ICON
// ======================================================

export function IngredientIcon({
  id,
  ingrediente,
  size = 42,
  color = INGREDIENTE_ICON_COLORS.secundario,
}: IngredientIconProps) {
  const valor =
    typeof ingrediente === 'string'
      ? ingrediente
      : ingrediente?.id ?? ingrediente?.nombre ?? id ?? '';

  const idLower = valor.toLowerCase();
  
  const categoria =
    typeof ingrediente === 'object' && ingrediente !== null
      ? ingrediente.categoria
      : obtenerIngrediente(valor)?.categoria;
      
  const catLower = (categoria || '').toLowerCase();

  // 1. Buscar en el diccionario masivo
  let iconName: IconName = 'food-variant';
  let encontrado = false;

  for (const item of DICCIONARIO_ICONOS) {
    if (item.claves.some((clave) => idLower.includes(clave))) {
      iconName = item.icono;
      encontrado = true;
      break;
    }
  }

  // 2. Si no lo encontró, usar la categoría como fallback
  if (!encontrado) {
    iconName = getIconoPorCategoria(catLower);
  }

  return (
    <View
      style={[
        styles.container,
        {
          width: size,
          height: size,
          borderRadius: size / 2.5,
        },
      ]}
    >
      <MaterialCommunityIcons 
        name={iconName} 
        size={size * 0.55} 
        color={color} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#2A1B15',
    borderWidth: 1,
    borderColor: '#493126',
    alignItems: 'center',
    justifyContent: 'center',
  },
});