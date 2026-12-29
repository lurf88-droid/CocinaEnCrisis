export type Chain = {
  id: string;
  nombre: string;
  patrones: RegExp[];
};

export const CHAINS_MX: Chain[] = [
  { id: 'walmart',     nombre: 'Walmart',         patrones: [/walmart/i, /walmex/i, /walmart\s*express/i] },
  { id: 'aurrera',     nombre: 'Bodega Aurrera',  patrones: [/bodega\s*aurrera/i, /mi\s*bodega/i, /aurrera/i] },
  { id: 'soriana',     nombre: 'Soriana',         patrones: [/soriana/i, /soriana\s*hiper/i, /soriana\s*mercado/i] },
  { id: 'chedraui',    nombre: 'Chedraui',        patrones: [/chedraui/i, /super\s*chedraui/i] },
  { id: 'oxxo',        nombre: 'OXXO',            patrones: [/\boxxo\b/i] },
  { id: 'seven',       nombre: '7-Eleven',        patrones: [/7[-\s]?eleven/i] },
  { id: 'costco',      nombre: 'Costco',          patrones: [/costco/i] },
  { id: 'sams',        nombre: "Sam's Club",      patrones: [/sam'?s\s*club/i] },
  { id: 'ley',         nombre: 'Casa Ley',        patrones: [/casa\s*ley/i, /\bley\b/i] },
  { id: 'comer',       nombre: 'La Comer',        patrones: [/la\s*comer/i, /fresko/i, /city\s*market/i] },
  { id: 'calimax',     nombre: 'Calimax',         patrones: [/calimax/i] },
  { id: 'merza',       nombre: 'Merza',           patrones: [/\bmerza\b/i] },
  { id: 'scorpion',    nombre: 'Scorpion',        patrones: [/scorpion/i] },
  { id: 'farmacias',   nombre: 'Farmacia',        patrones: [/farmacia/i, /fcia/i, /guadalajara/i, /benavides/i, /similares/i, /san\s*pablo/i] },
  { id: 'tortilleria', nombre: 'Tortillería',     patrones: [/tortilleria/i] },
  { id: 'carniceria',  nombre: 'Carnicería',      patrones: [/carniceria/i, /\bcarnes\b/i] },
  { id: 'fruteria',    nombre: 'Frutería',        patrones: [/fruteria/i, /verduras/i] },
  { id: 'pescaderia',  nombre: 'Pescadería',      patrones: [/pescaderia/i, /mariscos/i] },
  { id: 'panaderia',   nombre: 'Panadería',       patrones: [/panaderia/i] },
  { id: 'mercado',     nombre: 'Mercado',         patrones: [/mercado/i, /abastos/i] },
  { id: 'abarrotes',   nombre: 'Abarrotes',       patrones: [/abarrotes/i, /\btienda\b/i, /miscelanea/i] },
];

export function detectarCadena(texto: string): Chain | null {
  const primeros = texto.slice(0, 500);
  for (const c of CHAINS_MX) {
    if (c.patrones.some(p => p.test(primeros))) return c;
  }
  return null;
}