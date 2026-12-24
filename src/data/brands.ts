import {
  FRAGRANCES,
  type Fragrance,
  type FragranceCategory,
} from './fragrances';

export interface BrandMeta {
  origin: string;
  tagline: string;
  monogram: string;
  logoUrl?: string;
}

export interface BrandEntry {
  slug: string;
  name: string;
  category: FragranceCategory;
  origin: string;
  tagline: string;
  monogram: string;
  logoUrl?: string;
  fragrances: Fragrance[];
  previewImages: string[];
  genders: string[];
}

export function slugifyBrand(name: string): string {
  return name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const BRAND_META_MAP: Record<string, BrandMeta> = {
  'afnan': {
    origin: 'Emiratos Árabes',
    tagline: 'Intensidad moderna y fijación destacada.',
    monogram: 'AFN',
    logoUrl: '/assets/brands/afnan.png',
  },
  'al-haramain': {
    origin: 'Emiratos Árabes',
    tagline: 'Tradición oriental de estela duradera.',
    monogram: 'AH',
  },
  'antonio-banderas': {
    origin: 'España',
    tagline: 'Aromas seductores para el día a día.',
    monogram: 'AB',
    logoUrl: '/assets/brands/antonio-banderas.svg',
  },
  'armaf': {
    origin: 'Emiratos Árabes',
    tagline: 'Elegancia accesible con gran proyección.',
    monogram: 'ARM',
    logoUrl: '/assets/brands/armaf.png',
  },
  'azzaro': {
    origin: 'Francia',
    tagline: 'Frescura luminosa y carácter atrevido.',
    monogram: 'AZZ',
    logoUrl: '/assets/brands/azzaro.svg',
  },
  'benetton': {
    origin: 'Italia',
    tagline: 'Espíritu joven, vibrante y fresco.',
    monogram: 'BNT',
    logoUrl: '/assets/brands/benetton.svg',
  },
  'bentley': {
    origin: 'Reino Unido',
    tagline: 'Notas amaderadas con porte distinguido.',
    monogram: 'BN',
    logoUrl: '/assets/brands/bentley.svg',
  },
  'burberry': {
    origin: 'Reino Unido',
    tagline: 'Sofisticación británica atemporal.',
    monogram: 'BRB',
    logoUrl: '/assets/brands/burberry.svg',
  },
  'calvin-klein': {
    origin: 'Estados Unidos',
    tagline: 'Minimalismo limpio y versátil.',
    monogram: 'CK',
    logoUrl: '/assets/brands/calvin-klein.svg',
  },
  'carolina-herrera': {
    origin: 'Venezuela · EE. UU.',
    tagline: 'Carácter glamuroso y presencia icónica.',
    monogram: 'CH',
    logoUrl: '/assets/brands/carolina-herrera.svg',
  },
  'chanel': {
    origin: 'Francia',
    tagline: 'Íconos clásicos de la alta perfumería.',
    monogram: 'CH',
    logoUrl: '/assets/brands/chanel.svg',
  },
  'coach': {
    origin: 'Estados Unidos',
    tagline: 'Estilo urbano, cálido y contemporáneo.',
    monogram: 'CCH',
    logoUrl: '/assets/brands/coach.svg',
  },
  'creed': {
    origin: 'Francia · Reino Unido',
    tagline: 'Artesanía de nicho desde generaciones.',
    monogram: 'CRD',
    logoUrl: '/assets/brands/creed.svg',
  },
  'davidoff': {
    origin: 'Suiza',
    tagline: 'Frescura marina y armonía clásica.',
    monogram: 'DVD',
    logoUrl: '/assets/brands/davidoff.svg',
  },
  'dior': {
    origin: 'Francia',
    tagline: 'Elegancia parisina en cada acorde.',
    monogram: 'CD',
    logoUrl: '/assets/brands/dior.svg',
  },
  'dolce-gabbana': {
    origin: 'Italia',
    tagline: 'Calidez mediterránea y sensualidad.',
    monogram: 'D&G',
    logoUrl: '/assets/brands/dolce-gabbana.svg',
  },
  'elizabeth-arden': {
    origin: 'Estados Unidos',
    tagline: 'Florales luminosos y feminidad serena.',
    monogram: 'EA',
    logoUrl: '/assets/brands/elizabeth-arden.svg',
  },
  'fragrance-world': {
    origin: 'Emiratos Árabes',
    tagline: 'Composiciones ricas e inspiradoras.',
    monogram: 'FW',
  },
  'giorgio-armani': {
    origin: 'Italia',
    tagline: 'Equilibrio refinado y estela seductora.',
    monogram: 'GA',
    logoUrl: '/assets/brands/giorgio-armani.svg',
  },
  'givenchy': {
    origin: 'Francia',
    tagline: 'Contraste audaz entre elegancia y carácter.',
    monogram: 'GIV',
    logoUrl: '/assets/brands/givenchy.svg',
  },
  'gucci': {
    origin: 'Italia',
    tagline: 'Aromas expresivos con sello propio.',
    monogram: 'GG',
    logoUrl: '/assets/brands/gucci.svg',
  },
  'guess': {
    origin: 'Estados Unidos',
    tagline: 'Juveniles, dulces y llenos de energía.',
    monogram: 'GSS',
    logoUrl: '/assets/brands/guess.svg',
  },
  'hugo-boss': {
    origin: 'Alemania',
    tagline: 'Seguridad y estilo para cada jornada.',
    monogram: 'HB',
    logoUrl: '/assets/brands/hugo-boss.svg',
  },
  'issey-miyake': {
    origin: 'Japón',
    tagline: 'Pureza acuática y frescura serena.',
    monogram: 'IM',
    logoUrl: '/assets/brands/issey-miyake.svg',
  },
  'jean-paul-gaultier': {
    origin: 'Francia',
    tagline: 'Dulzura audaz en frascos inconfundibles.',
    monogram: 'JPG',
    logoUrl: '/assets/brands/jean-paul-gaultier.svg',
  },
  'jesus-del-pozo': {
    origin: 'España',
    tagline: 'Aromas mágicos y femeninos.',
    monogram: 'JDP',
  },
  'khadlaj': {
    origin: 'Emiratos Árabes',
    tagline: 'Notas orientales envolventes y modernas.',
    monogram: 'KHD',
  },
  'lacoste': {
    origin: 'Francia',
    tagline: 'Elegancia deportiva, limpia y fresca.',
    monogram: 'LAC',
    logoUrl: '/assets/brands/lacoste.svg',
  },
  'lancome': {
    origin: 'Francia',
    tagline: 'Radiantes florales con firma parisina.',
    monogram: 'LNC',
    logoUrl: '/assets/brands/lancome.svg',
  },
  'lattafa': {
    origin: 'Emiratos Árabes',
    tagline: 'La casa árabe favorita por aroma y duración.',
    monogram: 'LTF',
    logoUrl: '/assets/brands/lattafa.png',
  },
  'maison-alhambra': {
    origin: 'Emiratos Árabes',
    tagline: 'Inspiraciones sofisticadas para cada estilo.',
    monogram: 'MA',
  },
  'mancera': {
    origin: 'Francia',
    tagline: 'Nicho intenso de proyección incomparable.',
    monogram: 'MNC',
    logoUrl: '/assets/brands/mancera.png',
  },
  'mercedes-benz': {
    origin: 'Alemania',
    tagline: 'Precisión aromática con toque amaderado.',
    monogram: 'MB',
    logoUrl: '/assets/brands/mercedes-benz.svg',
  },
  'montblanc': {
    origin: 'Alemania',
    tagline: 'Refinamiento sobrio para uso diario.',
    monogram: 'MB',
    logoUrl: '/assets/brands/montblanc.svg',
  },
  'moschino': {
    origin: 'Italia',
    tagline: 'Aromas creativos con personalidad.',
    monogram: 'MSC',
    logoUrl: '/assets/brands/moschino.svg',
  },
  'nautica': {
    origin: 'Estados Unidos',
    tagline: 'Frescura náutica perfecta para el calor.',
    monogram: 'NTC',
    logoUrl: '/assets/brands/nautica.svg',
  },
  'parfums-de-marly': {
    origin: 'Francia',
    tagline: 'Alta perfumería de lujo y distinción.',
    monogram: 'PDM',
    logoUrl: '/assets/brands/parfums-de-marly.png',
  },
  'paris-corner': {
    origin: 'Emiratos Árabes',
    tagline: 'Creaciones dulces, especiadas y adictivas.',
    monogram: 'PC',
    logoUrl: '/assets/brands/paris-corner.png',
  },
  'perry-ellis': {
    origin: 'Estados Unidos',
    tagline: 'Clásicos accesibles, frescos y modernos.',
    monogram: 'PE',
    logoUrl: '/assets/brands/perry-ellis.svg',
  },
  'prada': {
    origin: 'Italia',
    tagline: 'Aromas pulidos con elegancia contemporánea.',
    monogram: 'PRD',
    logoUrl: '/assets/brands/prada.svg',
  },
  'rabanne': {
    origin: 'España · Francia',
    tagline: 'Energía magnética y dulzura inolvidable.',
    monogram: 'RBN',
    logoUrl: '/assets/brands/rabanne.svg',
  },
  'ralph-lauren': {
    origin: 'Estados Unidos',
    tagline: 'Estilo clásico, fresco y deportivo.',
    monogram: 'RL',
    logoUrl: '/assets/brands/ralph-lauren.svg',
  },
  'rasasi': {
    origin: 'Emiratos Árabes',
    tagline: 'Fijación extraordinaria y frescura oriental.',
    monogram: 'RSS',
  },
  'tommy-hilfiger': {
    origin: 'Estados Unidos',
    tagline: 'Aromas frescos de espíritu clásico.',
    monogram: 'TH',
    logoUrl: '/assets/brands/tommy-hilfiger.svg',
  },
  'valentino': {
    origin: 'Italia',
    tagline: 'Romance moderno y sofisticación romana.',
    monogram: 'VLT',
    logoUrl: '/assets/brands/valentino.svg',
  },
  'versace': {
    origin: 'Italia',
    tagline: 'Frescura vibrante con sello italiano.',
    monogram: 'VRS',
    logoUrl: '/assets/brands/versace.svg',
  },
  'xerjoff': {
    origin: 'Italia',
    tagline: 'Alta perfumería italiana de colección.',
    monogram: 'XJ',
    logoUrl: '/assets/brands/xerjoff.png',
  },
  'yves-saint-laurent': {
    origin: 'Francia',
    tagline: 'Seducción elegante que marca presencia.',
    monogram: 'YSL',
    logoUrl: '/assets/brands/yves-saint-laurent.svg',
  },
};

function buildBrandDirectory(): BrandEntry[] {
  const map = new Map<string, Fragrance[]>();
  for (const item of FRAGRANCES) {
    const list = map.get(item.brand);
    if (list) list.push(item);
    else map.set(item.brand, [item]);
  }

  return Array.from(map.entries())
    .map(([name, items]) => {
      const slug = slugifyBrand(name);
      const sorted = [...items].sort((a, b) => a.featuredOrder - b.featuredOrder);
      const meta = BRAND_META_MAP[slug];

      // Determine dominant category for this brand
      const catCounts = new Map<FragranceCategory, number>();
      for (const f of sorted) {
        catCounts.set(f.category, (catCounts.get(f.category) ?? 0) + 1);
      }
      let dominantCategory: FragranceCategory = sorted[0].category;
      let maxCount = 0;
      for (const [cat, cnt] of catCounts.entries()) {
        if (cnt > maxCount) {
          maxCount = cnt;
          dominantCategory = cat;
        }
      }

      const fallbackMonogram = name
        .split(/\s+/)
        .map((w) => w[0])
        .join('')
        .slice(0, 3)
        .toUpperCase();

      return {
        slug,
        name,
        category: dominantCategory,
        origin: meta?.origin ?? 'Casa internacional',
        tagline: meta?.tagline ?? 'Selección original curada para vos.',
        monogram: meta?.monogram ?? fallbackMonogram,
        logoUrl: meta?.logoUrl,
        fragrances: sorted,
        previewImages: sorted.slice(0, 3).map((f) => f.imageUrl),
        genders: Array.from(new Set(sorted.map((f) => f.gender))),
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name, 'es'));
}

export const BRAND_DIRECTORY: BrandEntry[] = buildBrandDirectory();
