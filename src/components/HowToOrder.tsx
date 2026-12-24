import { CheckCircle2, MessageCircle, Sparkles, Truck } from 'lucide-react';
import { buildWhatsAppGeneralUrl, STORE_CONTACT } from '../config/contact';
import { InstagramIcon, WhatsAppIcon } from './Icons';

const ROADMAP_STEPS = [
  {
    step: 'Paso 1',
    icon: Sparkles,
    title: 'Elegí tus fragancias',
    description:
      'Explorá por colección o marca y sumá tus perfumes favoritos a tu lista de pedido.',
  },
  {
    step: 'Paso 2',
    icon: MessageCircle,
    title: 'Envianos tu consulta',
    description:
      'Con un toque se genera tu resumen por WhatsApp para atenderte rápido y sin formularios.',
  },
  {
    step: 'Paso 3',
    icon: CheckCircle2,
    title: 'Confirmación y empaque',
    description:
      'Validamos existencia, coordinamos el pago e incluimos tu empaque de presentación.',
  },
  {
    step: 'Paso 4',
    icon: Truck,
    title: 'Entrega o envío nacional',
    description:
      'Recibí tu pedido en Tegucigalpa, San Pedro Sula o cualquier ciudad de Honduras.',
  },
];

interface HowToOrderProps {
  isLoading?: boolean;
}

export function HowToOrder({ isLoading = false }: HowToOrderProps) {
  if (isLoading) {
    return (
      <section
        id="como-pedir"
        aria-label="Cargando pasos de compra"
        className="scroll-mt-20 bg-[#151E38] text-white py-20 lg:py-24"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl space-y-3">
            <div className="h-3 w-28 rounded-full skeleton-shimmer-dark" />
            <div className="h-9 sm:h-10 w-80 max-w-full rounded-xl skeleton-shimmer-dark" />
            <div className="space-y-1.5 pt-1">
              <div className="h-4 w-96 max-w-full rounded-full skeleton-shimmer-dark" />
              <div className="h-4 w-64 max-w-full rounded-full skeleton-shimmer-dark" />
            </div>
          </div>

          <div className="relative mt-12">
            <ol className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5">
              {ROADMAP_STEPS.map((item) => (
                <li
                  key={item.step}
                  className="relative pl-14 sm:pl-0 flex flex-col items-start"
                >
                  <div className="absolute left-0 top-0 sm:static sm:mb-5">
                    <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full skeleton-shimmer-dark" />
                  </div>
                  <div className="w-full flex-1 rounded-3xl bg-white/[0.045] border border-white/10 p-5 sm:p-6 space-y-3">
                    <div className="h-3 w-16 rounded-full skeleton-shimmer-dark" />
                    <div className="h-5 w-40 rounded-lg skeleton-shimmer-dark" />
                    <div className="space-y-1.5 pt-0.5">
                      <div className="h-3.5 w-full rounded-full skeleton-shimmer-dark" />
                      <div className="h-3.5 w-5/6 rounded-full skeleton-shimmer-dark" />
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div
            id="contacto"
            className="scroll-mt-24 mt-14 pt-10 border-t border-white/12 flex flex-col sm:flex-row sm:items-end justify-between gap-6"
          >
            <div className="max-w-lg w-full min-w-0 space-y-2.5">
              <div className="h-3 w-40 max-w-full rounded-full skeleton-shimmer-dark" />
              <div className="h-7 w-80 max-w-full rounded-xl skeleton-shimmer-dark" />
              <div className="h-7 w-56 max-w-full rounded-xl skeleton-shimmer-dark" />
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <div className="h-10 w-44 max-w-full rounded-full skeleton-shimmer-dark" />
              <div className="h-10 w-32 max-w-full rounded-full skeleton-shimmer-dark" />
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="como-pedir"
      className="scroll-mt-20 bg-[#151E38] text-white py-20 lg:py-24"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C4AD80]">
            Cómo comprar
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-[-0.025em] mt-2 balance">
            Paso a paso hacia tu próxima fragancia
          </h2>
          <p className="text-sm sm:text-[15px] text-white/70 leading-relaxed mt-3">
            Un proceso simple y directo por WhatsApp para confirmar disponibilidad, empaque y envío en Honduras.
          </p>
        </div>

        {/* Purchase Roadmap Timeline */}
        <div className="relative mt-12">
          {/* Desktop horizontal connector track */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-6 left-[6%] right-[6%] h-px bg-gradient-to-r from-[#C4AD80]/20 via-[#C4AD80]/60 to-[#C4AD80]/20"
          />

          <ol className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5">
            {ROADMAP_STEPS.map((item, index) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.step}
                  className="group relative pl-14 sm:pl-0 flex flex-col items-start"
                >
                  {/* Mobile vertical connector */}
                  {index < ROADMAP_STEPS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="sm:hidden absolute left-[19px] top-11 -bottom-6 w-px bg-gradient-to-b from-[#C4AD80]/55 to-white/10"
                    />
                  )}

                  {/* Roadmap Node Circle */}
                  <div className="absolute left-0 top-0 sm:static sm:mb-5 flex items-center gap-3">
                    <div className="relative z-10 w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-[#151E38] border border-[#C4AD80]/75 text-[#C4AD80] flex items-center justify-center shadow-[0_0_0_6px_#151E38] transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#C4AD80] group-hover:text-[#151E38]">
                      <Icon className="w-4 h-4 lg:w-5 lg:h-5" aria-hidden="true" />
                    </div>
                  </div>

                  {/* Step card */}
                  <div className="w-full flex-1 rounded-3xl bg-white/[0.045] border border-white/10 p-5 sm:p-6 space-y-2.5 group-hover:border-[#C4AD80]/50 transition-colors">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C4AD80]">
                      {item.step}
                    </p>
                    <h3 className="text-base font-semibold tracking-[-0.015em] text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm text-white/68 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <div
          id="contacto"
          className="scroll-mt-24 mt-14 pt-10 border-t border-white/12 flex flex-col sm:flex-row sm:items-end justify-between gap-6"
        >
          <div className="max-w-lg">
            <p className="text-xs font-medium text-[#C4AD80]">Atención directa en Honduras</p>
            <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-white mt-1.5 balance">
              ¿Dudás entre dos perfumes? Escribinos y elegimos juntos.
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={buildWhatsAppGeneralUrl(
                'Hola, estoy buscando un perfume y me gustaría una recomendación personalizada.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#1B6B4A] hover:bg-[#22825A] text-white text-xs font-semibold rounded-full transition-colors whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Hablar por WhatsApp</span>
            </a>

            <a
              href={STORE_CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-white/22 text-white text-xs font-medium rounded-full hover:border-[#C4AD80] transition-colors whitespace-nowrap"
            >
              <InstagramIcon className="w-4 h-4" />
              <span>Instagram</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
