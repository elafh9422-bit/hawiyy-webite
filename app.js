const gateScreen = document.getElementById('gate-screen');
const siteContent = document.getElementById('site-content');
const accessForm = document.getElementById('access-form');
const contactInput = document.getElementById('contact-input');
const userBadge = document.getElementById('user-badge');
const logoutBtn = document.getElementById('logout-btn');

const STORAGE_KEY = 'hawiyya_member';

function showSite(contact) {
  userBadge.textContent = `أهلاً • ${contact}`;
  gateScreen.classList.add('hidden');
  siteContent.classList.remove('hidden');
}

function showGate() {
  siteContent.classList.add('hidden');
  gateScreen.classList.remove('hidden');
}

const savedContact = localStorage.getItem(STORAGE_KEY);
if (savedContact) {
  showSite(savedContact);
}

accessForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const value = contactInput.value.trim();
  if (!value) return;
  localStorage.setItem(STORAGE_KEY, value);
  showSite(value);
});

logoutBtn.addEventListener('click', () => {
  localStorage.removeItem(STORAGE_KEY);
  contactInput.value = '';
  showGate();
});

// العدّاد التنازلي ليوم 2 يناير 2027 (بتوقيت كيجالي +02:00)
const launchDate = new Date('2027-01-02T00:00:00+02:00').getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const distance = launchDate - now;

  if (distance <= 0) {
    document.getElementById('countdown').innerHTML =
      '<p style="font-weight:700;color:#4a3728;">تم الإطلاق! أهلاً بكم في هوية</p>';
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById('days').textContent = String(days).padStart(2, '0');
  document.getElementById('hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 1000);