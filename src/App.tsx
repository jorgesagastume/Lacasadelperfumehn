import { useEffect, useMemo, useRef, useState } from 'react';
import { BrandsPage } from './components/BrandsPage';
import { CatalogSection, type CategoryFilter, type RequestedCatalogFilter } from './components/CatalogSection';
import { CollectionsShowcase } from './components/CollectionsShowcase';
import { EditorialHero } from './components/EditorialHero';
import { FloatingContact } from './components/FloatingContact';
import { Footer } from './components/Footer';
import { Header, type AppPage } from './components/Header';
import { HowToOrder } from './components/HowToOrder';
import { OrderDrawer, type CartEntry } from './components/OrderDrawer';
import { ProductModal } from './components/ProductModal';
import { ScentFinder } from './components/ScentFinder';
import { Toast } from './components/Toast';
import { BRAND_DIRECTORY } from './data/brands';
import { FRAGRANCES, type Fragrance } from './data/fragrances';
import { applyDynamicSeo } from './utils/seo';

function parseRouteFromLocation(): { page: AppPage; brandSlug: string | null } {
  const path = window.location.pathname.replace(/\/+$/, '');
  if (path === '/marcas') return { page: 'brands', brandSlug: null };
  if (path.startsWith('/marcas/')) {
    const slug = decodeURIComponent(path.slice('/marcas/'.length)).trim();
    return { page: 'brands', brandSlug: slug || null };
  }
  // Gracefully support legacy hash URLs
  const rawHash = window.location.hash.replace(/^#/, '');
  if (rawHash === 'marcas') return { page: 'brands', brandSlug: null };
  if (rawHash.startsWith('marcas/')) {
    const slug = decodeURIComponent(rawHash.slice('marcas/'.length)).trim();
    return { page: 'brands', brandSlug: slug || null };
  }
  return { page: 'home', brandSlug: null };
}

const CART_STORAGE_KEY = 'lcdp_order_cart_v1';
const FAVS_STORAGE_KEY = 'lcdp_favorites_v1';

type StoredCart = Record<string, number>;

function loadInitialCart(): StoredCart {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return {};
    const validIds = new Set(FRAGRANCES.map((f) => f.id));
    const cleaned: StoredCart = {};
    for (const [id, qty] of Object.entries(parsed as Record<string, unknown>)) {
      if (validIds.has(id) && typeof qty === 'number' && qty > 0 && Number.isFinite(qty)) {
        cleaned[id] = Math.floor(qty);
      }
    }
    return cleaned;
  } catch {
    return {};
  }
}

