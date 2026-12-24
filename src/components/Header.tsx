import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { buildWhatsAppGeneralUrl, STORE_CONTACT } from '../config/contact';
import { BRAND_LOGO_NAVY_URL } from '../data/fragrances';
import { InstagramIcon, WhatsAppIcon } from './Icons';

export type AppPage = 'home' | 'brands';

interface HeaderProps {
  activePage: AppPage;
  cartCount: number;
  favoritesCount: number;
  isLoading?: boolean;
  onNavigate: (page: AppPage, sectionId?: string) => void;
  onOpenCart: () => void;
  onOpenFavorites: () => void;
}

const NAV_ITEMS: Array<{ label: string; page: AppPage; sectionId?: string }> = [
  { label: 'Inicio', page: 'home', sectionId: 'inicio' },
  { label: 'Catálogo', page: 'home', sectionId: 'catalogo' },
  { label: 'Marcas', page: 'brands' },
  { label: 'Cómo pedir', page: 'home', sectionId: 'como-pedir' },
  { label: 'Contacto', page: 'home', sectionId: 'contacto' },
];

export function Header({
  activePage,
  cartCount,
  favoritesCount,
  isLoading = false,
  onNavigate,
  onOpenCart,
  onOpenFavorites,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [bumpKey, setBumpKey] = useState(0);
  const [logoLoaded, setLogoLoaded] = useState(false);
  const logoRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (logoRef.current?.complete && logoRef.current.naturalWidth > 0) {
      setLogoLoaded(true);
    }
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (cartCount > 0) setBumpKey((k) => k + 1);
  }, [cartCount]);

  return (
    <div className="sticky top-0 z-40 bg-gradient-to-b from-[#FAF9F6] via-[#FAF9F6]/94 to-[#FAF9F6]/75 backdrop-blur-md pb-2">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-3">
        <header
          className={`relative overflow-visible rounded-full px-4 sm:px-6 h-[68px] sm:h-[76px] flex items-center justify-between gap-6 border transition-[background-color,box-shadow,border-color] duration-250 ${
            scrolled
              ? 'bg-white/98 border-[#DDD7CB] shadow-[0_14px_34px_-18px_rgba(21,30,56,0.28)]'
              : 'bg-white/94 border-[#E6E2DA] shadow-[0_8px_24px_-18px_rgba(21,30,56,0.16)]'
          }`}
        >
          <button
            type="button"
            onClick={() => onNavigate('home', 'inicio')}
            aria-label="La Casa del Perfume — Inicio"
            className="relative inline-flex items-center shrink-0 py-1 cursor-pointer"
          >
            {(isLoading || !logoLoaded) && (
              <div
                aria-hidden="true"
                className="w-32 sm:w-36 h-10 sm:h-11 rounded-full skeleton-shimmer"
              />
            )}
            <img
              ref={logoRef}
              src={BRAND_LOGO_NAVY_URL}
              alt="La Casa del Perfume"
              onLoad={() => setLogoLoaded(true)}
              className={`h-[54px] sm:h-[62px] w-auto object-contain block transition-opacity duration-300 ${
                !isLoading && logoLoaded
                  ? 'opacity-100'
                  : 'opacity-0 absolute pointer-events-none'
              }`}
            />
          </button>

          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-7 lg:gap-8 text-[13px] font-medium text-[#585D6E]"
          >
            {isLoading
              ? Array.from({ length: 5 }).map((_, idx) => (
                  <div
                    key={idx}
                    aria-hidden="true"
                    className="h-3.5 w-16 rounded-full skeleton-shimmer"
                  />
                ))
              : NAV_ITEMS.map((item) => {
                  const isCurrent = item.page === 'brands' && activePage === 'brands';
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => onNavigate(item.page, item.sectionId)}
                      aria-current={isCurrent ? 'page' : undefined}
                      className={`relative py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:bg-[#C4AD80] after:transition-all after:duration-200 ${
                        isCurrent
                          ? 'text-[#151E38] font-semibold after:w-full'
                          : 'hover:text-[#202B50] after:w-0 hover:after:w-full'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {isLoading ? (
              <>
                {favoritesCount > 0 && (
                  <div
                    aria-hidden="true"
                    className="hidden sm:block w-12 h-9 rounded-full skeleton-shimmer shrink-0"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="w-10 h-10 rounded-full skeleton-shimmer shrink-0"
                />
                <div
                  aria-hidden="true"
                  className="md:hidden w-9 h-9 rounded-full skeleton-shimmer shrink-0"
                />
              </>
            ) : (
              <>
                {favoritesCount > 0 && (
                  <button
                    type="button"
                    onClick={onOpenFavorites}
                    aria-label={`Ver favoritos (${favoritesCount})`}
                    className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3 text-xs font-medium text-[#202B50] border border-[#E6E2DA] hover:border-[#C4AD80] bg-[#FAF9F6] rounded-full transition-colors cursor-pointer tabular-nums"
                  >
                    <span aria-hidden="true" className="text-[#B84C65] text-sm leading-none">
                      ♥
                    </span>
                    <span>{favoritesCount}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={onOpenCart}
                  aria-label={`Abrir mi pedido (${cartCount} fragancias)`}
                  className="group relative inline-flex items-center justify-center w-10 h-10 text-[#202B50] border border-[#E2E0DC] hover:border-[#202B50]/45 bg-[#FAF9F6] hover:bg-white transition-colors rounded-full shrink-0 cursor-pointer"
                >
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    aria-hidden="true"
                    className="w-[17px] h-[17px] text-[#202B50] transition-transform duration-200 group-hover:-translate-y-px"
                  >
                    <path
                      d="M4.5 7.25H15.5L14.65 15.6C14.57 16.4 13.9 17 13.1 17H6.9C6.1 17 5.43 16.4 5.35 15.6L4.5 7.25Z"
                      stroke="currentColor"
                      strokeWidth="1.35"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M7.25 7.25V5.75C7.25 4.23 8.48 3 10 3C11.52 3 12.75 4.23 12.75 5.75V7.25"
                      stroke="currentColor"
                      strokeWidth="1.35"
                      strokeLinecap="round"
                    />
                  </svg>
                  {cartCount > 0 && (
                    <span
                      key={bumpKey}
                      className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 inline-flex items-center justify-center rounded-full bg-[#202B50] text-white text-[10px] font-semibold tabular-nums leading-none ring-2 ring-white animate-[badgeBump_280ms_cubic-bezier(0.16,1,0.3,1)]"
                    >
                      {cartCount}
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((prev) => !prev)}
                  aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
                  aria-expanded={mobileMenuOpen}
                  className="md:hidden inline-flex items-center justify-center w-9 h-9 text-[#202B50] hover:bg-[#F2EFE9] rounded-full transition-colors cursor-pointer"
                >
                  {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                </button>
              </>
            )}
          </div>
        </header>

        {mobileMenuOpen && (
          <div className="md:hidden mt-2 bg-white border border-[#E6E2DA] rounded-3xl px-4 py-4 space-y-3 shadow-xl animate-[carouselFadeIn_200ms_ease-out]">
            <nav aria-label="Menú móvil" className="flex flex-col">
              {NAV_ITEMS.map((item) => {
                const isCurrent = item.page === 'brands' && activePage === 'brands';
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onNavigate(item.page, item.sectionId);
                    }}
                    className={`py-2.5 px-3 text-sm rounded-xl text-left transition-colors cursor-pointer ${
                      isCurrent
                        ? 'bg-[#FAF9F6] text-[#151E38] font-semibold'
                        : 'font-medium text-[#202B50] hover:bg-[#FAF9F6]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              {favoritesCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenFavorites();
                  }}
                  className="py-2.5 px-3 text-sm font-medium text-[#202B50] rounded-xl hover:bg-[#FAF9F6] transition-colors text-left"
                >
                  Mis favoritos ({favoritesCount})
                </button>
              )}
            </nav>

            <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-[#E6E2DA]">
              <a
                href={buildWhatsAppGeneralUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-2.5 px-3 text-xs font-medium bg-[#1B6B4A] text-white rounded-full"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
                WhatsApp
              </a>
              <a
                href={STORE_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-2.5 px-3 text-xs font-medium border border-[#E2E0DC] text-[#202B50] rounded-full"
              >
                <InstagramIcon className="w-3.5 h-3.5" />
                Instagram
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
