import {
  ArrowRight,
  Gift,
  Heart,
  Moon,
  Plus,
  Minus,
  Sparkles,
  Sun,
  Briefcase,
  Wind,
} from 'lucide-react';
import { useMemo, useState, type ComponentType } from 'react';
import { formatLempiras } from '../config/contact';
import { FRAGRANCES, type Fragrance } from '../data/fragrances';
import type { CategoryFilter } from './CatalogSection';

interface ScentMood {
  id: string;
  label: string;
  tagline: string;
  icon: ComponentType<{ className?: string }>;
  filterQuery: { category?: CategoryFilter; query?: string };
  ctaLabel: string;
  matchIds: string[];
  keywords: string[];
}

const SCENT_MOODS: ScentMood[] = [
  {
    id: 'noche',
    label: 'Citas y noche',
    tagline: 'Aromas intensos y envolventes para dejar impresión cuando cae el sol.',
    icon: Moon,
    filterQuery: { query: 'vainilla' },
    ctaLabel: 'Ver más aromas intensos',
    matchIds: ['6291108737194', '6290171002338', '3700578502223'],
    keywords: ['vainilla', 'ámbar', 'oud', 'canela', 'especiada'],
  },
  {
    id: 'diario',
    label: 'Uso diario',
    tagline: 'Versátiles, limpios y fáciles de llevar de la mañana a la tarde.',
    icon: Briefcase,
    filterQuery: { category: 'Diseñador' },
    ctaLabel: 'Ver favoritos de diseñador',
    matchIds: ['3348901368247', '8011003825745', '031655531908'],
    keywords: ['fougère', 'bergamota', 'lavanda', 'acuática'],
  },
  {
    id: 'regalo',
    label: 'Para regalar',
    tagline: 'Opciones seguras que encantan a primera atomización, listas con bolsa.',
    icon: Gift,
    filterQuery: { category: 'Árabes' },
    ctaLabel: 'Ver más ideas de regalo',
    matchIds: ['6291108730515', '3700578501998', '6290362346531'],
    keywords: ['floral', 'vainilla', 'rosa', 'frutal'],
  },
  {
    id: 'fresco',
    label: 'Fresco y limpio',
    tagline: 'Cítricos, acuáticos y ligeros ideales para el clima cálido de Honduras.',
    icon: Wind,
    filterQuery: { query: 'bergamota' },
    ctaLabel: 'Explorar aromas frescos',
    matchIds: ['031655531908', '3661163904016', '8011003825745'],
    keywords: ['acuática', 'cítrico', 'limón', 'bergamota'],
  },
  {
    id: 'dulce',
    label: 'Dulce y adictivo',
    tagline: 'Notas cremosas de vainilla, caramelo y café que despiertan cumplidos.',
    icon: Sun,
    filterQuery: { query: 'caramelo' },
    ctaLabel: 'Ver más perfumes dulces',
    matchIds: ['6291108737194', '6291108730515', '6290362346531'],
    keywords: ['caramelo', 'praliné', 'vainilla', 'dulce', 'café'],
  },
  {
    id: 'exclusivo',
    label: 'Sello único',
    tagline: 'Alta perfumería para destacar con una firma distinta en cualquier lugar.',
    icon: Sparkles,
    filterQuery: { category: 'Nicho' },
    ctaLabel: 'Ver colección de nicho',
    matchIds: ['3700578502322', '3700578501998', '3508440004185'],
    keywords: ['oriental', 'oud', 'rosa', 'almizcle'],
  },
];

interface ScentFinderProps {
  cartQuantities: Record<string, number>;
  favoriteIds: Set<string>;
  onToggleFavorite: (id: string) => void;
  onAddToCart: (fragrance: Fragrance) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onOpenDetails: (fragrance: Fragrance, orderedList: Fragrance[]) => void;
  onExploreMore: (filter: { category?: CategoryFilter; query?: string }) => void;
}

