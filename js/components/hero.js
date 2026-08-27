/**
 * AURUM FINE DINING - Cinematic Hero Component
 */

export function initHero() {
  const heroSection = document.querySelector('.hero-section');
  if (!heroSection) return;

  // Trigger entrance classes
  window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
      heroSection.classList.add('loaded');
    }, 100);
  });

  // Scroll down indicator click
  const scrollIndicator = document.querySelector('.hero-scroll-indicator');
  if (scrollIndicator) {
    scrollIndicator.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = scrollIndicator.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }
}
