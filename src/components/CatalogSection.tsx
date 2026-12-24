import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import {
  ALL_BRANDS,
  FRAGRANCES,
  PRICE_RANGES,
  type Fragrance,
  type FragranceCategory,
  type FragranceGender,
  type PriceRangeId,
  type SortOption,
} from '../data/fragrances';
import { ProductCard } from './ProductCard';
import { ProductCardSkeleton } from './Skeleton';

export type CategoryFilter = 'Todos' | FragranceCategory | 'Favoritos';

const BASE_CATEGORIES: CategoryFilter[] = ['Todos', 'Árabes', 'Diseñador', 'Nicho'];
const GENDERS: Array<'Todos' | FragranceGender> = ['Todos', 'Hombre', 'Mujer', 'Unisex'];
const QUICK_NOTES = ['Vainilla', 'Bergamota', 'Rosa', 'Oud', 'Café', 'Caramelo'];
const PAGE_SIZE = 24;

export interface RequestedCatalogFilter {
  category?: CategoryFilter;
  query?: string;
  nonce: number;
}

interface CatalogSectionProps {
  cartQuantities: Record<string, number>;
  favoriteIds: Set<string>;
  requestedFilter?: RequestedCatalogFilter | null;
  onToggleFavorite: (id: string) => void;
  onAddToCart: (fragrance: Fragrance) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onSelectFragrance: (fragrance: Fragrance, orderedList: Fragrance[]) => void;
  isLoading?: boolean;
}

function getPageItems(current: number, total: number): Array<number | 'ellipsis'> {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const items: Array<number | 'ellipsis'> = [1];
  const left = Math.max(2, current - 1);
  const right = Math.min(total - 1, current + 1);

  if (left > 2) items.push('ellipsis');
  for (let p = left; p <= right; p++) items.push(p);
  if (right < total - 1) items.push('ellipsis');

  items.push(total);
  return items;
}

