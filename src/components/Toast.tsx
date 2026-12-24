import { Check, ShoppingBag, X } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onOpenCart: () => void;
  onDismiss: () => void;
}

export function Toast({ message, onOpenCart, onDismiss }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-18 sm:bottom-5 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-md bg-[#151E38] text-white border border-[#C4AD80]/35 rounded-full pl-4 pr-2 py-2 shadow-[0_18px_38px_-14px_rgba(21,30,56,0.65)] flex items-center justify-between gap-3"
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <span className="w-6 h-6 rounded-full bg-[#1B6B4A] flex items-center justify-center shrink-0">
          <Check className="w-3.5 h-3.5 text-white" aria-hidden="true" />
        </span>
        <span className="text-xs sm:text-[13px] font-medium truncate">
          {message}
        </span>
      </div>

      <div className="flex items-center gap-1 shrink-0">
        <button
          type="button"
          onClick={onOpenCart}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#C4AD80] text-[#151E38] text-xs font-semibold rounded-full hover:bg-[#D4BF95] transition-colors cursor-pointer whitespace-nowrap"
        >
          <ShoppingBag className="w-3 h-3" aria-hidden="true" />
          <span>Ver pedido</span>
        </button>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Cerrar notificación"
          className="p-1.5 text-white/70 hover:text-white rounded-full cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
