/**
 * AURUM FINE DINING - Custom Magnetic Luxury Cursor
 */

export function initCustomCursor() {
  // Disable on touch devices or small screens
  if (window.matchMedia('(hover: none) and (pointer: coarse)').matches || window.innerWidth < 1024) {
    return;
  }

  // Check reduced motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  const cursorDot = document.createElement('div');
  cursorDot.className = 'custom-cursor';

  const cursorFollower = document.createElement('div');
  cursorFollower.className = 'custom-cursor-follower';

  document.body.appendChild(cursorDot);
  document.body.appendChild(cursorFollower);

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let followerX = mouseX;
  let followerY = mouseY;
  let isVisible = false;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    cursorDot.style.left = `${mouseX}px`;
    cursorDot.style.top = `${mouseY}px`;

    if (!isVisible) {
      cursorDot.style.opacity = '1';
      cursorFollower.style.opacity = '1';
      isVisible = true;
    }
  });

  // Smooth lerp loop for the follower ring
  function animateFollower() {
    followerX += (mouseX - followerX) * 0.18;
    followerY += (mouseY - followerY) * 0.18;

    cursorFollower.style.left = `${followerX}px`;
    cursorFollower.style.top = `${followerY}px`;

    requestAnimationFrame(animateFollower);
  }
  requestAnimationFrame(animateFollower);

  // Attach hover states dynamically
  document.addEventListener('mouseover', (e) => {
    const target = e.target.closest('a, button, .clickable, input, select, textarea');
    const viewTarget = e.target.closest('.gallery-item, [data-cursor="view"]');
    const actionTarget = e.target.closest('.btn-primary, [data-cursor="action"]');

    if (viewTarget) {
      document.body.classList.remove('cursor-hover', 'cursor-action');
      document.body.classList.add('cursor-view');
    } else if (actionTarget) {
      document.body.classList.remove('cursor-hover', 'cursor-view');
      document.body.classList.add('cursor-action');
    } else if (target) {
      document.body.classList.remove('cursor-view', 'cursor-action');
      document.body.classList.add('cursor-hover');
    } else {
      document.body.classList.remove('cursor-hover', 'cursor-view', 'cursor-action');
    }
  });

  document.addEventListener('mouseleave', () => {
    cursorDot.style.opacity = '0';
    cursorFollower.style.opacity = '0';
    isVisible = false;
  });
}
