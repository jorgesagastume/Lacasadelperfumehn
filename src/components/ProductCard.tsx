import { Heart, Minus, Plus } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { buildWhatsAppInquiryUrl, formatLempiras } from '../config/contact';
import type { Fragrance } from '../data/fragrances';
import { WhatsAppIcon } from './Icons';

interface ProductCardProps {
  fragrance: Fragrance;
  quantityInCart: number;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onAdd: (fragrance: Fragrance) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onSelect: (fragrance: Fragrance) => void;
  animationIndex?: number;
}

export function ProductCard({
  fragrance,
  quantityInCart,
  isFavorite,
  onToggleFavorite,
  onAdd,
  onUpdateQuantity,
  onSelect,
  animationIndex = 0,
}: ProductCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setImageError(false);
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setImageLoaded(true);
    } else {
      setImageLoaded(false);
    }
  }, [fragrance.id, fragrance.imageUrl]);

  // Cap stagger delay so all 24 items settle swiftly within ~280ms
  const staggerMs = Math.min(animationIndex, 8) * 28;

  return (
    <article
      className="group flex flex-col h-full animate-[gridItemIn_320ms_cubic-bezier(0.16,1,0.3,1)_both]"
      style={{ animationDelay: `${staggerMs}ms` }}
    >
      <div className="relative aspect-[5/4] w-full bg-white rounded-[22px] overflow-hidden border border-[#E6E2DA] transition-[transform,border-color,box-shadow] duration-250 hover:-translate-y-0.5 hover:border-[#C4AD80] hover:shadow-[0_18px_36px_-22px_rgba(21,30,56,0.18)]">
        <button
          type="button"
          onClick={() => onSelect(fragrance)}
          aria-label={`Ver detalles de ${fragrance.fullTitle}`}
          className="relative w-full h-full flex items-center justify-center p-5 cursor-pointer"
        >
          {!imageError && !imageLoaded && (
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-2xl skeleton-shimmer"
            />
          )}
          {!imageError ? (
            <img
              ref={imgRef}
              src={fragrance.imageUrl}
              alt={fragrance.fullTitle}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageError(true)}
              className={`w-full h-full object-contain transition-[opacity,transform] duration-500 ease-out group-hover:scale-[1.05] ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ) : (
            <span className="text-base font-medium text-[#202B50]/75 text-center">
              {fragrance.fullTitle}
            </span>
          )}
        </button>

        {/* Discreet Favorite Toggle */}
        <button
          type="button"
          onClick={() => onToggleFavorite(fragrance.id)}
          aria-label={
            isFavorite
              ? `Quitar ${fragrance.fullTitle} de favoritos`
              : `Guardar ${fragrance.fullTitle} en favoritos`
          }
          aria-pressed={isFavorite}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-[transform,opacity,background-color,color] duration-150 active:scale-90 cursor-pointer ${
            isFavorite
              ? 'bg-[#B84C65]/10 text-[#B84C65] opacity-100'
              : 'bg-[#FAF9F6]/90 text-[#6B7080] opacity-75 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 hover:text-[#202B50]'
          }`}
        >
          <Heart className={`w-3.5 h-3.5 ${isFavorite ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="flex flex-col flex-1 pt-4 px-1">
        <div className="flex items-center justify-between gap-2 text-[11px] text-[#6B7080]">
          <span className="truncate">{fragrance.brand}</span>
          <span className="tabular-nums shrink-0">
            {fragrance.volumeMl} ml · {fragrance.concentration}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onSelect(fragrance)}
          className="mt-1 text-left cursor-pointer"
        >
          <h3 className="text-[19px] leading-[1.2] font-semibold tracking-[-0.015em] text-[#202B50] group-hover:text-[#8D6F3F] transition-colors truncate">
            {fragrance.name}
          </h3>
        </button>

        <p className="mt-1.5 text-xs text-[#585D6E] line-clamp-1">
          {fragrance.family ?? fragrance.description}
        </p>

        <div className="mt-4 pt-3.5 border-t border-[#E2E0DC]/90 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <span className="block text-[17px] font-semibold text-[#202B50] tabular-nums leading-tight">
              {formatLempiras(fragrance.price)}
            </span>
            <span className="mt-1 inline-flex items-center gap-1.5 text-[11px] text-[#585D6E]">
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-[#C4AD80] shrink-0"
              />
              <span>Consultar existencia</span>
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <a
              href={buildWhatsAppInquiryUrl(fragrance)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Consultar ${fragrance.fullTitle} por WhatsApp`}
              title="Consultar por WhatsApp"
              className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-[#E2E0DC] text-[#1B6B4A] hover:border-[#1B6B4A] hover:bg-[#1B6B4A]/6 transition-colors"
            >
              <WhatsAppIcon className="w-3.5 h-3.5" />
            </a>

            {quantityInCart > 0 ? (
              <div className="inline-flex items-center h-9 bg-[#202B50] text-white rounded-full px-1 animate-[carouselFadeIn_180ms_ease-out]">
                <button
                  type="button"
                  onClick={() => onUpdateQuantity(fragrance.id, -1)}
                  aria-label={`Quitar uno de ${fragrance.fullTitle}`}
                  className="w-7 h-7 inline-flex items-center justify-center rounded-full hover:bg-white/15 transition-colors cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="min-w-[20px] text-center text-xs font-semibold tabular-nums">
                  {quantityInCart}
                </span>
                <button
                  type="button"
                  onClick={() => onUpdateQuantity(fragrance.id, 1)}
                  aria-label={`Sumar uno de ${fragrance.fullTitle}`}
                  className="w-7 h-7 inline-flex items-center justify-center rounded-full hover:bg-white/15 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => onAdd(fragrance)}
                aria-label={`Agregar ${fragrance.fullTitle} a mi pedido`}
                className="h-9 px-4 inline-flex items-center justify-center gap-1.5 text-xs font-medium rounded-full bg-[#202B50] text-white hover:bg-[#151E38] transition-[transform,background-color] duration-150 active:scale-95 cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Agregar</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
