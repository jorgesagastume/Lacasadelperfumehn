import { Gift, MessageCircleHeart, ShieldCheck, Truck } from 'lucide-react';
import { buildWhatsAppGeneralUrl, STORE_CONTACT } from '../config/contact';
import { InstagramIcon, WhatsAppIcon } from './Icons';

const BENEFITS = [
  {
    icon: ShieldCheck,
    title: 'Originales garantizados',
    description: 'Cada perfume es auténtico, sellado y listo para ofrecer la fijación que esperás.',
  },
  {
    icon: Gift,
    title: 'Listos para regalar',
    description: 'Incluimos bolsa de presentación elegante para que tu detalle sorprenda desde el primer momento.',
  },
  {
    icon: MessageCircleHeart,
    title: 'Te ayudamos a elegir',
    description: 'Contanos qué aromas te gustan o para quién es y te recomendamos las mejores opciones.',
  },
  {
    icon: Truck,
    title: 'Envíos a todo Honduras',
    description: 'Coordinamos tu entrega rápida y segura en Tegucigalpa, San Pedro Sula y el resto del país.',
  },
];

export function HowToOrder() {
  return (
    <section
      id="como-pedir"
      className="scroll-mt-20 bg-[#151E38] text-white py-20 lg:py-24"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C4AD80]">
            Comprá con confianza
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-[-0.025em] mt-2 balance">
            Tu próximo aroma, sin complicaciones
          </h2>
          <p className="text-sm sm:text-[15px] text-white/70 leading-relaxed mt-3">
            Elegí tus favoritos, envianos tu consulta por WhatsApp y confirmamos existencia y entrega directo contigo.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BENEFITS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-3xl bg-white/[0.045] border border-white/10 p-6 space-y-3 hover:border-[#C4AD80]/45 transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-[#C4AD80]/15 text-[#C4AD80] flex items-center justify-center">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-base font-semibold tracking-[-0.015em] text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-white/68 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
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
