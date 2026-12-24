import catalogRaw from './catalogData.json';

export type FragranceCategory = 'Árabes' | 'Diseñador' | 'Nicho';
export type FragranceGender = 'Hombre' | 'Mujer' | 'Unisex';
export type FragranceConcentration = 'EDP' | 'EDT' | 'Parfum' | 'Extrait de Parfum';

export interface FragranceNotes {
  top: string;
  heart: string;
  base: string;
}

export interface Fragrance {
  id: string;
  category: FragranceCategory;
  fullTitle: string;
  brand: string;
  name: string;
  concentration: FragranceConcentration;
  volumeMl: number;
  gender: FragranceGender;
  family?: string;
  description: string;
  fullDescription?: string;
  notes?: FragranceNotes;
  price: number;
  featuredOrder: number;
  imageUrl: string;
}

export const HERO_IMAGE_URL = '/assets/hero.jpg';
export const BRAND_LOGO_URL = '/assets/logo-transparent.png';
export const BRAND_LOGO_NAVY_URL = '/assets/logo-transparent-navy.png';

export const FRAGRANCES: Fragrance[] = catalogRaw as Fragrance[];

/** Curated top 12 signature fragrances for the quick-swipe hero showcase */
export const FEATURED_FRAGRANCES: Fragrance[] = FRAGRANCES.slice(0, 12);

export const ALL_BRANDS = Array.from(new Set(FRAGRANCES.map((item) => item.brand))).sort((a, b) =>
  a.localeCompare(b, 'es')
);

export const PRICE_RANGES = [
  { id: 'all', label: 'Todos los precios', min: 0, max: Infinity },
  { id: 'under-1500', label: 'Hasta L 1,500', min: 0, max: 1500 },
  { id: '1500-3000', label: 'L 1,500 – L 3,000', min: 1500, max: 3000 },
  { id: '3000-7000', label: 'L 3,000 – L 7,000', min: 3000, max: 7000 },
  { id: 'over-7000', label: 'Más de L 7,000', min: 7000, max: Infinity },
] as const;

export type PriceRangeId = (typeof PRICE_RANGES)[number]['id'];
export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';
