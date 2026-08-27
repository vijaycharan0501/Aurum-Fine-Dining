/**
 * AURUM FINE DINING - Editorial Gallery & Interactive Lightbox
 */
import { restaurantConfig } from '../config.js';

export function initGallery() {
  const collageContainer = document.getElementById('gallery-collage');
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  if (!collageContainer) return;

  const { galleryImages } = restaurantConfig;
  let currentIndex = 0;

  // Render collage items with asymmetrical column classes
  collageContainer.innerHTML = galleryImages.map((img, index) => {
    let colClass = 'col-span-4';
    if (img.size === 'large') colClass = 'col-span-8';
    if (img.size === 'wide') colClass = 'col-span-6';
    if (img.size === 'square') colClass = 'col-span-4-sq';

    return `
      <div 
        class="gallery-item ${colClass} reveal-fade-up delay-${(index % 3 + 1) * 100}" 
        data-index="${index}"
        data-cursor="view"
      >
        <img 
          src="${img.url}" 
          alt="${img.title} - ${img.caption}" 
          loading="lazy"
          onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1000&q=80';"
        />
        <div class="gallery-overlay">
          <span class="gallery-category">${img.category}</span>
          <h4 class="gallery-title">${img.title}</h4>
        </div>
      </div>
    `;
  }).join('');

  // Lightbox Open Handler
  function openLightbox(index) {
    if (!lightboxModal) return;
    currentIndex = index;
    updateLightboxContent();
    lightboxModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  // Lightbox Close Handler
  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Update Lightbox Display
  function updateLightboxContent() {
    const item = galleryImages[currentIndex];
    if (!item) return;

    if (lightboxImg) lightboxImg.src = item.url;
    if (lightboxTitle) lightboxTitle.textContent = item.title;
    if (lightboxCaption) lightboxCaption.textContent = item.caption;
  }

  function showNext() {
    currentIndex = (currentIndex + 1) % galleryImages.length;
    updateLightboxContent();
  }

  function showPrev() {
    currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
    updateLightboxContent();
  }

  // Event Listeners
  collageContainer.querySelectorAll('.gallery-item').forEach(el => {
    el.addEventListener('click', () => {
      const idx = parseInt(el.dataset.index, 10);
      openLightbox(idx);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxNext) lightboxNext.addEventListener('click', showNext);
  if (lightboxPrev) lightboxPrev.addEventListener('click', showPrev);

  // Close on background click
  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal || e.target.classList.contains('lightbox-content')) {
        closeLightbox();
      }
    });
  }

  // Keyboard navigation
  window.addEventListener('keydown', (e) => {
    if (!lightboxModal || !lightboxModal.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showNext();
    if (e.key === 'ArrowLeft') showPrev();
  });
}
