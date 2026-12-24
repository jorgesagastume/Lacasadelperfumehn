import { Check, Copy, Minus, Plus, Trash2, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  buildOrderMessage,
  buildWhatsAppOrderUrl,
  formatLempiras,
  STORE_CONTACT,
  type OrderCustomerDetails,
} from '../config/contact';
import type { Fragrance } from '../data/fragrances';
import { InstagramIcon, WhatsAppIcon } from './Icons';

function OrderItemThumb({ src, alt }: { src: string; alt: string }) {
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
    <div className="relative w-20 h-20 bg-white border border-[#E2E0DC] rounded-xl overflow-hidden shrink-0 p-1.5 flex items-center justify-center">
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-1.5 rounded-lg skeleton-shimmer"
        />
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        className={`w-full h-full object-contain transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}

export interface CartEntry {
  fragrance: Fragrance;
  quantity: number;
}

interface OrderDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartEntry[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  orderNotes?: string;
}

export function OrderDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  orderNotes,
}: OrderDrawerProps) {
  const [customer, setCustomer] = useState<OrderCustomerDetails>({
    name: '',
    city: '',
    notes: '',
  });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!orderNotes) return;
    setCustomer((prev) => {
      if (prev.notes.includes(orderNotes)) return prev;
      return {
        ...prev,
        notes: prev.notes ? `${prev.notes} | ${orderNotes}` : orderNotes,
      };
    });
  }, [orderNotes]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, entry) => sum + entry.fragrance.price * entry.quantity,
    0
  );
  const totalUnits = items.reduce((sum, entry) => sum + entry.quantity, 0);

  const waItems = items.map((entry) => ({
    brand: entry.fragrance.brand,
    name: entry.fragrance.name,
    concentration: entry.fragrance.concentration,
    volumeMl: entry.fragrance.volumeMl,
    price: entry.fragrance.price,
    quantity: entry.quantity,
  }));

  const whatsappUrl = buildWhatsAppOrderUrl(waItems, customer);

  const handleCopySummary = async () => {
    const message = buildOrderMessage(waItems, customer);
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-[#151E38]/55 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white h-full flex flex-col border-l border-[#E2E0DC] sm:rounded-l-3xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#E2E0DC] flex items-center justify-between gap-4">
          <div>
            <h2
              id="order-drawer-title"
              className="text-xl font-semibold tracking-[-0.02em] text-[#202B50]"
            >
              Mi pedido
            </h2>
            <p className="text-xs text-[#585D6E] tabular-nums mt-0.5">
              {totalUnits} {totalUnits === 1 ? 'fragancia seleccionada' : 'fragancias seleccionadas'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar mi pedido"
            className="w-9 h-9 inline-flex items-center justify-center text-[#202B50] hover:bg-[#FAF9F6] rounded-full transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
              <p className="text-xl font-semibold tracking-[-0.02em] text-[#202B50]">
                Tu pedido está vacío
              </p>
              <p className="text-sm text-[#585D6E] mt-2 max-w-xs leading-relaxed">
                Elegí tus fragancias favoritas del catálogo para armar tu consulta y enviarla directo por WhatsApp.
              </p>
              <a
                href="#catalogo"
                onClick={onClose}
                className="mt-6 inline-flex items-center justify-center px-6 py-2.5 bg-[#202B50] text-white text-xs font-semibold rounded-full hover:bg-[#151E38] transition-colors"
              >
                Explorar catálogo
              </a>
            </div>
          ) : (
            <>
              <div className="divide-y divide-[#E2E0DC]">
                {items.map(({ fragrance, quantity }) => (
                  <div key={fragrance.id} className="py-4 first:pt-0 flex gap-4">
                    <OrderItemThumb src={fragrance.imageUrl} alt={fragrance.fullTitle} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[11px] text-[#585D6E] truncate">
                            {fragrance.brand}
                          </p>
                          <p className="text-[15px] leading-tight font-semibold tracking-[-0.01em] text-[#202B50] truncate">
                            {fragrance.name}
                          </p>
                          <p className="text-[11px] text-[#585D6E] tabular-nums mt-0.5">
                            {fragrance.concentration} · {fragrance.volumeMl} ml
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(fragrance.id)}
                          aria-label={`Quitar ${fragrance.fullTitle}`}
                          className="p-1.5 text-[#585D6E] hover:text-[#202B50] hover:bg-[#FAF9F6] rounded-full transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-3">
                        <div className="inline-flex items-center border border-[#E2E0DC] rounded-full bg-[#FAF9F6]">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(fragrance.id, -1)}
                            aria-label={`Restar uno de ${fragrance.fullTitle}`}
                            className="w-7 h-7 inline-flex items-center justify-center text-[#202B50] hover:bg-[#E2E0DC]/50 rounded-l-full transition-colors cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-medium text-[#202B50] tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(fragrance.id, 1)}
                            aria-label={`Sumar uno de ${fragrance.fullTitle}`}
                            className="w-7 h-7 inline-flex items-center justify-center text-[#202B50] hover:bg-[#E2E0DC]/50 rounded-r-full transition-colors cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold text-[#202B50] tabular-nums">
                          {formatLempiras(fragrance.price * quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-[#E2E0DC] space-y-3">
                <p className="text-xs font-semibold text-[#202B50]">
                  Datos opcionales para tu consulta
                </p>
                <div className="space-y-2.5">
                  <input
                    type="text"
                    placeholder="Tu nombre"
                    value={customer.name}
                    onChange={(e) => setCustomer((c) => ({ ...c, name: e.target.value }))}
                    className="w-full px-4 py-2.5 text-sm bg-[#FAF9F6] border border-[#E2E0DC] rounded-xl text-[#21263A] placeholder:text-[#585D6E]/75 focus:border-[#8D6F3F] focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Ciudad o colonia (ej. Tegucigalpa, San Pedro Sula)"
                    value={customer.city}
                    onChange={(e) => setCustomer((c) => ({ ...c, city: e.target.value }))}
                    className="w-full px-4 py-2.5 text-sm bg-[#FAF9F6] border border-[#E2E0DC] rounded-xl text-[#21263A] placeholder:text-[#585D6E]/75 focus:border-[#8D6F3F] focus:outline-none"
                  />
                  <div className="flex flex-wrap gap-1.5" aria-label="Ciudades frecuentes">
                    {['Tegucigalpa', 'San Pedro Sula', 'La Ceiba', 'Choluteca'].map((city) => {
                      const selected = customer.city === city;
                      return (
                        <button
                          key={city}
                          type="button"
                          onClick={() => setCustomer((c) => ({ ...c, city }))}
                          className={`px-3 py-1 text-[11px] font-medium rounded-full border transition-colors cursor-pointer ${
                            selected
                              ? 'bg-[#202B50] text-white border-[#202B50]'
                              : 'bg-white text-[#585D6E] border-[#E2E0DC] hover:border-[#202B50]/40'
                          }`}
                        >
                          {city}
                        </button>
                      );
                    })}
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Nota adicional (opcional)"
                    value={customer.notes}
                    onChange={(e) => setCustomer((c) => ({ ...c, notes: e.target.value }))}
                    className="w-full px-4 py-2.5 text-sm bg-[#FAF9F6] border border-[#E2E0DC] rounded-xl text-[#21263A] placeholder:text-[#585D6E]/75 focus:border-[#8D6F3F] focus:outline-none resize-none"
                  />
                </div>
              </div>
            </>
          )}
        </div>

        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-[#E2E0DC] bg-[#FAF9F6] space-y-3.5">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-sm text-[#585D6E]">Subtotal de referencia</span>
              <span className="text-xl font-semibold text-[#202B50] tabular-nums">
                {formatLempiras(subtotal)}
              </span>
            </div>
            <p className="text-[11px] text-[#585D6E] leading-relaxed">
              Precios y existencia sujetos a confirmación. Empaque de presentación incluido; envío cotizado por separado.
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-[#1B6B4A] text-white text-sm font-semibold rounded-full hover:bg-[#145339] transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Enviar pedido por WhatsApp</span>
            </a>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-medium border border-[#E2E0DC] bg-white text-[#202B50] hover:border-[#202B50]/40 rounded-full transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#1B6B4A]" />
                    <span>Mensaje copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copiar resumen</span>
                  </>
                )}
              </button>

              <a
                href={STORE_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-medium border border-[#E2E0DC] bg-white text-[#202B50] hover:border-[#202B50]/40 rounded-full transition-colors"
              >
                <InstagramIcon className="w-3.5 h-3.5" />
                <span>Escribir por IG</span>
              </a>
            </div>

            <button
              type="button"
              onClick={onClearCart}
              className="w-full text-center text-xs text-[#585D6E] hover:text-[#202B50] py-1 cursor-pointer"
            >
              Vaciar pedido
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
