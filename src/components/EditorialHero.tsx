import {
  MessageCircle,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { buildWhatsAppGeneralUrl } from '../config/contact';
import { HERO_IMAGE_URL } from '../data/fragrances';

export function EditorialHero() {
  return (
    <section id="inicio" className="pt-4 pb-6 sm:pt-6 sm:pb-8">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-4">
        <div className="relative overflow-hidden rounded-[28px] sm:rounded-[36px] bg-[#151E38] min-h-[440px] sm:min-h-[500px] lg:min-h-[540px] flex items-end lg:items-center shadow-[0_28px_70px_-34px_rgba(21,30,56,0.42)]">
          {/* Editorial perfume photography */}
          <img
            src={HERO_IMAGE_URL}
            alt="Frasco de perfume oscuro con detalles dorados rodeado de ámbar e incienso"
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover object-[72%_center] sm:object-[68%_center]"
          />

          {/* Directional midnight-navy gradient for razor-sharp text contrast */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#151E38] via-[#151E38]/76 to-[#151E38]/28 lg:bg-gradient-to-r lg:from-[#151E38]/96 lg:via-[#151E38]/76 lg:to-[#151E38]/12"
          />

          {/* Subtle champagne rim highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[28px] sm:rounded-[36px] ring-1 ring-inset ring-white/10"
          />

          <div className="relative z-10 w-full px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-16">
            <div className="max-w-xl space-y-5 sm:space-y-6 animate-[carouselFadeIn_420ms_ease-out]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C4AD80]">
                PERFUMERÍA SELECTA · HONDURAS
              </p>

              <h1 className="text-[clamp(2.35rem,5vw,4.1rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-white">
                Encontrá tu
                <br />
                próxima <span className="text-[#C4AD80]">fragancia.</span>
              </h1>

              <p className="text-[15px] sm:text-base text-white/82 leading-relaxed max-w-md">
                Árabes, de diseñador y de nicho. Una fragancia para cada personalidad, ocasión y recuerdo.
              </p>

              <div className="pt-1">
                <a
                  href="#catalogo"
                  className="inline-flex items-center justify-center px-7 py-3.5 bg-[#C4AD80] hover:bg-[#D2BE95] text-[#151E38] text-sm font-semibold rounded-full transition-[transform,background-color] duration-150 active:scale-[0.98] whitespace-nowrap"
                >
                  Explorar catálogo
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 3-Column Trust Strip (Perfumería original · Entrega local y envíos · Atención personalizada) */}
        <div className="bg-white border border-[#E6E2DA] rounded-[24px] shadow-[0_12px_30px_-24px_rgba(21,30,56,0.2)]">
          <div className="grid grid-cols-3 divide-x divide-[#EFECE6]">
            <div className="flex flex-col items-center justify-center text-center px-2 sm:px-6 py-5 sm:py-6 gap-2">
              <ShieldCheck
                className="w-5 h-5 sm:w-6 sm:h-6 text-[#8D6F3F]"
                strokeWidth={1.65}
                aria-hidden="true"
              />
              <span className="text-[11px] sm:text-[13px] font-medium text-[#151E38] leading-snug">
                Perfumería original
              </span>
            </div>

            <div className="flex flex-col items-center justify-center text-center px-2 sm:px-6 py-5 sm:py-6 gap-2">
              <Truck
                className="w-5 h-5 sm:w-6 sm:h-6 text-[#8D6F3F]"
                strokeWidth={1.65}
                aria-hidden="true"
              />
              <span className="text-[11px] sm:text-[13px] font-medium text-[#151E38] leading-snug">
                Entrega local y envíos
              </span>
            </div>

            <a
              href={buildWhatsAppGeneralUrl(
                'Hola, me gustaría recibir atención personalizada para elegir un perfume.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center justify-center text-center px-2 sm:px-6 py-5 sm:py-6 gap-2 hover:bg-[#FAF9F6] rounded-r-[24px] transition-colors"
            >
              <MessageCircle
                className="w-5 h-5 sm:w-6 sm:h-6 text-[#8D6F3F] transition-transform duration-200 group-hover:scale-105"
                strokeWidth={1.65}
                aria-hidden="true"
              />
              <span className="text-[11px] sm:text-[13px] font-medium text-[#151E38] group-hover:text-[#8D6F3F] transition-colors leading-snug">
                Atención personalizada
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
