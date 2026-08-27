/**
 * AURUM FINE DINING - Contact & Real-Time Operating Status Component
 */
import { restaurantConfig } from '../config.js';

export function initContact() {
  const statusPills = document.querySelectorAll('.dynamic-status-pill');
  const { openingHours, contact } = restaurantConfig;

  // Real-time calculation of Open/Closed state
  function updateOpenStatus() {
    const now = new Date();
    const day = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 5 = Friday, 6 = Saturday
    const currentHour = now.getHours() + now.getMinutes() / 60;

    const isWeekend = (day === 0 || day === 5 || day === 6); // Fri, Sat, Sun
    const schedule = isWeekend ? openingHours.weekends : openingHours.weekdays;

    const isOpen = currentHour >= schedule.startHour && currentHour < schedule.endHour;

    statusPills.forEach(pill => {
      if (isOpen) {
        pill.className = 'status-pill open';
        pill.innerHTML = `<span>OPEN NOW &bull; Closes ${isWeekend ? '11:30 PM' : '10:30 PM'}</span>`;
      } else {
        pill.className = 'status-pill closed';
        pill.innerHTML = `<span>CLOSED NOW &bull; Opens 11:30 AM</span>`;
      }
    });
  }

  updateOpenStatus();
  // Check every 60 seconds
  setInterval(updateOpenStatus, 60000);

  // Address copy interaction
  const copyAddressBtn = document.getElementById('copy-address-btn');
  if (copyAddressBtn) {
    copyAddressBtn.addEventListener('click', () => {
      const fullAddress = `${contact.address.line1}, ${contact.address.line2}, ${contact.address.city}, ${contact.address.postalCode}`;
      navigator.clipboard.writeText(fullAddress).then(() => {
        copyAddressBtn.textContent = 'Copied to Clipboard!';
        setTimeout(() => {
          copyAddressBtn.textContent = 'Copy Full Address';
        }, 2500);
      });
    });
  }
}
