import {
  MessageCircle,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { buildWhatsAppGeneralUrl } from '../config/contact';
import { HeroPerfume3D } from './HeroPerfume3D';

interface EditorialHeroProps {
  isLoading?: boolean;
}

export function EditorialHero({ isLoading = false }: EditorialHeroProps) {
  return (
    <section id="inicio" className="pt-4 pb-6 sm:pt-6 sm:pb-8">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-4">
        <div className="relative overflow-hidden rounded-[28px] sm:rounded-[36px] bg-black min-h-[650px] sm:min-h-[520px] lg:min-h-[560px] flex items-end sm:items-center shadow-[0_28px_70px_-34px_rgba(0,0,0,0.62)]">
          {/* Interactive rotating 3D perfume bottle */}
          <HeroPerfume3D />

          {/* Directional pure-black gradient keeping text razor-sharp and metallic bottle open */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/72 via-42% to-transparent sm:bg-gradient-to-r sm:from-black/94 sm:via-black/48 sm:via-50% sm:to-transparent"
          />

          {/* Subtle champagne rim highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[28px] sm:rounded-[36px] ring-1 ring-inset ring-white/10"
          />

          <div className="pointer-events-none relative z-10 w-full px-6 pb-9 pt-72 sm:px-10 sm:py-12 lg:px-14 lg:py-16">
            {isLoading ? (
              <div aria-label="Cargando presentación" className="max-w-md sm:max-w-[360px] lg:max-w-[465px] space-y-5 sm:space-y-6">
                <div className="h-3 w-48 max-w-full rounded-full skeleton-shimmer-dark" />
                <div className="space-y-3">
                  <div className="h-10 sm:h-12 w-60 sm:w-72 max-w-full rounded-2xl skeleton-shimmer-dark" />
                  <div className="h-10 sm:h-12 w-72 sm:w-88 max-w-full rounded-2xl skeleton-shimmer-dark" />
                </div>
                <div className="space-y-2 pt-1">
                  <div className="h-4 w-full max-w-md rounded-full skeleton-shimmer-dark" />
                  <div className="h-4 w-4/5 max-w-sm rounded-full skeleton-shimmer-dark" />
                </div>
                <div className="pt-1">
                  <div className="h-12 w-44 rounded-full skeleton-shimmer-dark" />
                </div>
              </div>
            ) : (
              <div className="pointer-events-auto max-w-md sm:max-w-[360px] lg:max-w-[465px] space-y-5 sm:space-y-6 animate-[carouselFadeIn_420ms_ease-out]">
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
            )}
          </div>
        </div>

        {/* 3-Column Trust Strip (Perfumería original · Entrega local y envíos · Atención personalizada) */}
        <div className="bg-white border border-[#E6E2DA] rounded-[24px] shadow-[0_12px_30px_-24px_rgba(21,30,56,0.2)]">
          {isLoading ? (
            <div aria-hidden="true" className="grid grid-cols-3 divide-x divide-[#EFECE6]">
              {Array.from({ length: 3 }).map((_, idx) => (
                <div
                  key={idx}
                  className="flex flex-col items-center justify-center text-center px-2 sm:px-6 py-5 sm:py-6 gap-2.5"
                >
                  <div className="w-6 h-6 rounded-full skeleton-shimmer" />
                  <div className="h-3.5 w-20 sm:w-32 rounded-full skeleton-shimmer" />
                </div>
              ))}
            </div>
          ) : (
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
          )}
        </div>
      </div>
    </section>
  );
}
