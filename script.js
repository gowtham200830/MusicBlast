// Festival opens on October 16, 2027 at noon in Goa (UTC+5:30).
const eventDate = new Date('2027-10-16T12:00:00+05:30');
const pad = (n) => String(n).padStart(2, '0');

function updateCountdown() {
  const remaining = Math.max(0, eventDate.getTime() - Date.now());
  const seconds = Math.floor(remaining / 1000);
  document.querySelector('#days').textContent = String(Math.floor(seconds / 86400)).padStart(3, '0');
  document.querySelector('#hours').textContent = pad(Math.floor(seconds / 3600) % 24);
  document.querySelector('#minutes').textContent = pad(Math.floor(seconds / 60) % 60);
  document.querySelector('#seconds').textContent = pad(seconds % 60);
}
updateCountdown();
setInterval(updateCountdown, 1000);

const form = document.querySelector('#registration-form');
const message = document.querySelector('#form-message');

function showError(text, field) {
  message.textContent = text;
  message.classList.remove('success');
  if (field) field.focus();
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const name = String(data.get('name') || '').trim();
  const email = String(data.get('email') || '').trim();
  const phone = String(data.get('phone') || '').trim();
  const ticket = String(data.get('ticket') || '');
  const nameField = form.elements.name;
  const emailField = form.elements.email;
  const phoneField = form.elements.phone;
  const ticketField = form.elements.ticket;

  if (name.length < 2 || !/[\p{L}]/u.test(name)) return showError('Please enter your name (at least 2 characters).', nameField);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return showError('Please enter a valid email address.', emailField);
  if (!/^\+?[\d\s().-]{7,20}$/.test(phone) || phone.replace(/\D/g, '').length < 7) return showError('Please enter a valid phone number with at least 7 digits.', phoneField);
  if (!['day', 'weekend', 'vip'].includes(ticket)) return showError('Please choose a festival pass.', ticketField);

  // Keep the registration on this device so the confirmation page can display it.
  const registration = { name, email, ticket, updates: data.get('updates') === 'yes' };
  try {
    sessionStorage.setItem('musicblastRegistration', JSON.stringify(registration));
  } catch {
    return showError('Your browser could not save this registration. Please enable session storage and try again.');
  }
  window.location.href = 'confirmation.html';
});

form.addEventListener('input', () => {
  message.textContent = '';
  message.classList.remove('success');
});
