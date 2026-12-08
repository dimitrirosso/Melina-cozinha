import { MENU_CATEGORIES, type MenuCategory, type MenuCategoryId } from '../data/menu';
import { RESTAURANT_INFO } from '../data/restaurant';

export type WhatsAppIntent = 'reservation' | 'menu' | 'contact' | 'desserts';

export const WHATSAPP_MESSAGES: Record<WhatsAppIntent, string> = {
  reservation:
    'Olá! Gostaria de consultar a disponibilidade para fazer uma reserva no Melina Cozinha e Vinho.',
  menu: 'Olá! Gostaria de obter mais informações sobre o cardápio do Melina.',
  contact:
    'Olá! Gostaria de falar com a equipe do Melina Cozinha e Vinho.',
  desserts:
    'Olá! Gostaria de consultar as opções de sobremesas e bebidas disponíveis hoje no Melina.',
};

export function buildWhatsAppUrl(intent: WhatsAppIntent, customMessage?: string): string {
  const message = (customMessage ?? WHATSAPP_MESSAGES[intent]).trim();
  return `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildGoogleMapsDirectionsUrl(address: string = RESTAURANT_INFO.mapsQuery): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;
}

export function buildGoogleMapsEmbedUrl(address: string = RESTAURANT_INFO.mapsQuery): string {
  return `https://maps.google.com/maps?q=${encodeURIComponent(address)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
}

export function buildGoogleReviewsSearchUrl(
  query: string = RESTAURANT_INFO.googleReviewsQuery
): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function formatMenuPrice(price: number | null, fallbackNote?: string): string {
  if (price === null) {
    return fallbackNote ?? 'Consulte';
  }
  return `R$ ${Math.round(price)}`;
}

export function getVisibleMenuCategories(
  activeCategory: MenuCategoryId,
  showAll: boolean,
  categories: MenuCategory[] = MENU_CATEGORIES
): MenuCategory[] {
  if (showAll) {
    return categories;
  }
  const found = categories.find((cat) => cat.id === activeCategory);
  return found ? [found] : categories.slice(0, 1);
}

export function countConfirmedDishes(categories: MenuCategory[] = MENU_CATEGORIES): number {
  return categories
    .filter((cat) => cat.layout === 'dishes')
    .reduce((total, cat) => total + cat.items.length, 0);
}
