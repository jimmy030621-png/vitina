import { siteConfig } from '@/data/site';

export function generateWhatsAppLink(
  message?: string,
  productName?: string
): string {
  const phone = siteConfig.whatsapp.number;
  let text = message || siteConfig.whatsapp.defaultMessage;

  if (productName) {
    text = `Hi VITILAN! I'm interested in the ${productName}. Can you give me more details about price, availability and shipping?`;
  }

  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}
