/**
 * AURUM FINE DINING - Main Application Bootstrap
 */
import { restaurantConfig } from './config.js';
import { initNavbar } from './components/navbar.js';
import { initCustomCursor } from './components/cursor.js';
import { initHero } from './components/hero.js';
import { initSignatureCreations } from './components/signature.js';
import { initMenu } from './components/menu.js';
import { initGallery } from './components/gallery.js';
import { initTestimonials } from './components/testimonials.js';
import { initReservation } from './components/reservation.js';
import { initContact } from './components/contact.js';
import { initWhatsApp } from './components/whatsapp.js';
import { initScrollAnimations } from './components/animations.js';

// Global Image Fallback & Skeleton Loader handler
function initImageSafety() {
  const fallbackDataUrl = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600' viewBox='0 0 800 600'%3E%3Crect width='800' height='600' fill='%23151515'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='serif' font-size='24' fill='%23C9A45C'%3EAURUM FINE DINING%3C/text%3E%3C/svg%3E";

  document.querySelectorAll('img').forEach(img => {
    // Add loaded listener
    if (img.complete && img.naturalHeight !== 0) {
      img.classList.add('img-loaded');
    } else {
      img.classList.add('img-loading');
      img.addEventListener('load', () => {
        img.classList.remove('img-loading');
        img.classList.add('img-loaded');
      });
      img.addEventListener('error', () => {
        img.classList.remove('img-loading');
        img.src = fallbackDataUrl;
      });
    }
  });
}

// Populate Dynamic Config Text Across Placeholders
function populateBrandData() {
  const { brand, contact, openingHours } = restaurantConfig;

  document.querySelectorAll('[data-bind="brand.fullName"]').forEach(el => el.textContent = brand.fullName);
  document.querySelectorAll('[data-bind="brand.tagline"]').forEach(el => el.textContent = brand.tagline);
  document.querySelectorAll('[data-bind="brand.subheading"]').forEach(el => el.textContent = brand.subheading);
  document.querySelectorAll('[data-bind="contact.phone"]').forEach(el => {
    el.textContent = contact.phoneDisplay;
    if (el.tagName === 'A') el.href = `tel:${contact.phone.replace(/\s+/g, '')}`;
  });
  document.querySelectorAll('[data-bind="contact.email"]').forEach(el => {
    el.textContent = contact.email;
    if (el.tagName === 'A') el.href = `mailto:${contact.email}`;
  });
  document.querySelectorAll('[data-bind="contact.address"]').forEach(el => {
    el.textContent = `${contact.address.line1}, ${contact.address.city}`;
  });
  document.querySelectorAll('[data-bind="hours.weekdays"]').forEach(el => el.textContent = openingHours.weekdays.fullRange);
  document.querySelectorAll('[data-bind="hours.weekends"]').forEach(el => el.textContent = openingHours.weekends.fullRange);
}

// Master Initialization
document.addEventListener('DOMContentLoaded', () => {
  populateBrandData();
  initCustomCursor();
  initNavbar();
  initHero();
  initSignatureCreations();
  initMenu();
  initGallery();
  initTestimonials();
  initReservation();
  initContact();
  initWhatsApp();
  initScrollAnimations();
  initImageSafety();

  console.log('AURUM Fine Dining - Experience Initialized');
});
