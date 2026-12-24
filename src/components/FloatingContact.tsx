import { buildWhatsAppGeneralUrl, STORE_CONTACT } from '../config/contact';
import { InstagramIcon, WhatsAppIcon } from './Icons';

export function FloatingContact() {
  return (
    <div
      aria-label="Canales directos"
      className="fixed bottom-4 right-4 z-30 flex items-center gap-2"
    >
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
