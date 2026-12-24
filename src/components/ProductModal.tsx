import { Check, ChevronLeft, ChevronRight, Heart, Minus, Plus, X } from 'lucide-react';
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import {
  buildWhatsAppInquiryUrl,
  formatLempiras,
  STORE_CONTACT,
} from '../config/contact';
import type { Fragrance } from '../data/fragrances';
import { InstagramIcon, WhatsAppIcon } from './Icons';

interface ProductModalProps {
  fragrance: Fragrance | null;
  onClose: () => void;
  onAddMultiple: (fragrance: Fragrance, quantity: number) => void;
  isFavorite?: boolean;
  onToggleFavorite?: (id: string) => void;
  onPrev?: () => void;
  onNext?: () => void;
}

export function ProductModal({
  fragrance,
  onClose,
  onAddMultiple,
  isFavorite = false,
  onToggleFavorite,
  onPrev,
  onNext,
}: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [isTextLoading, setIsTextLoading] = useState(true);
  const [dragX, setDragX] = useState(0);
  const startXRef = useRef<number | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (!fragrance) return;
    setQuantity(1);
    setAdded(false);
    setImageError(false);
    setIsTextLoading(true);
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setImageLoaded(true);
    } else {
      setImageLoaded(false);
    }
    const timer = window.setTimeout(() => setIsTextLoading(false), 180);
    return () => window.clearTimeout(timer);
  }, [fragrance?.id, fragrance?.imageUrl]);

  useEffect(() => {
    if (!fragrance) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [fragrance, onClose, onPrev, onNext]);

  if (!fragrance) return null;

  const handleConfirmAdd = () => {
    onAddMultiple(fragrance, quantity);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#151E38]/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white border border-[#E2E0DC] rounded-3xl shadow-2xl grid md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5">
          {onPrev && onNext && (
            <div className="inline-flex items-center bg-white border border-[#E2E0DC] rounded-full p-0.5">
              <button
                type="button"
                onClick={onPrev}
                aria-label="Fragancia anterior"
                className="w-8 h-8 inline-flex items-center justify-center text-[#202B50] hover:bg-[#FAF9F6] rounded-full transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onNext}
                aria-label="Siguiente fragancia"
                className="w-8 h-8 inline-flex items-center justify-center text-[#202B50] hover:bg-[#FAF9F6] rounded-full transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {onToggleFavorite && (
            <button
              type="button"
              onClick={() => onToggleFavorite(fragrance.id)}
              aria-label={isFavorite ? 'Quitar de favoritos' : 'Guardar en favoritos'}
              aria-pressed={isFavorite}
              className={`w-9 h-9 inline-flex items-center justify-center rounded-full border transition-[transform,color,border-color] active:scale-90 cursor-pointer ${
                isFavorite
                  ? 'border-[#B84C65]/40 bg-[#B84C65]/10 text-[#B84C65]'
                  : 'bg-white border-[#E2E0DC] text-[#585D6E] hover:text-[#202B50]'
              }`}
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar detalle"
            className="w-9 h-9 inline-flex items-center justify-center bg-white hover:bg-[#FAF9F6] text-[#202B50] rounded-full border border-[#E2E0DC] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div
          onPointerDown={(e: ReactPointerEvent<HTMLDivElement>) => {
            if (!onPrev || !onNext) return;
            startXRef.current = e.clientX;
            setDragX(0);
          }}
          onPointerMove={(e: ReactPointerEvent<HTMLDivElement>) => {
            if (startXRef.current === null) return;
            setDragX(e.clientX - startXRef.current);
          }}
          onPointerUp={() => {
            if (startXRef.current === null) return;
            if (dragX <= -52 && onNext) onNext();
            else if (dragX >= 52 && onPrev) onPrev();
            startXRef.current = null;
            setDragX(0);
          }}
          onPointerCancel={() => {
            startXRef.current = null;
            setDragX(0);
          }}
          className="relative md:col-span-5 bg-white p-8 flex items-center justify-center border-b md:border-b-0 md:border-r border-[#E2E0DC]/70 select-none touch-pan-y cursor-grab active:cursor-grabbing overflow-hidden min-h-[260px]"
        >
          {!imageError && !imageLoaded && (
            <div
              aria-hidden="true"
              className="w-full max-w-[260px] aspect-[4/5] rounded-2xl skeleton-shimmer"
            />
          )}
          {!imageError ? (
            <img
              ref={imgRef}
              key={fragrance.id}
              src={fragrance.imageUrl}
              alt={fragrance.fullTitle}
              decoding="async"
              draggable={false}
              referrerPolicy="no-referrer"
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageError(true)}
              style={{
                transform: `translate3d(${Math.max(-90, Math.min(90, dragX * 0.55))}px, 0, 0)`,
              }}
              className={`w-full max-h-[280px] md:max-h-[360px] object-contain pointer-events-none transition-[opacity,transform] duration-200 animate-[carouselFadeIn_240ms_ease-out] ${
                imageLoaded ? 'opacity-100' : 'opacity-0 absolute'
              }`}
            />
          ) : (
            <div className="w-full aspect-square flex items-center justify-center rounded-2xl bg-[#F2EFE9] p-8 text-center">
              <span className="text-lg font-semibold text-[#202B50]/85">
                {fragrance.fullTitle}
              </span>
            </div>
          )}
        </div>

        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between bg-[#FAF9F6]/50">
          {isTextLoading ? (
            <>
              <div>
                <div className="h-3 w-52 max-w-full rounded-full skeleton-shimmer" />
                <div className="h-3.5 w-28 rounded-full skeleton-shimmer mt-5" />
                <div className="h-8 w-64 max-w-full rounded-xl skeleton-shimmer mt-2" />
                <div className="h-7 w-28 rounded-lg skeleton-shimmer mt-4" />
                <div className="h-3.5 w-60 max-w-full rounded-full skeleton-shimmer mt-2.5" />

                <div className="mt-5 pt-5 border-t border-[#E2E0DC] space-y-2.5">
                  <div className="h-3 w-44 rounded-full skeleton-shimmer" />
                  <div className="h-3.5 w-full rounded-full skeleton-shimmer mt-2" />
                  <div className="h-3.5 w-5/6 rounded-full skeleton-shimmer" />
                  <div className="h-3.5 w-2/3 rounded-full skeleton-shimmer" />

                  <div className="mt-5 space-y-2.5 pt-4 border-t border-[#E2E0DC]/80">
                    <div className="grid grid-cols-[72px_1fr] gap-2">
                      <div className="h-3 w-12 rounded-full skeleton-shimmer" />
                      <div className="h-3 w-4/5 max-w-[200px] rounded-full skeleton-shimmer" />
                    </div>
                    <div className="grid grid-cols-[72px_1fr] gap-2">
                      <div className="h-3 w-14 rounded-full skeleton-shimmer" />
                      <div className="h-3 w-11/12 max-w-[230px] rounded-full skeleton-shimmer" />
                    </div>
                    <div className="grid grid-cols-[72px_1fr] gap-2">
                      <div className="h-3 w-12 rounded-full skeleton-shimmer" />
                      <div className="h-3 w-3/4 max-w-[180px] rounded-full skeleton-shimmer" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-[#E2E0DC] space-y-3">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-28 rounded-full skeleton-shimmer" />
                  <div className="h-10 flex-1 rounded-full skeleton-shimmer" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="h-10 rounded-full skeleton-shimmer" />
                  <div className="h-10 rounded-full skeleton-shimmer" />
                </div>
              </div>
            </>
          ) : (
            <>
              <div>
                <p className="text-[11px] uppercase tracking-[0.12em] text-[#8D6F3F] font-semibold pr-28">
                  {fragrance.category} <span aria-hidden="true" className="mx-1 text-[#8D6F3F]/40">·</span>{' '}
                  {fragrance.concentration} <span aria-hidden="true" className="mx-1 text-[#8D6F3F]/40">·</span>{' '}
                  {fragrance.volumeMl} ml <span aria-hidden="true" className="mx-1 text-[#8D6F3F]/40">·</span>{' '}
                  {fragrance.gender}
                </p>

                <p className="mt-4 text-sm text-[#585D6E]">{fragrance.brand}</p>
                <h2
                  id="product-modal-title"
                  className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#202B50] leading-[1.12] mt-0.5"
                >
                  {fragrance.name}
                </h2>

                <p className="mt-4 text-2xl font-semibold text-[#202B50] tabular-nums">
                  {formatLempiras(fragrance.price)}
                </p>
                <div className="mt-1.5 flex items-center gap-2 text-xs text-[#585D6E]">
                  <span
                    aria-hidden="true"
                    className="w-2 h-2 rounded-full bg-[#C4AD80] shrink-0"
                  />
                  <span>Consultar existencia · Incluye bolsa de presentación</span>
                </div>

                <div className="mt-5 pt-5 border-t border-[#E2E0DC]">
                  {fragrance.family && (
                    <p className="text-xs uppercase tracking-[0.09em] text-[#585D6E] mb-2">
                      Familia olfativa:{' '}
                      <span className="text-[#8D6F3F] font-semibold normal-case tracking-normal">
                        {fragrance.family}
                      </span>
                    </p>
                  )}
                  <p className="text-sm text-[#585D6E] leading-relaxed">
                    {fragrance.fullDescription ?? fragrance.description}
                  </p>

                  {fragrance.notes && (
                    <div className="mt-5 space-y-2.5 pt-4 border-t border-[#E2E0DC]/80">
                      {fragrance.notes.top && (
                        <div className="grid grid-cols-[72px_1fr] gap-2 text-xs">
                          <span className="font-semibold text-[#8D6F3F]">Salida</span>
                          <span className="text-[#21263A] leading-relaxed capitalize">
                            {fragrance.notes.top}
                          </span>
                        </div>
                      )}
                      {fragrance.notes.heart && (
                        <div className="grid grid-cols-[72px_1fr] gap-2 text-xs">
                          <span className="font-semibold text-[#8D6F3F]">Corazón</span>
                          <span className="text-[#21263A] leading-relaxed capitalize">
                            {fragrance.notes.heart}
                          </span>
                        </div>
                      )}
                      {fragrance.notes.base && (
                        <div className="grid grid-cols-[72px_1fr] gap-2 text-xs">
                          <span className="font-semibold text-[#8D6F3F]">Fondo</span>
                          <span className="text-[#21263A] leading-relaxed capitalize">
                            {fragrance.notes.base}
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-[#E2E0DC] space-y-3">
                <div className="flex items-center gap-3">
                  <div className="inline-flex items-center border border-[#E2E0DC] rounded-full bg-white">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Disminuir cantidad"
                      className="w-10 h-10 inline-flex items-center justify-center text-[#202B50] hover:bg-[#FAF9F6] rounded-l-full transition-colors cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-9 text-center text-sm font-medium text-[#202B50] tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      aria-label="Aumentar cantidad"
                      className="w-10 h-10 inline-flex items-center justify-center text-[#202B50] hover:bg-[#FAF9F6] rounded-r-full transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleConfirmAdd}
                    className={`flex-1 inline-flex items-center justify-center gap-2 h-10 px-5 text-xs sm:text-sm font-semibold rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                      added
                        ? 'bg-[#1B6B4A] text-white'
                        : 'bg-[#202B50] text-white hover:bg-[#151E38]'
                    }`}
                  >
                    {added ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Agregado a mi pedido</span>
                      </>
                    ) : (
                      <span>Agregar a mi pedido</span>
                    )}
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href={buildWhatsAppInquiryUrl(fragrance)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-medium bg-[#1B6B4A] text-white hover:bg-[#145339] rounded-full transition-colors whitespace-nowrap"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Consultar por WhatsApp</span>
                  </a>

                  <a
                    href={STORE_CONTACT.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-medium border border-[#202B50]/25 bg-white text-[#202B50] hover:border-[#202B50] rounded-full transition-colors whitespace-nowrap"
                  >
                    <InstagramIcon className="w-4 h-4" />
                    <span>Ver en Instagram</span>
                  </a>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
