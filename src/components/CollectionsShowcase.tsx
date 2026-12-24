import { ArrowRight } from 'lucide-react';
import { useMemo } from 'react';
import { FRAGRANCES, type FragranceCategory } from '../data/fragrances';
import type { CategoryFilter } from './CatalogSection';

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

interface CollectionsShowcaseProps {
  onSelectCategory: (filter: { category?: CategoryFilter; query?: string }) => void;
}

export function CollectionsShowcase({ onSelectCategory }: CollectionsShowcaseProps) {
  const imageMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const f of FRAGRANCES) {
      map.set(f.id, f.imageUrl);
    }
    return map;
  }, []);

  return (
    <section aria-label="Colecciones destacadas" className="py-6 sm:py-10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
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

                {imgUrl && (
                  <div className="w-24 sm:w-28 lg:w-32 aspect-[4/5] shrink-0 flex items-center justify-center rounded-2xl bg-white/80 p-2.5 shadow-[0_10px_24px_-16px_rgba(21,30,56,0.24)]">
                    <img
                      src={imgUrl}
                      alt={col.title}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.08]"
                    />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
