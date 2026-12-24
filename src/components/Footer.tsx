import { buildWhatsAppGeneralUrl, STORE_CONTACT } from '../config/contact';
import { BRAND_LOGO_URL } from '../data/fragrances';
import type { AppPage } from './Header';
import { InstagramIcon, WhatsAppIcon } from './Icons';

interface FooterProps {
  onNavigate?: (page: AppPage, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#0E1529] border-t border-white/10 text-white">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-white/10">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate?.('home', 'inicio')}
              aria-label="La Casa del Perfume — Inicio"
              className="inline-flex items-center shrink-0 cursor-pointer"
            >
              <img
                src={BRAND_LOGO_URL}
                alt="La Casa del Perfume"
                className="h-[56px] sm:h-[64px] w-auto object-contain block"
              />
            </button>
            <p className="text-xs text-white/55 hidden sm:block">
              Fragancias originales · Honduras
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/75">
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
            <a
              href={buildWhatsAppGeneralUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#6FE0A9] hover:text-white transition-colors tabular-nums"
            >
              <WhatsAppIcon className="w-3.5 h-3.5" />
              <span>{STORE_CONTACT.whatsappDisplay}</span>
            </a>
            <a
              href={STORE_CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#C4AD80] transition-colors"
            >
              <InstagramIcon className="w-3.5 h-3.5" />
              <span>{STORE_CONTACT.instagramHandle}</span>
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-white/48">
          <p>
            Precios y existencia sujetos a confirmación. Empaque incluido; envío cotizado por separado.
          </p>
          <p className="whitespace-nowrap shrink-0 tabular-nums">
            Actualizado: {STORE_CONTACT.lastUpdated}
          </p>
        </div>
      </div>
    </footer>
  );
}