function loadInitialFavorites(): string[] {
  try {
    const raw = window.localStorage.getItem(FAVS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    const validIds = new Set(FRAGRANCES.map((f) => f.id));
    return parsed.filter((id): id is string => typeof id === 'string' && validIds.has(id));
  } catch {
    return [];
  }
}

export default function App() {
  const [cartQuantities, setCartQuantities] = useState<StoredCart>(loadInitialCart);
  const [favoriteList, setFavoriteList] = useState<string[]>(loadInitialFavorites);
  const [route, setRoute] = useState<{ page: AppPage; brandSlug: string | null }>(
    parseRouteFromLocation
  );
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedFragrance, setSelectedFragrance] = useState<Fragrance | null>(null);
  const [browseList, setBrowseList] = useState<Fragrance[]>(FRAGRANCES);
  const [requestedFilter, setRequestedFilter] = useState<RequestedCatalogFilter | null>(
    null
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsInitialLoading(false), 450);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const syncRoute = () => setRoute(parseRouteFromLocation());
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  // Dynamic SEO metadata + Schema.org JSON-LD per route and brand
  useEffect(() => {
    if (route.page === 'brands') {
      if (route.brandSlug) {
        const brand = BRAND_DIRECTORY.find((b) => b.slug === route.brandSlug);
        if (brand) {
          const count = brand.fragrances.length;
          applyDynamicSeo({
            title: `${brand.name} · Perfumes originales | La Casa del Perfume`,
            description: `Explorá ${count} ${count === 1 ? 'fragancia original' : 'fragancias originales'} de ${brand.name} (${brand.category}) en Honduras. Precios en lempiras y pedidos directos por WhatsApp.`,
            jsonLd: {
              '@context': 'https://schema.org',
              '@type': 'Brand',
              name: brand.name,
              description: brand.tagline,
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: `Perfumes ${brand.name}`,
                numberOfItems: count,
              },
            },
          });
          return;
        }
      }
      applyDynamicSeo({
        title: 'Nuestras marcas · La Casa del Perfume Honduras',
        description: `Descubre las ${BRAND_DIRECTORY.length} casas de perfumería de nuestra colección con fragancias originales árabes, de diseñador y de nicho en Honduras.`,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Nuestras marcas · La Casa del Perfume',
          description:
            'Directorio oficial de marcas y casas de perfumería disponibles en La Casa del Perfume Honduras.',
          numberOfItems: BRAND_DIRECTORY.length,
        },
      });
      return;
    }

    applyDynamicSeo({
      title: 'La Casa del Perfume · Perfumería Selecta en Honduras',
      description:
        'Fragancias árabes, de diseñador y de nicho en Honduras. Precios en lempiras, envíos a todo el país y pedidos directos por WhatsApp e Instagram.',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Store',
        name: 'La Casa del Perfume',
        description:
          'Perfumería selecta en Honduras con fragancias árabes, de diseñador y de nicho originales.',
        areaServed: 'HN',
        currenciesAccepted: 'HNL',
      },
    });
  }, [route]);

  const favoriteIds = useMemo(() => new Set(favoriteList), [favoriteList]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartQuantities));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartQuantities]);

  useEffect(() => {
    try {
      window.localStorage.setItem(FAVS_STORAGE_KEY, JSON.stringify(favoriteList));
    } catch {
      // Ignore storage quota errors
    }
  }, [favoriteList]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const cartEntries: CartEntry[] = useMemo(() => {
    return FRAGRANCES.filter((f) => (cartQuantities[f.id] ?? 0) > 0).map((fragrance) => ({
      fragrance,
      quantity: cartQuantities[fragrance.id],
    }));
  }, [cartQuantities]);

  const totalItems = useMemo(
    () => Object.values(cartQuantities).reduce((sum, n) => sum + n, 0),
    [cartQuantities]
  );

  const handleToggleFavorite = (id: string) => {
    setFavoriteList((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      showToast(exists ? 'Quitado de favoritos' : 'Guardado en favoritos');
      return next;
    });
  };

  const navigateTo = (page: AppPage, sectionId?: string) => {
    if (page === 'brands') {
      setRoute({ page: 'brands', brandSlug: null });
      window.history.pushState(null, '', '/marcas');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const wasOnBrands = route.page === 'brands';
    setRoute({ page: 'home', brandSlug: null });
    window.history.pushState(null, '', sectionId && sectionId !== 'inicio' ? `/#${sectionId}` : '/');

    const scrollTarget = () => {
      if (!sectionId || sectionId === 'inicio') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    if (wasOnBrands) {
      window.setTimeout(scrollTarget, 60);
    } else {
      scrollTarget();
    }
  };

  const handleSelectBrand = (slug: string | null) => {
    setRoute({ page: 'brands', brandSlug: slug });
    window.history.pushState(null, '', slug ? `/marcas/${slug}` : '/marcas');
  };

  const handleQuickExplore = (filter: { category?: CategoryFilter; query?: string }) => {
    setRequestedFilter({ ...filter, nonce: Date.now() });
    if (route.page === 'brands') {
      setRoute({ page: 'home', brandSlug: null });
      window.history.pushState(null, '', '/#catalogo');
      window.setTimeout(() => {
        const el = document.getElementById('catalogo');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
      return;
    }
    const el = document.getElementById('catalogo');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleAddMultiple = (fragrance: Fragrance, quantity = 1) => {
    setCartQuantities((prev) => ({
      ...prev,
      [fragrance.id]: (prev[fragrance.id] ?? 0) + quantity,
    }));
    showToast(
      quantity > 1
        ? `${quantity}× ${fragrance.fullTitle} agregado`
        : `${fragrance.fullTitle} agregado`
    );
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartQuantities((prev) => {
      const nextQty = (prev[id] ?? 0) + delta;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: nextQty };
    });
  };

  const handleRemoveItem = (id: string) => {
    setCartQuantities((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  };

  const handleClearCart = () => {
    setCartQuantities({});
    showToast('Pedido vaciado');
  };

  const handleSelectFragrance = (fragrance: Fragrance, orderedList: Fragrance[]) => {
    setBrowseList(orderedList.length > 0 ? orderedList : FRAGRANCES);
    setSelectedFragrance(fragrance);
  };

  const selectedIndex = selectedFragrance
    ? browseList.findIndex((item) => item.id === selectedFragrance.id)
    : -1;

  const handlePrevFragrance =
    selectedIndex >= 0 && browseList.length > 1
      ? () => {
          const prevIdx = (selectedIndex - 1 + browseList.length) % browseList.length;
          setSelectedFragrance(browseList[prevIdx]);
        }
      : undefined;

  const handleNextFragrance =
    selectedIndex >= 0 && browseList.length > 1
      ? () => {
          const nextIdx = (selectedIndex + 1) % browseList.length;
          setSelectedFragrance(browseList[nextIdx]);
        }
      : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#21263A]">
      <Header
        activePage={route.page}
        cartCount={totalItems}
        favoritesCount={favoriteList.length}
        onNavigate={navigateTo}
        onOpenCart={() => setDrawerOpen(true)}
        onOpenFavorites={() => handleQuickExplore({ category: 'Favoritos' })}
        isLoading={isInitialLoading}
      />

      <main className="flex-1">
        {route.page === 'brands' ? (
          <BrandsPage
            selectedBrandSlug={route.brandSlug}
            onSelectBrand={handleSelectBrand}
            cartQuantities={cartQuantities}
            favoriteIds={favoriteIds}
            onToggleFavorite={handleToggleFavorite}
            onAddToCart={(f) => handleAddMultiple(f, 1)}
            onUpdateQuantity={handleUpdateQuantity}
            onOpenFragrance={handleSelectFragrance}
            isLoading={isInitialLoading}
          />
        ) : (
          <>
            <EditorialHero isLoading={isInitialLoading} />
            <CollectionsShowcase
              onSelectCategory={handleQuickExplore}
              onOpenBrands={() => navigateTo('brands')}
              isLoading={isInitialLoading}
            />
            <ScentFinder
              cartQuantities={cartQuantities}
              favoriteIds={favoriteIds}
              onToggleFavorite={handleToggleFavorite}
              onAddToCart={(f) => handleAddMultiple(f, 1)}
              onUpdateQuantity={handleUpdateQuantity}
              onOpenDetails={handleSelectFragrance}
              onExploreMore={handleQuickExplore}
              isLoading={isInitialLoading}
            />
            <CatalogSection
              cartQuantities={cartQuantities}
              favoriteIds={favoriteIds}
              requestedFilter={requestedFilter}
              onToggleFavorite={handleToggleFavorite}
              onAddToCart={(f) => handleAddMultiple(f, 1)}
              onUpdateQuantity={handleUpdateQuantity}
              onSelectFragrance={handleSelectFragrance}
              isLoading={isInitialLoading}
            />
            <HowToOrder isLoading={isInitialLoading} />
          </>
        )}
      </main>

      <Footer onNavigate={navigateTo} isLoading={isInitialLoading} />

      <FloatingContact />

      <Toast
        message={toastMessage}
        onOpenCart={() => {
          setToastMessage(null);
          setDrawerOpen(true);
        }}
        onDismiss={() => setToastMessage(null)}
      />

      <ProductModal
        fragrance={selectedFragrance}
        onClose={() => setSelectedFragrance(null)}
        onAddMultiple={handleAddMultiple}
        isFavorite={selectedFragrance ? favoriteIds.has(selectedFragrance.id) : false}
        onToggleFavorite={handleToggleFavorite}
        onPrev={handlePrevFragrance}
        onNext={handleNextFragrance}
      />

      <OrderDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        items={cartEntries}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
