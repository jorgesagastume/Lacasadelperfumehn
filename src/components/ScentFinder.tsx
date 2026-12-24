import {
  ArrowRight,
  Briefcase,
  Gift,
  Heart,
  Minus,
  Moon,
  Plus,
  Sparkles,
  Sun,
  Wind,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState, type ComponentType } from 'react';
import { formatLempiras } from '../config/contact';
import { FRAGRANCES, type Fragrance } from '../data/fragrances';
import type { CategoryFilter } from './CatalogSection';
import { ScentFinderCardSkeleton } from './Skeleton';

function ScentFinderThumb({ src, alt }: { src: string; alt: string }) {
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
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden rounded-xl">
      {!loaded && (
        <div aria-hidden="true" className="absolute inset-0 rounded-xl skeleton-shimmer" />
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

interface CuratedPick {
  id: string;
  reason: string;
}

interface ScentMood {
  id: string;
  label: string;
  tagline: string;
  icon: ComponentType<{ className?: string }>;
  filterQuery: { category?: CategoryFilter; query?: string };
  ctaLabel: string;
  picks: CuratedPick[];
}

const SCENT_MOODS: ScentMood[] = [
  {
    id: 'noche',
    label: 'Citas y noche',
    tagline:
      'Fragancias de mayor densidad cálida (vainilla, ámbar, miel, tabaco y maderas) pensadas para brillar de noche.',
    icon: Moon,
    filterQuery: { query: 'vainilla' },
    ctaLabel: 'Ver más aromas intensos',
    picks: [
      {
        id: '6291108737194', // Lattafa Khamrah
        reason:
          'Canela especiada, dátiles y vainilla con estela amplia que aguanta toda una salida nocturna.',
      },
      {
        id: '6290171002338', // Afnan 9 PM
        reason:
          'Manzana dulce, flor de naranjo y fondo ámbar-vainilla juvenil creado para atraer cumplidos de noche.',
      },
      {
        id: '8435415076937', // Jean Paul Gaultier Le Male Elixir
        reason:
          'Miel dorada, lavanda y vainilla concentrada en Parfum para citas cercanas de alto impacto.',
      },
      {
        id: '8411061026342', // Carolina Herrera Good Girl
        reason:
          'Almendra, nardos cremosos y haba tonka en un contraste nocturno femenino elegante y seductor.',
      },
      {
        id: '3614273790840', // Valentino Donna Born In Roma Intense
        reason:
          'Vainilla Bourbon profunda con jazmín luminoso y benjuí cálido ideal para cenas y eventos.',
      },
      {
        id: '8033488155070', // Xerjoff Naxos
        reason:
          'Miel artesanal, lavanda y hojas de tabaco que proyectan presencia refinada e inolvidable.',
      },
    ],
  },
  {
    id: 'diario',
    label: 'Uso diario',
    tagline:
      'Equilibrio pulcro entre cítricos, maderas suaves y lavanda para acompañarte de oficina a tardes casuales sin fatigar.',
    icon: Briefcase,
    filterQuery: { category: 'Diseñador' },
    ctaLabel: 'Ver favoritos de diseñador',
    picks: [
      {
        id: '3348901368247', // Dior Sauvage
        reason:
          'Bergamota limpia, pimienta de Sichuan y ambroxan versátil que rinde bien en cualquier entorno.',
      },
      {
        id: '3145891070088', // Chanel Bleu de Chanel EDP
        reason:
          'Toronja, jengibre e incienso amaderado con elegancia sobria perfecta para trabajo y reuniones.',
      },
      {
        id: '3614273852814', // YSL MYSLF
        reason:
          'Bergamota de Calabria y flor de naranjo con acabado limpio, moderno y muy fácil de llevar.',
      },
      {
        id: '8057971188192', // Dolce & Gabbana Light Blue
        reason:
          'Limón siciliano, bambú y cedro ligero que mantiene sensación recién bañada todo el día.',
      },
      {
        id: '8011003993826', // Versace Bright Crystal
        reason:
          'Yuzu cítrico, peonía fresca y almizcle suave diseñado para un uso cotidiano delicado.',
      },
      {
        id: '088300107407', // Calvin Klein CK One
        reason:
          'Limón chispeante, lirio y acordes verdes unisex ligeros e infalibles para cada mañana.',
      },
    ],
  },
  {
    id: 'regalo',
    label: 'Para regalar',
    tagline:
      'Íconos de altísima aceptación olfativa y frascos memorables con empaque de regalo incluido para acertar sin riesgo.',
    icon: Gift,
    filterQuery: { category: 'Árabes' },
    ctaLabel: 'Ver más ideas de regalo',
    picks: [
      {
        id: '6291108730515', // Lattafa Yara
        reason:
          'Flores suaves, frutas tropicales y vainilla cremosa: el favorito femenino más seguro para obsequiar.',
      },
      {
        id: '3605533286555', // Lancôme La Vie Est Belle
        reason:
          'Iris empolvado, grosella negra y praliné dulce reconocido por generaciones como detalle clásico.',
      },
      {
        id: '8411061124802', // Carolina Herrera Very Good Girl
        reason:
          'Lichi jugoso, rosa roja y vainilla en un frasco emblemático que enamora desde que se abre.',
      },
      {
        id: '8011003809219', // Versace Eros
        reason:
          'Menta refrescante, manzana y vainilla de Madagascar que gusta al instante a casi cualquier edad.',
      },
      {
        id: '6291108737194', // Lattafa Khamrah
        reason:
          'Frasco de cristal tallado tipo licorera y aroma acogedor de canela y vainilla que siempre sorprende.',
      },
      {
        id: '3700578502322', // Parfums de Marly Layton
        reason:
          'Manzana especiada, cardamomo y vainilla noble para un regalo de lujo difícil de igualar.',
      },
    ],
  },
  {
    id: 'fresco',
    label: 'Fresco y limpio',
    tagline:
      'Salida cítrica, brisas marinas y maderas claras formuladas para rendir sin empalagar en el calor de Honduras.',
    icon: Wind,
    filterQuery: { query: 'bergamota' },
    ctaLabel: 'Explorar aromas frescos',
    picks: [
      {
        id: '3614272865235', // Acqua di Gio Profondo EDP
        reason:
          'Notas marinas salinas, romero y minerales que dan frescura profunda incluso bajo clima cálido.',
      },
      {
        id: '614514331026', // Rasasi Hawas For Him
        reason:
          'Manzana crujiente, acordes acuáticos y ámbar gris con fijación notable pese a su perfil fresco.',
      },
      {
        id: '031655531908', // Nautica Voyage
        reason:
          'Hojas verdes, flor de loto y almizcle acuoso tan ligero como una camisa blanca recién planchada.',
      },
      {
        id: '3605521172525', // Acqua Di Gioia
        reason:
          'Limón de Amalfi, menta triturada y jazmín de agua con sensación cristalina de aire libre.',
      },
      {
        id: '8057971180370', // D&G Light Blue pour Homme
        reason:
          'Toronja mediterránea, romero y almizcle limpio ideal para tardes húmedas o escapadas de fin de semana.',
      },
      {
        id: '3760265190485', // Mancera Cedrat Boise
        reason:
          'Limón siciliano chispeante sobre frutas y cedro seco que combina frescura con duración nicho.',
      },
    ],
  },
  {
    id: 'dulce',
    label: 'Dulce y adictivo',
    tagline:
      'Acordes gourmand reales de caramelo, café, praliné, vainilla Bourbon y frutos rojos que despiertan cumplidos.',
    icon: Sun,
    filterQuery: { query: 'caramelo' },
    ctaLabel: 'Ver más perfumes dulces',
    picks: [
      {
        id: '6290360593661', // Lattafa Khamrah Qahwa
        reason:
          'Canela tibia, praliné tostado y café árabe cremoso con dulzor especiado muy adictivo.',
      },
      {
        id: '6290362346531', // Lattafa Yara Elixir
        reason:
          'Fresa acaramelada, flores blancas y vainilla densa pensada para amantes de los aromas golosos.',
      },
      {
        id: '6290360599168', // Lattafa Yara Candy
        reason:
          'Grosella negra y caramelo de fresa sobre vainilla suave con vibra alegre y juvenil.',
      },
      {
        id: '6294015149371', // Armaf Odyssey Mandarin Sky
        reason:
          'Mandarina dulce fundida en caramelo tostado y haba tonka con gran proyección masculina.',
      },
      {
        id: '3700578504364', // Parfums de Marly Althair
        reason:
          'Vainilla Bourbon cremosa realzada con canela y praliné en un gourmand refinado cero empalagoso.',
      },
      {
        id: '3700578502407', // Parfums de Marly Oriana
        reason:
          'Mandarina dulce, flor de azahar y malvavisco batido de acabado esponjoso y femenino.',
      },
    ],
  },
  {
    id: 'exclusivo',
    label: 'Sello único',
    tagline:
      'Alta perfumería de nicho y composiciones poco comunes para quienes buscan una firma olfativa difícil de repetir.',
    icon: Sparkles,
    filterQuery: { category: 'Nicho' },
    ctaLabel: 'Ver colección de nicho',
    picks: [
      {
        id: '3700578501998', // Parfums de Marly Delina
        reason:
          'Lichi ácido, rosa turca e incienso sobre cachemira que crea una estela floral inconfundible.',
      },
      {
        id: '3700578502223', // Parfums de Marly Layton Exclusif
        reason:
          'Almendra amarga, café y oud laosiano con carácter oscuro y elegante para coleccionistas.',
      },
      {
        id: '3508441104662', // Creed Aventus For Her
        reason:
          'Manzana verde, sándalo y grosella negra en un chipre frutal femenino con carácter de liderazgo.',
      },
      {
        id: '8054320902584', // Xerjoff Erba Pura
        reason:
          'Cítricos mediterráneos y frutas maduras sellados en almizcle blanco de fijación extraordinaria.',
      },
      {
        id: '3508440004185', // Creed Eladaria
        reason:
          'Pimienta rosa y trío de rosas nobles sobre madera de cachemira para una firma floral etérea.',
      },
      {
        id: '6085010044712', // Armaf Club de Nuit Intense Man
        reason:
          'Limón intenso, abedul ahumado y almizcle amaderado reconocido mundialmente por su carácter firme.',
      },
    ],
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
  isLoading?: boolean;
}

export function ScentFinder({
  cartQuantities,
  favoriteIds,
  onToggleFavorite,
  onAddToCart,
  onUpdateQuantity,
  onOpenDetails,
  onExploreMore,
  isLoading = false,
}: ScentFinderProps) {
  const [activeMoodId, setActiveMoodId] = useState<string>(SCENT_MOODS[0].id);
  const [isSwitchingMood, setIsSwitchingMood] = useState(false);
  const moodTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (moodTimerRef.current !== null) {
        window.clearTimeout(moodTimerRef.current);
      }
    };
  }, []);

  const handleMoodSelect = (nextMoodId: string) => {
    if (nextMoodId === activeMoodId) return;
    setActiveMoodId(nextMoodId);
    setIsSwitchingMood(true);
    if (moodTimerRef.current !== null) {
      window.clearTimeout(moodTimerRef.current);
    }
    moodTimerRef.current = window.setTimeout(() => {
      setIsSwitchingMood(false);
    }, 160);
  };

  const activeMood =
    SCENT_MOODS.find((mood) => mood.id === activeMoodId) ?? SCENT_MOODS[0];

  const recommendations = useMemo(() => {
    const byId = new Map(FRAGRANCES.map((f) => [f.id, f]));
    return activeMood.picks
      .map((pick) => {
        const fragrance = byId.get(pick.id);
        return fragrance ? { fragrance, reason: pick.reason } : null;
      })
      .filter((entry): entry is { fragrance: Fragrance; reason: string } => Boolean(entry));
  }, [activeMood]);

  const orderedFragrances = useMemo(
    () => recommendations.map((entry) => entry.fragrance),
    [recommendations]
  );

  return (
    <section
      id="descubrir"
      className="scroll-mt-20 py-10 sm:py-14 lg:py-16"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="bg-white border border-[#E6E2DA] rounded-[30px] sm:rounded-[36px] p-6 sm:p-8 lg:p-11 shadow-[0_20px_54px_-34px_rgba(21,30,56,0.16)]">
          {isLoading ? (
            <>
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-7 border-b border-[#EFECE6]">
                <div className="max-w-xl w-full min-w-0 space-y-2.5">
                  <div className="h-3 w-36 max-w-full rounded-full skeleton-shimmer" />
                  <div className="h-8 sm:h-9 w-80 max-w-full rounded-xl skeleton-shimmer" />
                  <div className="h-4 w-96 max-w-full rounded-full skeleton-shimmer" />
                </div>
                <div className="h-4 w-40 max-w-full rounded-full skeleton-shimmer self-start lg:self-auto shrink-0" />
              </div>

              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-6">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="h-10 w-32 rounded-full skeleton-shimmer shrink-0"
                  />
                ))}
              </div>

              <div className="h-4 w-3/4 max-w-2xl rounded-full skeleton-shimmer mb-6" />

              <div
                aria-label="Cargando recomendaciones"
                className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
              >
                {Array.from({ length: 6 }).map((_, idx) => (
                  <ScentFinderCardSkeleton key={idx} />
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-7 border-b border-[#EFECE6]">
                <div className="max-w-xl">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8D6F3F]">
                    Curaduría con fundamento
                  </p>
                  <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-semibold tracking-[-0.025em] text-[#151E38] mt-1.5 balance">
                    ¿Para qué momento buscás tu perfume?
                  </h2>
                  <p className="text-sm text-[#585D6E] mt-2 leading-relaxed">
                    Cada selección reúne 6 fragancias elegidas por sus notas, concentración y ocasión real de uso.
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
                      onClick={() => handleMoodSelect(mood.id)}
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

              {isSwitchingMood ? (
                <div className="h-4 w-3/4 max-w-2xl rounded-full skeleton-shimmer mb-6" />
              ) : (
                <p className="text-sm text-[#585D6E] mb-6 animate-[carouselFadeIn_240ms_ease-out]" key={activeMood.id}>
                  {activeMood.tagline}
                </p>
              )}

              {/* 6 grounded recommendations per occasion */}
              {isSwitchingMood ? (
                <div
                  aria-label="Cargando recomendaciones"
                  className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
                >
                  {Array.from({ length: 6 }).map((_, idx) => (
                    <ScentFinderCardSkeleton key={idx} />
                  ))}
                </div>
              ) : (
          <div
            key={`recs-${activeMood.id}`}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
          >
            {recommendations.map(({ fragrance, reason }, idx) => {
              const qty = cartQuantities[fragrance.id] ?? 0;
              const isFav = favoriteIds.has(fragrance.id);
              return (
                <article
                  key={fragrance.id}
                  style={{ animationDelay: `${idx * 45}ms` }}
                  className="group bg-[#FAF9F6] border border-[#E6E2DA] hover:border-[#C4AD80] rounded-[24px] p-5 flex flex-col justify-between gap-4 transition-[transform,border-color,box-shadow] duration-250 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-24px_rgba(21,30,56,0.2)] animate-[gridItemIn_320ms_cubic-bezier(0.16,1,0.3,1)_both]"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-start gap-4">
                      <button
                        type="button"
                        onClick={() => onOpenDetails(fragrance, orderedFragrances)}
                        aria-label={`Ver detalles de ${fragrance.fullTitle}`}
                        className="w-24 aspect-square rounded-2xl bg-white border border-[#ECE8E1] p-2.5 flex items-center justify-center shrink-0 cursor-pointer"
                      >
                        <ScentFinderThumb
                          src={fragrance.imageUrl}
                          alt={fragrance.fullTitle}
                        />
                      </button>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-[11px] font-medium text-[#8D6F3F] truncate">
                            {fragrance.brand} · {fragrance.gender}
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
                          onClick={() => onOpenDetails(fragrance, orderedFragrances)}
                          className="text-left cursor-pointer w-full"
                        >
                          <h3 className="text-[17px] font-semibold tracking-[-0.015em] text-[#151E38] group-hover:text-[#8D6F3F] transition-colors mt-0.5 line-clamp-2 leading-snug">
                            {fragrance.name}
                          </h3>
                        </button>

                        <p className="text-[11px] text-[#6B7080] mt-1">
                          {fragrance.volumeMl} ml · {fragrance.concentration}
                        </p>
                      </div>
                    </div>

                    <p className="text-xs text-[#444A5B] leading-relaxed border-l-2 border-[#C4AD80]/60 pl-3">
                      {reason}
                    </p>
                  </div>

                  <div className="pt-3.5 border-t border-[#E6E2DA]/80 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-base font-semibold text-[#151E38] tabular-nums leading-tight">
                        {formatLempiras(fragrance.price)}
                      </p>
                      <span className="mt-1 inline-flex items-center gap-1.5 text-[11px] text-[#585D6E]">
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-[#C4AD80] shrink-0"
                        />
                        <span>Consultar existencia</span>
                      </span>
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
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
