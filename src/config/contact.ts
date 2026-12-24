export const STORE_CONTACT = {
  brandName: 'La Casa del Perfume',
  whatsappDisplay: '+504 9533-4055',
  whatsappDigits: '50495334055',
  instagramHandle: '@lacasadelperfume_hn',
  instagramUrl: 'https://www.instagram.com/lacasadelperfume_hn?avpt=MTI1bDgwcXhrNmN0cw==',
  country: 'Honduras',
  lastUpdated: '19 de diciembre de 2026',
} as const;

export function formatLempiras(amount: number): string {
  return `L ${amount.toLocaleString('en-US')}`;
}

export function buildWhatsAppGeneralUrl(customMessage?: string): string {
  const message =
    customMessage ??
    'Hola, La Casa del Perfume. Quisiera recibir asesoría para elegir una fragancia y consultar disponibilidad.';
  return `https://wa.me/${STORE_CONTACT.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export interface WhatsAppFragranceInput {
  brand: string;
  name: string;
  concentration: string;
  volumeMl: number;
  price: number;
}

export function buildWhatsAppInquiryUrl(item: WhatsAppFragranceInput): string {
  const message = [
    'Hola, La Casa del Perfume. Quisiera consultar existencia de:',
    `• ${item.brand} ${item.name} (${item.concentration} · ${item.volumeMl} ml)`,
    `• Precio de referencia: ${formatLempiras(item.price)}`,
    '¿Está disponible para entrega o envío en Honduras?',
  ].join('\n');
  return `https://wa.me/${STORE_CONTACT.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export interface WhatsAppOrderItem extends WhatsAppFragranceInput {
  quantity: number;
}

export interface OrderCustomerDetails {
  name: string;
  city: string;
  notes: string;
}

export function buildOrderMessage(
  items: WhatsAppOrderItem[],
  customer: OrderCustomerDetails
): string {
  const subtotal = items.reduce((sum, entry) => sum + entry.price * entry.quantity, 0);
  const lines: string[] = [
    'Hola, La Casa del Perfume. Me gustaría consultar disponibilidad y confirmar este pedido:',
    '',
  ];

  items.forEach((entry) => {
    const lineTotal = entry.price * entry.quantity;
    lines.push(
      `• ${entry.quantity}x ${entry.brand} ${entry.name} (${entry.concentration} · ${entry.volumeMl} ml) — ${formatLempiras(lineTotal)}`
    );
  });

  lines.push('');
  lines.push(`Subtotal de referencia: ${formatLempiras(subtotal)}`);

  if (customer.name.trim()) {
    lines.push(`Nombre: ${customer.name.trim()}`);
  }
  if (customer.city.trim()) {
    lines.push(`Ciudad / Zona de envío: ${customer.city.trim()}`);
  }
  if (customer.notes.trim()) {
    lines.push(`Nota: ${customer.notes.trim()}`);
  }

  lines.push('');
  lines.push('Quedo atento a la confirmación de existencia, precio final y costo de envío.');
  return lines.join('\n');
}

export function buildWhatsAppOrderUrl(
  items: WhatsAppOrderItem[],
  customer: OrderCustomerDetails
): string {
  const message = buildOrderMessage(items, customer);
  return `https://wa.me/${STORE_CONTACT.whatsappDigits}?text=${encodeURIComponent(message)}`;
}
