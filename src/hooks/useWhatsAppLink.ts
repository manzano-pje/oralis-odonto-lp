import { clinicConfig } from '../data/clinicData';

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage || clinicConfig.defaultWhatsappMessage;
  return `https://wa.me/${clinicConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
