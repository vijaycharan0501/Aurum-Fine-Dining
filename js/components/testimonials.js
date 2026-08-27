/**
 * AURUM FINE DINING - Testimonial Slider Component
 */
import { restaurantConfig } from '../config.js';

export function initTestimonials() {
  const container = document.getElementById('testimonials-slider-container');
  const prevBtn = document.getElementById('testimonial-prev');
  const nextBtn = document.getElementById('testimonial-next');
  const counter = document.getElementById('testimonial-counter');

  if (!container) return;

  const { testimonials } = restaurantConfig;
  let currentIndex = 0;
  let autoplayTimer = null;

  // Render testimonial slides
  container.innerHTML = testimonials.map((t, idx) => `
    <div class="testimonial-slide ${idx === 0 ? 'active' : ''}" data-index="${idx}">
      <div class="testimonial-stars">
        ${'★'.repeat(t.rating)}
      </div>
      <blockquote class="testimonial-quote">
        “${t.quote}”
      </blockquote>
      <div class="testimonial-meta">
        <div>
          <cite class="testimonial-author">${t.author}</cite>
          <p class="testimonial-role">${t.role}</p>
        </div>
        <span class="badge badge-accent">${t.date}</span>
      </div>
    </div>
  `).join('');

  const slides = container.querySelectorAll('.testimonial-slide');

  function updateSlider(index) {
    slides.forEach((slide, idx) => {
      slide.classList.toggle('active', idx === index);
    });

    if (counter) {
      const currentFormatted = String(index + 1).padStart(2, '0');
      const totalFormatted = String(testimonials.length).padStart(2, '0');
      counter.textContent = `${currentFormatted} / ${totalFormatted}`;
    }
  }

  function goToNext() {
    currentIndex = (currentIndex + 1) % testimonials.length;
    updateSlider(currentIndex);
  }

  function goToPrev() {
    currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
    updateSlider(currentIndex);
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      stopAutoplay();
      goToNext();
      startAutoplay();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      stopAutoplay();
      goToPrev();
      startAutoplay();
    });
  }

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(goToNext, 6000);
  }

  function stopAutoplay() {
    if (autoplayTimer) clearInterval(autoplayTimer);
  }

  // Pause on hover
  container.addEventListener('mouseenter', stopAutoplay);
  container.addEventListener('mouseleave', startAutoplay);

  // Initialize
  updateSlider(0);
  startAutoplay();
}
