import { ArrowLeft, ArrowRight, RotateCcw, Search, X } from 'lucide-react';
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { BRAND_DIRECTORY, type BrandEntry } from '../data/brands';
import {
  PRICE_RANGES,
  type Fragrance,
  type FragranceCategory,
  type FragranceGender,
  type PriceRangeId,
  type SortOption,
} from '../data/fragrances';
import { BrandLogoMark } from './BrandLogoMark';
import { ProductCard } from './ProductCard';
import {
  BrandDetailSkeleton,
  BrandDirectorySkeleton,
  ProductCardSkeleton,
} from './Skeleton';

function BrandPreviewThumb({ src }: { src: string }) {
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
    <div className="relative w-9 h-9 rounded-full bg-white border border-[#E6E2DA] p-1 flex items-center justify-center overflow-hidden shadow-xs">
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full skeleton-shimmer"
        />
      )}
      <img
        ref={imgRef}
        src={src}
        alt=""
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        className={`w-full h-full object-contain transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}

type BrandCategoryFilter = 'Todas' | FragranceCategory;
type AvailabilityFilter = 'all' | 'available';

const CATEGORIES: BrandCategoryFilter[] = ['Todas', 'Diseñador', 'Árabes', 'Nicho'];
const GENDERS: Array<'Todos' | FragranceGender> = ['Todos', 'Hombre', 'Mujer', 'Unisex'];
const FULL_ALPHABET = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i));

interface RevealOnScrollProps {
  children: ReactNode;
  delayMs?: number;
}

function RevealOnScroll({ children, delayMs = 0 }: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      typeof window === 'undefined' ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: '60px 0px', threshold: 0.04 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${Math.min(delayMs, 180)}ms` }}
      className={`transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      {children}
    </div>
  );
}



function normalizeInitial(name: string): string {
  return name[0]
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase();
}

interface BrandsPageProps {
  selectedBrandSlug: string | null;
  onSelectBrand: (slug: string | null) => void;
  cartQuantities: Record<string, number>;
  favoriteIds: Set<string>;
  onToggleFavorite: (id: string) => void;
  onAddToCart: (fragrance: Fragrance) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onOpenFragrance: (fragrance: Fragrance, orderedList: Fragrance[]) => void;
  isLoading?: boolean;
}

export function BrandsPage({
  selectedBrandSlug,
  onSelectBrand,
  cartQuantities,
  favoriteIds,
  onToggleFavorite,
  onAddToCart,
  onUpdateQuantity,
  onOpenFragrance,
  isLoading = false,
}: BrandsPageProps) {
  const [category, setCategory] = useState<BrandCategoryFilter>('Todas');
  const [query, setQuery] = useState('');
  const [activeLetter, setActiveLetter] = useState<string>('Todas');

  // Detail-page filters & brief transition skeleton
  const [genderFilter, setGenderFilter] = useState<'Todos' | FragranceGender>('Todos');
  const [priceRange, setPriceRange] = useState<PriceRangeId>('all');
  const [availability, setAvailability] = useState<AvailabilityFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isDirectoryLoading, setIsDirectoryLoading] = useState(!selectedBrandSlug);
  const [isBrandGridLoading, setIsBrandGridLoading] = useState(false);
  const dirTimerRef = useRef<number | null>(null);
  const brandGridTimerRef = useRef<number | null>(null);

  const triggerDirectorySkeleton = (durationMs = 150) => {
    setIsDirectoryLoading(true);
    if (dirTimerRef.current !== null) {
      window.clearTimeout(dirTimerRef.current);
    }
    dirTimerRef.current = window.setTimeout(() => {
      setIsDirectoryLoading(false);
    }, durationMs);
  };

  const triggerBrandGridSkeleton = (durationMs = 150) => {
    setIsBrandGridLoading(true);
    if (brandGridTimerRef.current !== null) {
      window.clearTimeout(brandGridTimerRef.current);
    }
    brandGridTimerRef.current = window.setTimeout(() => {
      setIsBrandGridLoading(false);
    }, durationMs);
  };

  useEffect(() => {
    return () => {
      if (dirTimerRef.current !== null) window.clearTimeout(dirTimerRef.current);
      if (brandGridTimerRef.current !== null) window.clearTimeout(brandGridTimerRef.current);
    };
  }, []);

  const selectedBrand: BrandEntry | null = useMemo(() => {
    if (!selectedBrandSlug) return null;
    return BRAND_DIRECTORY.find((b) => b.slug === selectedBrandSlug) ?? null;
  }, [selectedBrandSlug]);

  useEffect(() => {
    if (!selectedBrandSlug) {
      setIsTransitioning(false);
      triggerDirectorySkeleton(180);
      return;
    }
    setIsDirectoryLoading(false);
    setGenderFilter('Todos');
    setPriceRange('all');
    setAvailability('all');
    setSortBy('featured');
    setIsBrandGridLoading(false);
    setIsTransitioning(true);
    const timer = window.setTimeout(() => setIsTransitioning(false), 180);
    return () => window.clearTimeout(timer);
  }, [selectedBrandSlug]);

  const lettersWithBrands = useMemo(() => {
    const set = new Set<string>();
    for (const b of BRAND_DIRECTORY) {
      if (category !== 'Todas' && b.category !== category) continue;
      set.add(normalizeInitial(b.name));
    }
    return set;
  }, [category]);

  const filteredBrands = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    return BRAND_DIRECTORY.filter((b) => {
      if (category !== 'Todas' && b.category !== category) return false;
      if (activeLetter !== 'Todas' && normalizeInitial(b.name) !== activeLetter) return false;
      if (trimmed) {
        const hay = `${b.name} ${b.origin} ${b.category} ${b.tagline}`.toLowerCase();
        if (!hay.includes(trimmed)) return false;
      }
      return true;
    });
  }, [category, activeLetter, query]);

  const groupedBrands = useMemo(() => {
    const map = new Map<string, BrandEntry[]>();
    for (const brand of filteredBrands) {
      const letter = normalizeInitial(brand.name);
      const bucket = map.get(letter);
      if (bucket) bucket.push(brand);
      else map.set(letter, [brand]);
    }
    return Array.from(map.entries()).sort((a, b) => a[0].localeCompare(b[0], 'es'));
  }, [filteredBrands]);

  const brandFragrances = useMemo(() => {
    if (!selectedBrand) return [];
    const range = PRICE_RANGES.find((r) => r.id === priceRange) ?? PRICE_RANGES[0];

    const list = selectedBrand.fragrances.filter((f) => {
      if (genderFilter !== 'Todos' && f.gender !== genderFilter) return false;
      if (f.price < range.min || f.price > range.max) return false;
      if (availability === 'available' && !(f.price > 0)) return false;
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === 'name-asc') sorted.sort((a, b) => a.fullTitle.localeCompare(b.fullTitle, 'es'));
    else sorted.sort((a, b) => a.featuredOrder - b.featuredOrder);
    return sorted;
  }, [selectedBrand, genderFilter, priceRange, availability, sortBy]);

  const hasBrandFilters =
    genderFilter !== 'Todos' ||
    priceRange !== 'all' ||
    availability !== 'all' ||
    sortBy !== 'featured';

  const handleOpenBrand = (slug: string, e?: MouseEvent<HTMLAnchorElement>) => {
    if (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
    }
    onSelectBrand(slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToBrands = (e?: MouseEvent<HTMLAnchorElement>) => {
    if (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
    }
    onSelectBrand(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Dedicated Brand Detail Page: /marcas/<slug>
  if (selectedBrandSlug) {
    if (!selectedBrand) {
      return (
        <section className="pt-8 pb-20">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
            <div className="bg-white border border-[#E6E2DA] rounded-[30px] py-16 px-6 text-center">
              <h1 className="text-2xl font-semibold text-[#151E38]">
                No encontramos esta marca
              </h1>
              <p className="text-sm text-[#585D6E] mt-2">
                Es posible que el enlace haya cambiado o que la casa no forme parte del catálogo actual.
              </p>
              <a
                href="/marcas"
                onClick={handleBackToBrands}
                className="mt-6 inline-flex items-center gap-2 px-6 py-2.5 bg-[#202B50] text-white text-xs font-semibold rounded-full hover:bg-[#151E38] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Ver todas las marcas</span>
              </a>
            </div>
          </div>
        </section>
      );
    }

    const totalCount = selectedBrand.fragrances.length;

    return (
      <section className="pt-6 pb-16 sm:pt-10 sm:pb-24">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          {isLoading ? (
            <div className="mb-6 flex items-center gap-2">
              <div className="h-3.5 w-32 rounded-full skeleton-shimmer" />
              <div className="h-3.5 w-24 rounded-full skeleton-shimmer" />
            </div>
          ) : (
            <nav aria-label="Migas de pan" className="mb-6 flex items-center gap-2 text-xs text-[#6B7080]">
              <a
                href="/marcas"
                onClick={handleBackToBrands}
                className="inline-flex items-center gap-1.5 font-semibold text-[#202B50] hover:text-[#8D6F3F] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Nuestras marcas</span>
              </a>
              <span aria-hidden="true" className="opacity-45">/</span>
              <span className="text-[#585D6E] truncate">{selectedBrand.name}</span>
            </nav>
          )}

          {isLoading || isTransitioning ? (
            <BrandDetailSkeleton />
          ) : (
            <div className="animate-[carouselFadeIn_260ms_ease-out]">
              {/* Editorial Brand Hero */}
              <div className="bg-white border border-[#E6E2DA] rounded-[30px] sm:rounded-[36px] p-6 sm:p-10 shadow-[0_20px_54px_-34px_rgba(21,30,56,0.16)] mb-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                    <div className="bg-[#FAF9F6] border border-[#EFECE6] rounded-[24px] px-7 py-6 flex items-center justify-center shrink-0 min-w-[180px] sm:min-w-[220px] min-h-[112px]">
                      <BrandLogoMark brand={selectedBrand} size="hero" />
                    </div>

                    <div className="space-y-2">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8D6F3F]">
                        {selectedBrand.category}
                        <span aria-hidden="true" className="mx-1.5 opacity-45">·</span>
                        {selectedBrand.origin}
                      </p>
                      <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#151E38]">
                        {selectedBrand.name}
                      </h1>
                      <p className="text-sm sm:text-[15px] text-[#585D6E] max-w-lg leading-relaxed">
                        {selectedBrand.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="md:self-end shrink-0">
                    <span className="inline-flex items-center px-4 py-2 rounded-full bg-[#FAF9F6] border border-[#E6E2DA] text-xs font-semibold text-[#202B50] tabular-nums">
                      {totalCount} {totalCount === 1 ? 'fragancia disponible' : 'fragancias disponibles'}
                    </span>
                  </div>
                </div>

                {/* Filters: Gender, Price, Availability & Popularity/Price Sort */}
                <div className="mt-7 pt-6 border-t border-[#EFECE6] space-y-4">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div
                      role="tablist"
                      aria-label="Filtrar por género"
                      className="inline-flex items-center gap-2 overflow-x-auto no-scrollbar max-w-full"
                    >
                      {GENDERS.map((g) => {
                        const active = genderFilter === g;
                        return (
                          <button
                            key={g}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => {
                              setGenderFilter(g);
                              triggerBrandGridSkeleton();
                            }}
                            className={`px-4 py-2 text-xs font-medium rounded-full border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              active
                                ? 'bg-[#202B50] text-white border-[#202B50]'
                                : 'bg-[#FAF9F6] text-[#202B50] border-[#E2E0DC] hover:border-[#202B50]/45'
                            }`}
                          >
                            {g}
                          </button>
                        );
                      })}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 lg:w-auto">
                      <select
                        value={priceRange}
                        onChange={(e) => {
                          setPriceRange(e.target.value as PriceRangeId);
                          triggerBrandGridSkeleton();
                        }}
                        aria-label="Filtrar por precio"
                        className="h-10 px-4 bg-[#FAF9F6] border border-[#E2E0DC] rounded-full text-xs text-[#21263A] focus:border-[#8D6F3F] focus:outline-none cursor-pointer"
                      >
                        {PRICE_RANGES.map((range) => (
                          <option key={range.id} value={range.id}>
                            {range.label}
                          </option>
                        ))}
                      </select>

                      <select
                        value={availability}
                        onChange={(e) => {
                          setAvailability(e.target.value as AvailabilityFilter);
                          triggerBrandGridSkeleton();
                        }}
                        aria-label="Filtrar por disponibilidad"
                        className="h-10 px-4 bg-[#FAF9F6] border border-[#E2E0DC] rounded-full text-xs text-[#21263A] focus:border-[#8D6F3F] focus:outline-none cursor-pointer"
                      >
                        <option value="all">Disponibilidad: Todas</option>
                        <option value="available">En catálogo para pedido</option>
                      </select>

                      <select
                        value={sortBy}
                        onChange={(e) => {
                          setSortBy(e.target.value as SortOption);
                          triggerBrandGridSkeleton();
                        }}
                        aria-label="Ordenar productos"
                        className="h-10 px-4 bg-[#FAF9F6] border border-[#E2E0DC] rounded-full text-xs text-[#21263A] focus:border-[#8D6F3F] focus:outline-none cursor-pointer"
                      >
                        <option value="featured">Ordenar: Popularidad</option>
                        <option value="price-asc">Precio: menor a mayor</option>
                        <option value="price-desc">Precio: mayor a menor</option>
                        <option value="name-asc">Nombre: A–Z</option>
                      </select>
                    </div>
                  </div>

                  {hasBrandFilters && (
                    <div className="flex items-center justify-between gap-3 text-xs text-[#585D6E]">
                      <span className="tabular-nums">
                        Mostrando {brandFragrances.length} de {totalCount}{' '}
                        {totalCount === 1 ? 'fragancia' : 'fragancias'}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setGenderFilter('Todos');
                          setPriceRange('all');
                          setAvailability('all');
                          setSortBy('featured');
                          triggerBrandGridSkeleton();
                        }}
                        className="inline-flex items-center gap-1.5 font-medium text-[#8D6F3F] hover:text-[#725830] cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Limpiar filtros</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Brand Products Grid */}
              {isBrandGridLoading ? (
                <div
                  aria-label="Cargando fragancias"
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-9"
                >
                  {Array.from({ length: 4 }).map((_, idx) => (
                    <ProductCardSkeleton key={idx} />
                  ))}
                </div>
              ) : brandFragrances.length === 0 ? (
                <div className="bg-white border border-[#E6E2DA] rounded-[26px] py-14 px-6 text-center">
                  <p className="text-lg font-semibold text-[#151E38]">
                    Sin coincidencias con los filtros actuales
                  </p>
                  <p className="text-sm text-[#585D6E] mt-1.5">
                    Probá cambiar el género o el rango de precio para ver toda la colección de {selectedBrand.name}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setGenderFilter('Todos');
                      setPriceRange('all');
                      setAvailability('all');
                      setSortBy('featured');
                      triggerBrandGridSkeleton();
                    }}
                    className="mt-5 px-5 py-2.5 bg-[#202B50] text-white text-xs font-semibold rounded-full cursor-pointer"
                  >
                    Ver todas las de {selectedBrand.name}
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-9">
                  {brandFragrances.map((fragrance, idx) => (
                    <ProductCard
                      key={fragrance.id}
                      fragrance={fragrance}
                      quantityInCart={cartQuantities[fragrance.id] ?? 0}
                      isFavorite={favoriteIds.has(fragrance.id)}
                      onToggleFavorite={onToggleFavorite}
                      onAdd={onAddToCart}
                      onUpdateQuantity={onUpdateQuantity}
                      onSelect={(item) => onOpenFragrance(item, brandFragrances)}
                      animationIndex={idx}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    );
  }

  // Main «Nuestras marcas» Directory View: /marcas
  return (
    <section className="pt-6 pb-16 sm:pt-10 sm:pb-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {isLoading ? (
          <>
            <div className="bg-white border border-[#E6E2DA] rounded-[30px] sm:rounded-[36px] p-6 sm:p-10 mb-10 shadow-[0_20px_54px_-34px_rgba(21,30,56,0.14)]">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                <div className="max-w-2xl w-full space-y-3">
                  <div className="h-3 w-40 rounded-full skeleton-shimmer" />
                  <div className="h-10 sm:h-11 w-72 max-w-full rounded-xl skeleton-shimmer" />
                  <div className="h-4 w-96 max-w-full rounded-full skeleton-shimmer" />
                </div>

                <div className="inline-flex items-center gap-2 overflow-x-auto no-scrollbar max-w-full">
                  {Array.from({ length: 4 }).map((_, idx) => (
                    <div
                      key={idx}
                      className="h-9 w-24 rounded-full skeleton-shimmer shrink-0"
                    />
                  ))}
                </div>
              </div>

              <div className="mt-7 pt-6 border-t border-[#EFECE6] space-y-5">
                <div className="h-11 w-full max-w-md rounded-full skeleton-shimmer" />
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
                  <div className="h-8 w-16 rounded-full skeleton-shimmer shrink-0" />
                  {Array.from({ length: 14 }).map((_, idx) => (
                    <div
                      key={idx}
                      className="w-8 h-8 rounded-full skeleton-shimmer shrink-0"
                    />
                  ))}
                </div>
              </div>
            </div>

            <BrandDirectorySkeleton />
          </>
        ) : (
          <>
            {/* Editorial Directory Header */}
            <div className="bg-white border border-[#E6E2DA] rounded-[30px] sm:rounded-[36px] p-6 sm:p-10 mb-10 shadow-[0_20px_54px_-34px_rgba(21,30,56,0.14)]">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                <div className="max-w-2xl">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8D6F3F]">
                    Directorio de perfumería
                  </p>
                  <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-[-0.03em] text-[#151E38] mt-1.5 balance">
                    Nuestras marcas
                  </h1>
                  <p className="text-sm sm:text-[15px] text-[#585D6E] mt-2.5 leading-relaxed">
                    Descubre las casas de perfumería que forman parte de nuestra colección.
                  </p>
                </div>

                <div
                  role="tablist"
                  aria-label="Filtrar marcas por categoría"
                  className="inline-flex items-center gap-2 overflow-x-auto no-scrollbar max-w-full"
                >
                  {CATEGORIES.map((item) => {
                    const active = category === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => {
                          setCategory(item);
                          setActiveLetter('Todas');
                          triggerDirectorySkeleton();
                        }}
                        className={`px-4 py-2 text-xs sm:text-[13px] font-medium rounded-full border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-[#202B50] text-white border-[#202B50]'
                            : 'bg-[#FAF9F6] text-[#202B50] border-[#E2E0DC] hover:border-[#202B50]/45'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Search + Full A–Z Filter Bar */}
              <div className="mt-7 pt-6 border-t border-[#EFECE6] space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="relative flex-1 max-w-md">
                    <Search
                      className="w-4 h-4 text-[#6B7080] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={query}
                      onChange={(e) => {
                        setQuery(e.target.value);
                        setActiveLetter('Todas');
                      }}
                      placeholder="Buscar marca por nombre..."
                      aria-label="Buscar marca por nombre"
                      className="w-full h-11 pl-11 pr-9 bg-[#FAF9F6] border border-[#E2E0DC] rounded-full text-sm text-[#21263A] placeholder:text-[#6B7080]/80 focus:border-[#8D6F3F] focus:outline-none transition-colors"
                    />
                    {query && (
                      <button
                        type="button"
                        onClick={() => setQuery('')}
                        aria-label="Limpiar búsqueda"
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#6B7080] hover:text-[#202B50] rounded-full cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {(category !== 'Todas' || query.trim() || activeLetter !== 'Todas') && (
                    <button
                      type="button"
                      onClick={() => {
                        setCategory('Todas');
                        setQuery('');
                        setActiveLetter('Todas');
                        triggerDirectorySkeleton();
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8D6F3F] hover:text-[#725830] self-start sm:self-auto cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Limpiar filtros</span>
                    </button>
                  )}
                </div>

                <div
                  role="group"
                  aria-label="Filtro alfabético A-Z"
                  className="flex items-center gap-1 overflow-x-auto no-scrollbar pb-1"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setActiveLetter('Todas');
                      triggerDirectorySkeleton();
                    }}
                    className={`px-3 h-8 rounded-full text-xs font-semibold shrink-0 transition-colors cursor-pointer ${
                      activeLetter === 'Todas'
                        ? 'bg-[#202B50] text-white'
                        : 'text-[#585D6E] hover:bg-[#F2EFE9] hover:text-[#151E38]'
                    }`}
                  >
                    Todas
                  </button>
                  {FULL_ALPHABET.map((letter) => {
                    const enabled = lettersWithBrands.has(letter);
                    const selected = activeLetter === letter;
                    return (
                      <button
                        key={letter}
                        type="button"
                        disabled={!enabled}
                        onClick={() => {
                          setActiveLetter(letter);
                          triggerDirectorySkeleton();
                        }}
                        aria-pressed={selected}
                        className={`w-8 h-8 rounded-full text-xs font-semibold shrink-0 transition-colors ${
                          selected
                            ? 'bg-[#202B50] text-white cursor-pointer'
                            : enabled
                              ? 'text-[#202B50] hover:bg-[#F2EFE9] cursor-pointer'
                              : 'text-[#6B7080]/30 cursor-not-allowed'
                        }`}
                      >
                        {letter}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Alphabetically Grouped Brand Directory */}
            {isDirectoryLoading ? (
              <BrandDirectorySkeleton />
            ) : groupedBrands.length === 0 ? (
          <div className="bg-white border border-[#E6E2DA] rounded-[26px] py-16 px-6 text-center">
            <p className="text-xl font-semibold text-[#151E38]">
              No encontramos marcas que coincidan con tu búsqueda
            </p>
            <p className="text-sm text-[#585D6E] mt-2">
              Probá escribir otro nombre o restablecé los filtros para ver todo el directorio.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('Todas');
                setQuery('');
                setActiveLetter('Todas');
                triggerDirectorySkeleton();
              }}
              className="mt-5 px-5 py-2.5 bg-[#202B50] text-white text-xs font-semibold rounded-full hover:bg-[#151E38] transition-colors cursor-pointer"
            >
              Ver todas las marcas
            </button>
          </div>
        ) : (
          <div className="space-y-12">
            {groupedBrands.map(([letter, brands]) => (
              <section key={letter} aria-labelledby={`letra-${letter}`} className="space-y-5">
                <div className="flex items-center gap-4">
                  <h2
                    id={`letra-${letter}`}
                    className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#151E38]"
                  >
                    {letter}
                  </h2>
                  <div className="flex-1 h-px bg-[#E6E2DA]" aria-hidden="true" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {brands.map((brand, idx) => {
                    const count = brand.fragrances.length;
                    return (
                      <RevealOnScroll key={brand.slug} delayMs={idx * 45}>
                        <a
                          href={`/marcas/${brand.slug}`}
                          onClick={(e) => handleOpenBrand(brand.slug, e)}
                          className="group bg-white border border-[#E6E2DA] hover:border-[#C4AD80] rounded-[26px] p-5 h-full flex flex-col justify-between gap-4 transition-[transform,border-color,box-shadow] duration-250 hover:-translate-y-0.5 hover:shadow-[0_18px_38px_-24px_rgba(21,30,56,0.2)]"
                        >
                          {/* Neutral logo stage preserving original proportions */}
                          <div className="w-full h-24 rounded-2xl bg-[#FAF9F6] border border-[#F0EDE6] flex items-center justify-center px-4">
                            <BrandLogoMark brand={brand} size="card" />
                          </div>

                          <div className="space-y-1.5 flex-1">
                            <div className="flex items-center justify-between gap-2 text-[11px]">
                              <span className="font-semibold text-[#8D6F3F]">
                                {brand.category}
                              </span>
                              <span className="text-[#6B7080] truncate">{brand.origin}</span>
                            </div>
                            <h3 className="text-[17px] font-semibold tracking-[-0.015em] text-[#151E38] group-hover:text-[#8D6F3F] transition-colors truncate">
                              {brand.name}
                            </h3>
                            <p className="text-xs text-[#585D6E] tabular-nums">
                              {count} {count === 1 ? 'fragancia disponible' : 'fragancias disponibles'}
                            </p>
                          </div>

                          <div className="pt-3.5 border-t border-[#F0EDE6] flex items-center justify-between gap-3">
                            <div className="flex items-center -space-x-2">
                              {brand.previewImages.map((imgUrl, i) => (
                                <BrandPreviewThumb
                                  key={`${brand.slug}-img-${i}`}
                                  src={imgUrl}
                                />
                              ))}
                            </div>

                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#202B50] group-hover:text-[#8D6F3F] transition-colors whitespace-nowrap">
                              <span>Explorar</span>
                              <ArrowRight
                                className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                                aria-hidden="true"
                              />
                            </span>
                          </div>
                        </a>
                      </RevealOnScroll>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}
          </>
        )}
      </div>
    </section>
  );
}
