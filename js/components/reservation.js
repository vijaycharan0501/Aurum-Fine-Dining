/**
 * AURUM FINE DINING - Table Reservation Component
 * Validation, WhatsApp smart booking message generation & confirmation modal
 */
import { restaurantConfig } from '../config.js';

export function initReservation() {
  const form = document.getElementById('reservation-form');
  const dateInput = document.getElementById('res-date');
  const timeSelect = document.getElementById('res-time');
  const seatingSelect = document.getElementById('res-seating');
  const whatsappReserveBtn = document.getElementById('res-whatsapp-btn');
  const modal = document.getElementById('reservation-confirmation-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalDoneBtn = document.getElementById('modal-done-btn');

  if (!form) return;

  const { reservationSettings, contact, brand } = restaurantConfig;

  // 1. Set minimum date to today (prevent past dates)
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    if (!dateInput.value) {
      dateInput.value = today;
    }
  }

  // 2. Populate Time Slots if empty
  if (timeSelect && timeSelect.options.length <= 1) {
    timeSelect.innerHTML = `
      <option value="" disabled selected>Select dining time</option>
      ${reservationSettings.timeSlots.map(slot => `<option value="${slot}">${slot}</option>`).join('')}
    `;
  }

  // 3. Populate Seating Options if empty
  if (seatingSelect && seatingSelect.options.length <= 1) {
    seatingSelect.innerHTML = `
      <option value="" disabled selected>Select preferred ambiance</option>
      ${reservationSettings.seatingOptions.map(opt => `<option value="${opt.id}">${opt.label}</option>`).join('')}
    `;
  }

  // Helper to extract current form data
  function getFormData() {
    const name = document.getElementById('res-name')?.value.trim() || '';
    const phone = document.getElementById('res-phone')?.value.trim() || '';
    const email = document.getElementById('res-email')?.value.trim() || '';
    const date = dateInput?.value || '';
    const time = timeSelect?.value || '';
    const guests = form.querySelector('input[name="guests"]:checked')?.value || '2';
    const seating = seatingSelect?.options[seatingSelect.selectedIndex]?.text || 'Main Dining Hall';
    const notes = document.getElementById('res-notes')?.value.trim() || '';

    return { name, phone, email, date, time, guests, seating, notes };
  }

  // WhatsApp Smart Message Generator
  function generateWhatsAppUrl(data) {
    let message = `Hello *${brand.fullName}*,\n\nI would like to request a table reservation with the following details:\n`;
    if (data.name) message += `• *Name:* ${data.name}\n`;
    if (data.guests) message += `• *Guests:* ${data.guests} Persons\n`;
    if (data.date) message += `• *Date:* ${data.date}\n`;
    if (data.time) message += `• *Time:* ${data.time}\n`;
    if (data.seating && !data.seating.includes('Select')) message += `• *Seating Preference:* ${data.seating}\n`;
    if (data.notes) message += `• *Special Requests:* ${data.notes}\n`;
    message += `\nPlease let me know table availability. Thank you!`;

    return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  // Update WhatsApp CTA dynamically as user types
  if (whatsappReserveBtn) {
    const updateWhatsAppHref = () => {
      const data = getFormData();
      whatsappReserveBtn.href = generateWhatsAppUrl(data);
    };

    form.addEventListener('input', updateWhatsAppHref);
    form.addEventListener('change', updateWhatsAppHref);
    updateWhatsAppHref();
  }

  // Form Validation & Submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;
    const data = getFormData();

    // Validate Name
    const nameGroup = document.getElementById('res-name')?.closest('.form-group');
    if (!data.name || data.name.length < 2) {
      nameGroup?.classList.add('has-error');
      isValid = false;
    } else {
      nameGroup?.classList.remove('has-error');
    }

    // Validate Phone
    const phoneGroup = document.getElementById('res-phone')?.closest('.form-group');
    const phoneRegex = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/;
    if (!data.phone || !phoneRegex.test(data.phone.replace(/\s+/g, ''))) {
      phoneGroup?.classList.add('has-error');
      isValid = false;
    } else {
      phoneGroup?.classList.remove('has-error');
    }

    // Validate Email
    const emailGroup = document.getElementById('res-email')?.closest('.form-group');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailRegex.test(data.email)) {
      emailGroup?.classList.add('has-error');
      isValid = false;
    } else {
      emailGroup?.classList.remove('has-error');
    }

    // Validate Time
    const timeGroup = timeSelect?.closest('.form-group');
    if (!data.time) {
      timeGroup?.classList.add('has-error');
      isValid = false;
    } else {
      timeGroup?.classList.remove('has-error');
    }

    if (!isValid) return;

    // Show loading state on button
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span>Securing Table...</span>';
    submitBtn.disabled = true;

    // Simulate luxury booking response
    setTimeout(() => {
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
      showConfirmationModal(data);
      form.reset();
    }, 900);
  });

  // Modal display logic
  function showConfirmationModal(data) {
    if (!modal) return;

    const bookingCode = `AURUM-${Math.floor(1000 + Math.random() * 9000)}`;
    const summaryContainer = document.getElementById('modal-summary-details');

    if (summaryContainer) {
      summaryContainer.innerHTML = `
        <div style="background-color: var(--color-bg-elevated); border: 1px solid var(--color-border); padding: 1.25rem; border-radius: var(--radius-xs); margin: 1.5rem 0;">
          <div style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--color-border); padding-bottom: 0.75rem; margin-bottom: 0.75rem;">
            <span style="font-size: 0.75rem; text-transform: uppercase; color: var(--color-text-muted); letter-spacing: var(--tracking-wider);">Booking Reference</span>
            <span style="font-family: var(--font-serif); font-size: 1.15rem; color: var(--color-accent); font-weight: bold;">${bookingCode}</span>
          </div>
          <p style="font-size: 0.9rem; color: var(--color-text-primary); margin-bottom: 0.35rem;"><strong>Guest Name:</strong> ${data.name}</p>
          <p style="font-size: 0.9rem; color: var(--color-text-primary); margin-bottom: 0.35rem;"><strong>Party Size:</strong> ${data.guests} Guests</p>
          <p style="font-size: 0.9rem; color: var(--color-text-primary); margin-bottom: 0.35rem;"><strong>Date & Time:</strong> ${data.date} at ${data.time}</p>
          <p style="font-size: 0.9rem; color: var(--color-text-primary);"><strong>Preferred Ambiance:</strong> ${data.seating}</p>
        </div>
      `;
    }

    const modalWaBtn = document.getElementById('modal-whatsapp-confirm');
    if (modalWaBtn) {
      modalWaBtn.href = generateWhatsAppUrl(data);
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modalDoneBtn) modalDoneBtn.addEventListener('click', closeModal);

  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
}
