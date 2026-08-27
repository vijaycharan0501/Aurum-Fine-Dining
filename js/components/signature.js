/**
 * AURUM FINE DINING - Signature Creations Component (Light Luxury Layout)
 */
import { restaurantConfig } from '../config.js';

export function initSignatureCreations() {
  const container = document.getElementById('signature-dishes-grid');
  if (!container) return;

  const { signatureCreations } = restaurantConfig;

  container.innerHTML = signatureCreations.map((dish, index) => `
    <article class="signature-dish-item reveal-fade-up delay-${(index + 1) * 100}">
      <div class="signature-dish-media" data-cursor="view">
        <img 
          src="${dish.image}" 
          alt="${dish.name} - ${dish.shortDescription}" 
          loading="lazy"
          onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80';"
        />
        <span class="signature-dish-number">${dish.number}</span>
      </div>
      <div class="signature-dish-info">
        <div>
          <div class="signature-dish-header">
            <h3 class="signature-dish-name">${dish.name}</h3>
            <span class="signature-dish-price">${dish.priceFormatted}</span>
          </div>
          <p class="signature-dish-desc">${dish.shortDescription}</p>
        </div>
        <div class="signature-dish-footer">
          <div class="dietary-tag">
            <span class="diet-indicator ${dish.isVeg ? 'veg' : 'non-veg'}"></span>
            <span>${dish.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}</span>
          </div>
          <a href="menu.html?category=${dish.category.toLowerCase()}" class="btn-text">
            <span>Explore</span>
          </a>
        </div>
      </div>
    </article>
  `).join('');
}
