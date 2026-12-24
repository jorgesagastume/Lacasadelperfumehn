import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import { buildWhatsAppGeneralUrl, STORE_CONTACT } from '../config/contact';
import { InstagramIcon, WhatsAppIcon } from './Icons';

export function FloatingContact() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 560);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      aria-label="Canales directos"
      className="fixed bottom-4 right-4 z-30 flex items-center gap-2"
    >
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Volver arriba"
          className="w-10 h-10 inline-flex items-center justify-center bg-white text-[#202B50] border border-[#E2E0DC] hover:border-[#202B50]/45 rounded-full shadow-md transition-[transform,border-color] duration-200 hover:-translate-y-0.5 cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      <a
        href={STORE_CONTACT.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Abrir Instagram de La Casa del Perfume"
        title="Instagram"
        className="w-10 h-10 inline-flex items-center justify-center bg-white text-[#202B50] border border-[#E2E0DC] hover:border-[#202B50]/45 rounded-full shadow-md transition-[transform,border-color] duration-200 hover:-translate-y-0.5"
      >
        <InstagramIcon className="w-4 h-4" />
      </a>

      <a
        href={buildWhatsAppGeneralUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Escribir por WhatsApp al ${STORE_CONTACT.whatsappDisplay}`}
        title="WhatsApp"
        className="w-10 h-10 inline-flex items-center justify-center bg-[#1B6B4A] hover:bg-[#145339] text-white rounded-full shadow-md transition-[transform,background-color] duration-200 hover:-translate-y-0.5"
      >
        <WhatsAppIcon className="w-4 h-4" />
      </a>
    </div>
  );
}