export function CatalogSection({
  cartQuantities,
  favoriteIds,
  requestedFilter,
  onToggleFavorite,
  onAddToCart,
  onUpdateQuantity,
  onSelectFragrance,
  isLoading = false,
}: CatalogSectionProps) {
  const [category, setCategory] = useState<CategoryFilter>('Todos');
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const [brand, setBrand] = useState<string>('all');
  const [gender, setGender] = useState<'Todos' | FragranceGender>('Todos');
  const [priceRange, setPriceRange] = useState<PriceRangeId>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [isGridLoading, setIsGridLoading] = useState(true);
  const gridTimerRef = useRef<number | null>(null);

  const triggerGridSkeleton = (durationMs = 160) => {
    setIsGridLoading(true);
    if (gridTimerRef.current !== null) {
      window.clearTimeout(gridTimerRef.current);
    }
    gridTimerRef.current = window.setTimeout(() => {
      setIsGridLoading(false);
    }, durationMs);
  };

  useEffect(() => {
    gridTimerRef.current = window.setTimeout(() => {
      setIsGridLoading(false);
    }, 220);
    return () => {
      if (gridTimerRef.current !== null) {
        window.clearTimeout(gridTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!requestedFilter) return;
    if (requestedFilter.category !== undefined) {
      setCategory(requestedFilter.category);
    } else {
      setCategory('Todos');
    }
    if (requestedFilter.query !== undefined) {
      setQuery(requestedFilter.query);
    } else {
      setQuery('');
    }
    setBrand('all');
    setGender('Todos');
    setPriceRange('all');
    setSortBy('featured');
    setPage(1);
    triggerGridSkeleton();
  }, [requestedFilter]);

  const categories: CategoryFilter[] =
    favoriteIds.size > 0 || category === 'Favoritos'
      ? [...BASE_CATEGORIES, 'Favoritos']
      : BASE_CATEGORIES;

  const filtered = useMemo(() => {
    const trimmed = deferredQuery.trim().toLowerCase();
    const selectedRange = PRICE_RANGES.find((r) => r.id === priceRange) ?? PRICE_RANGES[0];

    const list = FRAGRANCES.filter((item) => {
      if (category === 'Favoritos') {
        if (!favoriteIds.has(item.id)) return false;
      } else if (category !== 'Todos' && item.category !== category) {
        return false;
      }
      if (brand !== 'all' && item.brand !== brand) return false;
      if (gender !== 'Todos' && item.gender !== gender) return false;
      if (item.price < selectedRange.min || item.price > selectedRange.max) return false;
      if (trimmed) {
        const haystack = [
          item.fullTitle,
          item.brand,
          item.name,
          item.category,
          item.family ?? '',
          item.description,
          item.fullDescription ?? '',
          item.notes?.top ?? '',
          item.notes?.heart ?? '',
          item.notes?.base ?? '',
          item.gender,
          item.concentration,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(trimmed)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name-asc') {
      sorted.sort((a, b) => a.fullTitle.localeCompare(b.fullTitle, 'es'));
    } else {
      sorted.sort((a, b) => a.featuredOrder - b.featuredOrder);
    }
    return sorted;
  }, [category, favoriteIds, deferredQuery, brand, gender, priceRange, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const visibleItems = filtered.slice(startIndex, startIndex + PAGE_SIZE);
  const pageItems = useMemo(
    () => getPageItems(safePage, totalPages),
    [safePage, totalPages]
  );

  const hasSecondaryFilters =
    brand !== 'all' ||
    gender !== 'Todos' ||
    priceRange !== 'all' ||
    sortBy !== 'featured';

  const activeChips: Array<{ key: string; label: string; onClear: () => void }> = [];
  if (category !== 'Todos') {
    activeChips.push({
      key: 'cat',
      label: category,
      onClear: () => {
        setCategory('Todos');
        setPage(1);
        triggerGridSkeleton();
      },
    });
  }
  if (query.trim()) {
    activeChips.push({
      key: 'q',
      label: `“${query.trim()}”`,
      onClear: () => {
        setQuery('');
        setPage(1);
      },
    });
  }
  if (brand !== 'all') {
    activeChips.push({
      key: 'brand',
      label: brand,
      onClear: () => {
        setBrand('all');
        setPage(1);
        triggerGridSkeleton();
      },
    });
  }
  if (gender !== 'Todos') {
    activeChips.push({
      key: 'gender',
      label: gender,
      onClear: () => {
        setGender('Todos');
        setPage(1);
        triggerGridSkeleton();
      },
    });
  }
  if (priceRange !== 'all') {
    const label = PRICE_RANGES.find((r) => r.id === priceRange)?.label ?? priceRange;
    activeChips.push({
      key: 'price',
      label,
      onClear: () => {
        setPriceRange('all');
        setPage(1);
        triggerGridSkeleton();
      },
    });
  }

  const hasActiveFilters = activeChips.length > 0 || sortBy !== 'featured';

  const resetFilters = () => {
    setCategory('Todos');
    setQuery('');
    setBrand('all');
    setGender('Todos');
    setPriceRange('all');
    setSortBy('featured');
    setPage(1);
    triggerGridSkeleton();
  };

  const handleCategoryChange = (next: CategoryFilter) => {
    setCategory(next);
    setPage(1);
    triggerGridSkeleton();
  };

  const handlePageChange = (nextPage: number) => {
    setPage(nextPage);
    triggerGridSkeleton();
    const el = document.getElementById('catalogo');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const gridKey = `${category}-${deferredQuery}-${brand}-${gender}-${priceRange}-${sortBy}-${safePage}`;

  if (isLoading) {
    return (
      <section
        id="catalogo"
        aria-label="Cargando catálogo de fragancias"
        className="scroll-mt-20 py-10 sm:py-14 lg:py-16 border-t border-[#E6E2DA]"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-7 border-b border-[#E6E2DA]">
            <div className="space-y-2.5 min-w-0 flex-1">
              <div className="h-3 w-32 max-w-full rounded-full skeleton-shimmer" />
              <div className="h-9 sm:h-10 w-72 max-w-full rounded-xl skeleton-shimmer" />
              <div className="h-4 w-80 max-w-full rounded-full skeleton-shimmer" />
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

          <div className="pt-6 pb-4 space-y-3">
            <div className="h-11 w-full rounded-full skeleton-shimmer" />
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-6 w-16 rounded-full skeleton-shimmer shrink-0"
                />
              ))}
            </div>
            <div className="hidden md:grid grid-cols-4 gap-3 pt-1">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div key={idx} className="h-11 rounded-full skeleton-shimmer" />
              ))}
            </div>
          </div>

          <div className="pb-6">
            <div className="h-3.5 w-80 max-w-full rounded-full skeleton-shimmer" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-9">
            {Array.from({ length: 8 }).map((_, idx) => (
              <ProductCardSkeleton key={idx} />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="catalogo"
      className="scroll-mt-20 py-10 sm:py-14 lg:py-16 border-t border-[#E6E2DA]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-7 border-b border-[#E6E2DA]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8D6F3F]">
              Nuestras colecciones
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#151E38] tracking-[-0.025em] mt-1.5 balance">
              Elegí tu próximo favorito
            </h2>
            <p className="text-sm text-[#585D6E] mt-2">
              Buscá por marca, fragancia o notas aromáticas.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar por colección"
            className="inline-flex items-center gap-2 overflow-x-auto no-scrollbar max-w-full"
          >
            {categories.map((item) => {
              const active = category === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleCategoryChange(item)}
                  className={`px-4 py-2 text-xs sm:text-[13px] font-medium rounded-full border transition-[background-color,color,border-color] duration-150 whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5 ${
                    active
                      ? 'bg-[#202B50] text-white border-[#202B50]'
                      : 'bg-white text-[#202B50] border-[#E2E0DC] hover:border-[#202B50]/45'
                  }`}
                >
                  {item === 'Favoritos' && (
                    <span
                      aria-hidden="true"
                      className={active ? 'text-[#F3B0BE]' : 'text-[#B84C65]'}
                    >
                      ♥
                    </span>
                  )}
                  <span>{item}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Search + Filter Controls */}
        <div className="pt-6 pb-4 space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="flex-1 relative">
              <Search
                className="w-4 h-4 text-[#6B7080] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Buscar perfume, marca o nota (vainilla, café, rosa, oud...)"
                aria-label="Buscar perfume, marca o nota aromática"
                className="w-full h-11 pl-11 pr-9 bg-white border border-[#E2E0DC] rounded-full text-sm text-[#21263A] placeholder:text-[#6B7080]/80 focus:border-[#8D6F3F] focus:outline-none transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setPage(1);
                  }}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#6B7080] hover:text-[#202B50] rounded-full cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              aria-expanded={mobileFiltersOpen}
              className={`md:hidden h-11 px-4 inline-flex items-center gap-2 rounded-full border text-xs font-medium shrink-0 cursor-pointer transition-colors ${
                mobileFiltersOpen || hasSecondaryFilters
                  ? 'bg-[#202B50] text-white border-[#202B50]'
                  : 'bg-white text-[#202B50] border-[#E2E0DC]'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Filtros</span>
            </button>
          </div>

          {/* Quick Olfactory Note Filter Chips */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
            <span className="text-[11px] text-[#6B7080] shrink-0">Notas:</span>
            {QUICK_NOTES.map((note) => {
              const isSelected = query.trim().toLowerCase() === note.toLowerCase();
              return (
                <button
                  key={note}
                  type="button"
                  onClick={() => {
                    setQuery(isSelected ? '' : note.toLowerCase());
                    setPage(1);
                  }}
                  className={`px-3 py-1 text-[11px] font-medium rounded-full border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#202B50] text-white border-[#202B50]'
                      : 'bg-white text-[#585D6E] border-[#E6E2DA] hover:border-[#202B50]/40 hover:text-[#202B50]'
                  }`}
                >
                  {note}
                </button>
              );
            })}
          </div>

          <div
            className={`${
              mobileFiltersOpen ? 'grid' : 'hidden'
            } md:grid grid-cols-2 md:grid-cols-4 gap-3 pt-1`}
          >
            <select
              value={brand}
              onChange={(e) => {
                setBrand(e.target.value);
                setPage(1);
                triggerGridSkeleton();
              }}
              aria-label="Filtrar por marca"
              className="w-full h-11 px-4 bg-white border border-[#E2E0DC] rounded-full text-xs sm:text-sm text-[#21263A] focus:border-[#8D6F3F] focus:outline-none cursor-pointer"
            >
              <option value="all">Todas las marcas</option>
              {ALL_BRANDS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>

            <select
              value={gender}
              onChange={(e) => {
                setGender(e.target.value as 'Todos' | FragranceGender);
                setPage(1);
                triggerGridSkeleton();
              }}
              aria-label="Filtrar por género"
              className="w-full h-11 px-4 bg-white border border-[#E2E0DC] rounded-full text-xs sm:text-sm text-[#21263A] focus:border-[#8D6F3F] focus:outline-none cursor-pointer"
            >
              {GENDERS.map((g) => (
                <option key={g} value={g}>
                  {g === 'Todos' ? 'Todos los géneros' : g}
                </option>
              ))}
            </select>

            <select
              value={priceRange}
              onChange={(e) => {
                setPriceRange(e.target.value as PriceRangeId);
                setPage(1);
                triggerGridSkeleton();
              }}
              aria-label="Filtrar por precio"
              className="w-full h-11 px-4 bg-white border border-[#E2E0DC] rounded-full text-xs sm:text-sm text-[#21263A] focus:border-[#8D6F3F] focus:outline-none cursor-pointer"
            >
              {PRICE_RANGES.map((range) => (
                <option key={range.id} value={range.id}>
                  {range.label}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value as SortOption);
                setPage(1);
                triggerGridSkeleton();
              }}
              aria-label="Ordenar fragancias"
              className="w-full h-11 px-4 bg-white border border-[#E2E0DC] rounded-full text-xs sm:text-sm text-[#21263A] focus:border-[#8D6F3F] focus:outline-none cursor-pointer"
            >
              <option value="featured">Destacados</option>
              <option value="price-asc">Precio: menor a mayor</option>
              <option value="price-desc">Precio: mayor a menor</option>
              <option value="name-asc">Nombre: A–Z</option>
            </select>
          </div>
        </div>

        {activeChips.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pb-4 animate-[carouselFadeIn_180ms_ease-out]">
            {activeChips.map((chip) => (
              <button
                key={chip.key}
                type="button"
                onClick={chip.onClear}
                className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#EFECE5] hover:bg-[#E2DDD2] text-[#202B50] text-xs font-medium rounded-full transition-colors cursor-pointer"
              >
                <span>{chip.label}</span>
                <X className="w-3 h-3 opacity-70" aria-hidden="true" />
              </button>
            ))}
          </div>
        )}

        {/* Subtle helpful hint instead of numeric counter */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 text-xs text-[#585D6E]">
          {isGridLoading ? (
            <div className="h-3.5 w-72 max-w-full rounded-full skeleton-shimmer" />
          ) : (
            <p>
              {filtered.length === 0
                ? category === 'Favoritos'
                  ? 'Todavía no guardaste favoritos'
                  : 'Sin coincidencias con tu búsqueda actual'
                : category === 'Favoritos'
                  ? 'Tus perfumes guardados para comparar y pedir cuando querás'
                  : 'Tocá cualquier fragancia para conocer sus notas y pedirla por WhatsApp'}
            </p>
          )}

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-[#8D6F3F] hover:text-[#725830] font-medium cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Limpiar filtros</span>
            </button>
          )}
        </div>

        {/* Dynamic Staggered 4-Column Product Grid (24 items per page -> 19 pages) */}
        {isGridLoading ? (
          <div
            aria-label="Cargando fragancias"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-9"
          >
            {Array.from({ length: 8 }).map((_, idx) => (
              <ProductCardSkeleton key={idx} />
            ))}
          </div>
        ) : visibleItems.length === 0 ? (
          <div className="border border-[#E2E0DC] bg-white rounded-3xl py-16 px-6 text-center">
            <p className="text-2xl font-semibold tracking-[-0.02em] text-[#151E38]">
              {category === 'Favoritos'
                ? 'Tu lista de favoritos está vacía'
                : 'No encontramos fragancias con ese filtro'}
            </p>
            <p className="text-sm text-[#585D6E] mt-2 max-w-md mx-auto">
              {category === 'Favoritos'
                ? 'Tocá el ícono de corazón en cualquier perfume para guardarlo y comparar fácilmente.'
                : 'Probá limpiar los filtros o escribinos por WhatsApp si buscás un perfume en específico.'}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 inline-flex items-center gap-2 px-6 py-2.5 bg-[#202B50] text-white text-xs font-medium rounded-full hover:bg-[#151E38] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Ver toda la colección</span>
            </button>
          </div>
        ) : (
          <div
            key={gridKey}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-9"
          >
            {visibleItems.map((fragrance, idx) => (
              <ProductCard
                key={fragrance.id}
                fragrance={fragrance}
                quantityInCart={cartQuantities[fragrance.id] ?? 0}
                isFavorite={favoriteIds.has(fragrance.id)}
                onToggleFavorite={onToggleFavorite}
                onAdd={onAddToCart}
                onUpdateQuantity={onUpdateQuantity}
                onSelect={(item) => onSelectFragrance(item, filtered)}
                animationIndex={idx}
              />
            ))}
          </div>
        )}

        {/* Smart Windowed 19-Page Pagination */}
        {totalPages > 1 && (
          <nav
            aria-label="Paginación del catálogo"
            className="mt-14 pt-8 border-t border-[#E6E2DA] flex items-center justify-center gap-4"
          >
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => handlePageChange(Math.max(1, safePage - 1))}
                disabled={safePage === 1}
                className="inline-flex items-center gap-1 h-9 px-3.5 text-xs font-medium border border-[#E2E0DC] bg-white text-[#202B50] rounded-full hover:border-[#202B50]/45 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Anterior</span>
              </button>

              <div className="flex items-center gap-1 px-1">
                {pageItems.map((entry, idx) =>
                  entry === 'ellipsis' ? (
                    <span
                      key={`e-${idx}`}
                      aria-hidden="true"
                      className="w-7 text-center text-xs text-[#6B7080]"
                    >
                      …
                    </span>
                  ) : (
                    <button
                      key={entry}
                      type="button"
                      onClick={() => handlePageChange(entry)}
                      aria-current={entry === safePage ? 'page' : undefined}
                      className={`min-w-[36px] h-9 px-2 text-xs font-semibold tabular-nums rounded-full transition-colors cursor-pointer ${
                        entry === safePage
                          ? 'bg-[#202B50] text-white'
                          : 'text-[#585D6E] hover:bg-[#EFECE5] hover:text-[#151E38]'
                      }`}
                    >
                      {entry}
                    </button>
                  )
                )}
              </div>

              <button
                type="button"
                onClick={() => handlePageChange(Math.min(totalPages, safePage + 1))}
                disabled={safePage === totalPages}
                className="inline-flex items-center gap-1 h-9 px-3.5 text-xs font-medium border border-[#E2E0DC] bg-white text-[#202B50] rounded-full hover:border-[#202B50]/45 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <span>Siguiente</span>
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </nav>
        )}
      </div>
    </section>
  );
}
