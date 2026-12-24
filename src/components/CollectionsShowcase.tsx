import { ArrowRight } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { BRAND_DIRECTORY } from '../data/brands';
import { FRAGRANCES, type FragranceCategory } from '../data/fragrances';
import { BrandLogoMark } from './BrandLogoMark';
import type { CategoryFilter } from './CatalogSection';

function CollectionImage({ src, alt }: { src: string; alt: string }) {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  return (
    <div className="relative w-24 sm:w-28 lg:w-32 aspect-[4/5] shrink-0 flex items-center justify-center rounded-2xl bg-white/80 p-2.5 shadow-[0_10px_24px_-16px_rgba(21,30,56,0.24)] overflow-hidden">
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-2 rounded-xl skeleton-shimmer"
        />
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        className={`w-full h-full object-contain transition-[opacity,transform] duration-500 ease-out group-hover:scale-[1.08] ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}

interface CollectionMeta {
  category: FragranceCategory;
  kicker: string;
  title: string;
  description: string;
  cta: string;
  featuredId: string;
  bgClass: string;
}

const COLLECTIONS: CollectionMeta[] = [
  {
    category: 'Árabes',
    kicker: 'Estela inolvidable',
    title: 'Perfumes Árabes',
    description:
      'Aromas dulces, especiados y amaderados que destacan por su fijación y presencia.',
    cta: 'Explorar árabes',
    featuredId: '6291108737194', // Lattafa Khamrah
    bgClass: 'bg-[#F4EFE6]',
  },
  {
    category: 'Diseñador',
    kicker: 'Favoritos de siempre',
    title: 'Casas de Diseñador',
    description:
      'Los clásicos infalibles y modernos que funcionan para la oficina, salir o regalar.',
    cta: 'Explorar diseñador',
    featuredId: '3348901368247', // Dior Sauvage
    bgClass: 'bg-[#EEF1F6]',
  },
  {
    category: 'Nicho',
    kicker: 'Selección exclusiva',
    title: 'Alta Perfumería',
    description:
      'Creaciones únicas y sofisticadas pensadas para quienes buscan oler distinto.',
    cta: 'Explorar nicho',
    featuredId: '3700578502322', // Parfums de Marly Layton
    bgClass: 'bg-[#F2EDE9]',
  },
];

const FEATURED_BRAND_SLUGS = [
  'dior',
  'chanel',
  'carolina-herrera',
  'versace',
  'yves-saint-laurent',
  'parfums-de-marly',
];

interface CollectionsShowcaseProps {
  onSelectCategory: (filter: { category?: CategoryFilter; query?: string }) => void;
  onOpenBrands?: () => void;
  isLoading?: boolean;
}

export function CollectionsShowcase({
  onSelectCategory,
  onOpenBrands,
  isLoading = false,
}: CollectionsShowcaseProps) {
  const imageMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const f of FRAGRANCES) {
      map.set(f.id, f.imageUrl);
    }
    return map;
  }, []);

  const previewBrands = useMemo(() => {
    const bySlug = new Map(BRAND_DIRECTORY.map((b) => [b.slug, b]));
    return FEATURED_BRAND_SLUGS.map((slug) => bySlug.get(slug)).filter(
      (entry): entry is NonNullable<typeof entry> => Boolean(entry)
    );
  }, []);

  if (isLoading) {
    return (
      <section aria-label="Cargando colecciones destacadas" className="py-6 sm:py-10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {COLLECTIONS.map((col) => (
              <div
                key={col.category}
                className={`rounded-[26px] ${col.bgClass} border border-[#E6E2DA] p-6 sm:p-7 flex items-center justify-between gap-4 sm:gap-5 overflow-hidden`}
              >
                <div className="flex flex-col justify-between self-stretch min-h-[144px] flex-1 min-w-0 overflow-hidden pr-1">
                  <div className="space-y-2.5 w-full">
                    <div className="h-3 w-2/3 max-w-[100px] rounded-full skeleton-shimmer" />
                    <div className="h-6 w-11/12 max-w-[160px] rounded-lg skeleton-shimmer" />
                    <div className="space-y-2 pt-1.5 w-full">
                      <div className="h-3 w-full max-w-[190px] rounded-full skeleton-shimmer" />
                      <div className="h-3 w-4/5 max-w-[150px] rounded-full skeleton-shimmer" />
                    </div>
                  </div>
                  <div className="h-3.5 w-3/4 max-w-[116px] rounded-full skeleton-shimmer mt-5" />
                </div>
                <div className="w-24 sm:w-28 lg:w-32 aspect-[4/5] shrink-0 rounded-2xl bg-white/80 p-2.5 flex items-center justify-center">
                  <div className="w-full h-full rounded-xl skeleton-shimmer" />
                </div>
              </div>
            ))}
          </div>

          {onOpenBrands && (
            <div className="rounded-[26px] bg-white border border-[#E6E2DA] px-6 py-6 sm:px-8 sm:py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2.5 flex-1 min-w-0 max-w-xl">
                <div className="h-3 w-40 max-w-full rounded-full skeleton-shimmer" />
                <div className="h-6 w-full max-w-[340px] rounded-lg skeleton-shimmer" />
                <div className="h-3.5 w-11/12 max-w-[420px] rounded-full skeleton-shimmer" />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4 lg:gap-5 shrink-0">
                <div className="hidden xl:flex items-center gap-2">
                  {Array.from({ length: 6 }).map((_, idx) => (
                    <div
                      key={idx}
                      className="w-20 h-12 rounded-xl skeleton-shimmer"
                    />
                  ))}
                </div>
                <div className="hidden sm:flex xl:hidden items-center gap-2">
                  {Array.from({ length: 4 }).map((_, idx) => (
                    <div
                      key={idx}
                      className="w-16 h-11 rounded-xl skeleton-shimmer"
                    />
                  ))}
                </div>
                <div className="h-10 w-44 max-w-full rounded-full skeleton-shimmer shrink-0" />
              </div>
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <section aria-label="Colecciones destacadas" className="py-6 sm:py-10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {COLLECTIONS.map((col) => {
            const imgUrl = imageMap.get(col.featuredId);
            return (
              <button
                key={col.category}
                type="button"
                onClick={() => onSelectCategory({ category: col.category })}
                className={`group relative overflow-hidden rounded-[26px] ${col.bgClass} border border-[#E6E2DA] hover:border-[#C4AD80] p-6 sm:p-7 text-left flex items-center justify-between gap-4 transition-[transform,border-color,box-shadow] duration-250 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_rgba(21,30,56,0.22)] cursor-pointer`}
              >
                <div className="flex flex-col justify-between h-full min-h-[140px] flex-1 min-w-0">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8D6F3F]">
                      {col.kicker}
                    </p>
                    <h2 className="text-xl sm:text-[22px] font-semibold tracking-[-0.02em] text-[#151E38] mt-1">
                      {col.title}
                    </h2>
                    <p className="text-xs sm:text-[13px] text-[#585D6E] leading-relaxed mt-2 max-w-[230px]">
                      {col.description}
                    </p>
                  </div>

                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#202B50] group-hover:text-[#8D6F3F] transition-colors">
                    <span>{col.cta}</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>

                {imgUrl && <CollectionImage src={imgUrl} alt={col.title} />}
              </button>
            );
          })}
        </div>

        {/* Brand Directory Showcase Banner */}
        {onOpenBrands && (
          <div className="rounded-[26px] bg-white border border-[#E6E2DA] px-6 py-5 sm:px-8 sm:py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-[0_14px_34px_-28px_rgba(21,30,56,0.2)]">
            <div className="space-y-1.5 max-w-xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8D6F3F]">
                Casas oficiales en colección
              </p>
              <h3 className="text-lg sm:text-xl font-semibold tracking-[-0.02em] text-[#151E38]">
                Contamos con {BRAND_DIRECTORY.length} marcas internacionales disponibles
              </h3>
              <p className="text-xs sm:text-[13px] text-[#585D6E] leading-relaxed">
                Explorá cada casa perfumera con su logotipo y descubrí todas las fragancias disponibles clasificadas por marca.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 lg:gap-6 shrink-0">
              <div
                aria-hidden="true"
                className="hidden sm:flex items-center gap-2"
              >
                {previewBrands.map((brand) => (
                  <div
                    key={brand.slug}
                    className="w-20 h-12 rounded-xl bg-[#FAF9F6] border border-[#ECE8E1] flex items-center justify-center"
                  >
                    <BrandLogoMark brand={brand} />
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={onOpenBrands}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#202B50] hover:bg-[#151E38] text-white text-xs font-semibold transition-[transform,background-color] duration-150 active:scale-[0.98] whitespace-nowrap cursor-pointer"
              >
                <span>Ver nuestras marcas</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