export function ScentFinder({
  cartQuantities,
  favoriteIds,
  onToggleFavorite,
  onAddToCart,
  onUpdateQuantity,
  onOpenDetails,
  onExploreMore,
}: ScentFinderProps) {
  const [activeMoodId, setActiveMoodId] = useState<string>(SCENT_MOODS[0].id);

  const activeMood =
    SCENT_MOODS.find((mood) => mood.id === activeMoodId) ?? SCENT_MOODS[0];

  const recommendations = useMemo(() => {
    const byId = new Map(FRAGRANCES.map((f) => [f.id, f]));
    const picked: Fragrance[] = [];
    for (const id of activeMood.matchIds) {
      const match = byId.get(id);
      if (match) picked.push(match);
    }
    if (picked.length < 3) {
      for (const f of FRAGRANCES) {
        if (picked.some((item) => item.id === f.id)) continue;
        const text = `${f.family ?? ''} ${f.description} ${f.notes?.top ?? ''} ${f.notes?.heart ?? ''} ${f.notes?.base ?? ''}`.toLowerCase();
        if (activeMood.keywords.some((kw) => text.includes(kw))) {
          picked.push(f);
          if (picked.length === 3) break;
        }
      }
    }
    return picked;
  }, [activeMood]);

  return (
    <section
      id="descubrir"
      className="scroll-mt-20 py-10 sm:py-14 lg:py-16"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="bg-white border border-[#E6E2DA] rounded-[30px] sm:rounded-[36px] p-6 sm:p-8 lg:p-11 shadow-[0_20px_54px_-34px_rgba(21,30,56,0.16)]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-7 border-b border-[#EFECE6]">
            <div className="max-w-xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8D6F3F]">
                Encontrá tu estilo
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-semibold tracking-[-0.025em] text-[#151E38] mt-1.5 balance">
                ¿Para qué momento buscás tu perfume?
              </h2>
              <p className="text-sm text-[#585D6E] mt-2 leading-relaxed">
                Elegí una ocasión y mirá recomendaciones listas para pedir hoy mismo.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onExploreMore(activeMood.filterQuery)}
              className="inline-flex items-center gap-2 self-start lg:self-auto text-xs font-semibold text-[#202B50] hover:text-[#8D6F3F] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{activeMood.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Interactive mood buttons */}
          <div
            role="tablist"
            aria-label="Elegir ocasión de uso"
            className="flex items-center gap-2 overflow-x-auto no-scrollbar py-6"
          >
            {SCENT_MOODS.map((mood) => {
              const Icon = mood.icon;
              const isSelected = mood.id === activeMood.id;
              return (
                <button
                  key={mood.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveMoodId(mood.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold border transition-[transform,background-color,color,border-color] duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#202B50] text-white border-[#202B50] shadow-[0_8px_20px_-10px_rgba(32,43,80,0.6)]'
                      : 'bg-[#FAF9F6] text-[#202B50] border-[#E6E2DA] hover:border-[#C4AD80] hover:bg-[#F2EFE9]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{mood.label}</span>
                </button>
              );
            })}
          </div>

          <p className="text-sm text-[#585D6E] mb-6 animate-[carouselFadeIn_240ms_ease-out]" key={activeMood.id}>
            {activeMood.tagline}
          </p>

          {/* Curated matching trio */}
          <div
            key={`recs-${activeMood.id}`}
            className="grid grid-cols-1 md:grid-cols-3 gap-5"
          >
            {recommendations.map((fragrance, idx) => {
              const qty = cartQuantities[fragrance.id] ?? 0;
              const isFav = favoriteIds.has(fragrance.id);
              return (
                <article
                  key={fragrance.id}
                  style={{ animationDelay: `${idx * 55}ms` }}
                  className="group bg-[#FAF9F6] border border-[#E6E2DA] hover:border-[#C4AD80] rounded-[24px] p-5 flex flex-col justify-between gap-5 transition-[transform,border-color,box-shadow] duration-250 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-24px_rgba(21,30,56,0.2)] animate-[gridItemIn_320ms_cubic-bezier(0.16,1,0.3,1)_both]"
                >
                  <div className="flex items-start gap-4">
                    <button
                      type="button"
                      onClick={() => onOpenDetails(fragrance, recommendations)}
                      aria-label={`Ver detalles de ${fragrance.fullTitle}`}
                      className="w-24 sm:w-28 aspect-square rounded-2xl bg-white border border-[#ECE8E1] p-2.5 flex items-center justify-center shrink-0 cursor-pointer"
                    >
                      <img
                        src={fragrance.imageUrl}
                        alt={fragrance.fullTitle}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.08]"
                      />
                    </button>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-[11px] font-medium text-[#8D6F3F] truncate">
                          {fragrance.brand}
                        </p>
                        <button
                          type="button"
                          onClick={() => onToggleFavorite(fragrance.id)}
                          aria-label={
                            isFav
                              ? `Quitar ${fragrance.fullTitle} de favoritos`
                              : `Guardar ${fragrance.fullTitle} en favoritos`
                          }
                          aria-pressed={isFav}
                          className={`p-1 -m-1 rounded-full transition-colors cursor-pointer ${
                            isFav
                              ? 'text-[#B84C65]'
                              : 'text-[#6B7080]/70 hover:text-[#202B50]'
                          }`}
                        >
                          <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenDetails(fragrance, recommendations)}
                        className="text-left cursor-pointer w-full"
                      >
                        <h3 className="text-[17px] font-semibold tracking-[-0.015em] text-[#151E38] group-hover:text-[#8D6F3F] transition-colors mt-0.5 line-clamp-2 leading-snug">
                          {fragrance.name}
                        </h3>
                      </button>

                      <p className="text-xs text-[#585D6E] mt-1.5 line-clamp-2 leading-relaxed">
                        {fragrance.family ?? fragrance.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#E6E2DA]/80 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[11px] text-[#6B7080]">
                        {fragrance.volumeMl} ml · {fragrance.concentration}
                      </p>
                      <p className="text-base font-semibold text-[#151E38] tabular-nums">
                        {formatLempiras(fragrance.price)}
                      </p>
                    </div>

                    {qty > 0 ? (
                      <div className="inline-flex items-center h-9 bg-[#202B50] text-white rounded-full px-1">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(fragrance.id, -1)}
                          aria-label={`Quitar uno de ${fragrance.fullTitle}`}
                          className="w-7 h-7 inline-flex items-center justify-center rounded-full hover:bg-white/15 cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="min-w-[20px] text-center text-xs font-semibold tabular-nums">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(fragrance.id, 1)}
                          aria-label={`Sumar uno de ${fragrance.fullTitle}`}
                          className="w-7 h-7 inline-flex items-center justify-center rounded-full hover:bg-white/15 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onAddToCart(fragrance)}
                        className="h-9 px-4 inline-flex items-center gap-1.5 rounded-full bg-[#202B50] hover:bg-[#151E38] text-white text-xs font-semibold transition-[transform,background-color] duration-150 active:scale-95 cursor-pointer whitespace-nowrap"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Lo quiero</span>
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
