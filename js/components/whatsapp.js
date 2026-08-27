/**
 * AURUM FINE DINING - Floating WhatsApp Component
 */
import { restaurantConfig } from '../config.js';

export function initWhatsApp() {
  const { contact, brand } = restaurantConfig;
  const whatsappButtons = document.querySelectorAll('[data-whatsapp-action]');

  const defaultInquiryMessage = encodeURIComponent(
    `Hello ${brand.fullName}, I would like to inquire about dining availability and reservations.`
  );

  whatsappButtons.forEach(btn => {
    const action = btn.dataset.whatsappAction;
    let href = `https://wa.me/${contact.whatsappNumber}?text=${defaultInquiryMessage}`;

    if (action === 'menu') {
      const menuMsg = encodeURIComponent(`Hello ${brand.fullName}, I would like to inquire about today's Chef Specials and dietary accommodations.`);
      href = `https://wa.me/${contact.whatsappNumber}?text=${menuMsg}`;
    }

    btn.setAttribute('href', href);
    btn.setAttribute('target', '_blank');
    btn.setAttribute('rel', 'noopener noreferrer');
  });
}
