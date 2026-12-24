import { useEffect, useRef, useState } from 'react';
import { buildWhatsAppGeneralUrl, STORE_CONTACT } from '../config/contact';
import { BRAND_LOGO_URL } from '../data/fragrances';
import type { AppPage } from './Header';
import { InstagramIcon, WhatsAppIcon } from './Icons';

interface FooterProps {
  isLoading?: boolean;
  onNavigate?: (page: AppPage, sectionId?: string) => void;
}

export function Footer({ isLoading = false, onNavigate }: FooterProps) {
  const [logoLoaded, setLogoLoaded] = useState(false);
  const logoRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (logoRef.current?.complete && logoRef.current.naturalWidth > 0) {
      setLogoLoaded(true);
    }
  }, []);

  return (
    <footer className="bg-[#0E1529] border-t border-white/10 text-white">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/10">
          <div className="md:col-span-5 flex flex-col items-start gap-3">
            <button
              type="button"
              onClick={() => onNavigate?.('home', 'inicio')}
              aria-label="La Casa del Perfume — Inicio"
              className="relative inline-flex items-center shrink-0 cursor-pointer"
            >
              {!logoLoaded && (
                <div
                  aria-hidden="true"
                  className="w-40 sm:w-48 h-14 sm:h-16 rounded-2xl skeleton-shimmer-dark"
                />
              )}
              <img
                ref={logoRef}
                src={BRAND_LOGO_URL}
                alt="La Casa del Perfume"
                onLoad={() => setLogoLoaded(true)}
                className={`h-[72px] sm:h-[86px] w-auto object-contain block transition-opacity duration-300 ${
                  logoLoaded ? 'opacity-100' : 'opacity-0 absolute pointer-events-none'
                }`}
              />
            </button>
            {isLoading ? (
              <div aria-hidden="true" className="h-3 w-44 rounded-full skeleton-shimmer-dark" />
            ) : (
              <p className="text-xs text-white/65">
                Fragancias originales · Honduras
              </p>
            )}
          </div>

          <div className="md:col-span-3 space-y-3">
            {isLoading ? (
              <>
                <div aria-hidden="true" className="h-3 w-16 rounded-full skeleton-shimmer-dark" />
                <div aria-hidden="true" className="flex flex-col items-start gap-2.5 pt-0.5">
                  <div className="h-3 w-14 rounded-full skeleton-shimmer-dark" />
                  <div className="h-3 w-18 rounded-full skeleton-shimmer-dark" />
                  <div className="h-3 w-16 rounded-full skeleton-shimmer-dark" />
                  <div className="h-3 w-20 rounded-full skeleton-shimmer-dark" />
                </div>
              </>
            ) : (
              <>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C4AD80]">
                  Explorar
                </p>
                <nav aria-label="Páginas del sitio" className="flex flex-col items-start gap-2 text-xs text-white/78">
                  <button
                    type="button"
                    onClick={() => onNavigate?.('home', 'inicio')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Inicio
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate?.('home', 'catalogo')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Catálogo
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate?.('brands')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Marcas
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate?.('home', 'como-pedir')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Cómo pedir
                  </button>
                </nav>
              </>
            )}
          </div>

          <div className="md:col-span-4 space-y-3">
            {isLoading ? (
              <>
                <div aria-hidden="true" className="h-3 w-20 rounded-full skeleton-shimmer-dark" />
                <div aria-hidden="true" className="flex flex-col items-start gap-2.5 pt-0.5">
                  <div className="h-3.5 w-32 rounded-full skeleton-shimmer-dark" />
                  <div className="h-3.5 w-36 rounded-full skeleton-shimmer-dark" />
                </div>
              </>
            ) : (
              <>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C4AD80]">
                  Contacto
                </p>
                <div className="flex flex-col items-start gap-2 text-xs text-white/78">
                  <a
                    href={buildWhatsAppGeneralUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#6FE0A9] hover:text-white transition-colors tabular-nums"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5" />
                    <span>{STORE_CONTACT.whatsappDisplay}</span>
                  </a>
                  <a
                    href={STORE_CONTACT.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-[#C4AD80] transition-colors"
                  >
                    <InstagramIcon className="w-4 h-4" />
                    <span>{STORE_CONTACT.instagramHandle}</span>
                  </a>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="pt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-2 text-[11px] text-white/50">
          {isLoading ? (
            <>
              <div aria-hidden="true" className="h-3 w-full max-w-2xl rounded-full skeleton-shimmer-dark" />
              <div aria-hidden="true" className="h-3 w-48 shrink-0 rounded-full skeleton-shimmer-dark" />
            </>
          ) : (
            <>
              <p>
                Precios y existencia sujetos a confirmación. Empaque de presentación incluido; entregas y envíos cotizados por separado. Imágenes comerciales de referencia.
              </p>
              <p className="whitespace-nowrap shrink-0 tabular-nums">
                Última actualización: {STORE_CONTACT.lastUpdated}.
              </p>
            </>
          )}
        </div>
      </div>
    </footer>
  );
}
