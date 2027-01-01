/* IMPORTANT: Replace this with your existing deployed Google Apps Script URL ending in /exec. */
const RSVP_URL = 'https://script.google.com/macros/s/AKfycbyo2x6p3xbajX7DIqG-X9kUEDEa6ZNB_cF8d9QdLURV51KaSGy2vTqbV1KjpB1kfOgC/exec';

const song = document.getElementById('song');
const musicButton = document.getElementById('music');

if (song && musicButton) {
  musicButton.addEventListener('click', async () => {
    if (!song.paused) {
      song.pause();
      musicButton.textContent = '♫';
      musicButton.setAttribute('aria-label', 'Музыканы қосу');
      return;
    }
    try {
      await song.play();
      musicButton.textContent = 'Ⅱ';
      musicButton.setAttribute('aria-label', 'Музыканы тоқтату');
    } catch (error) {
      console.error('Audio playback failed:', error);
      alert('Музыканы қосу мүмкін болмады. music.mp3 файлын тексеріңіз.');
    }
  });
}

/* A browser allows music after a visitor taps a button. */
const openInvite = document.querySelector('.open-invite');
if (openInvite && song && musicButton) {
  openInvite.addEventListener('click', () => {
    if (song.paused) {
      song.play().then(() => {
        musicButton.textContent = 'Ⅱ';
        musicButton.setAttribute('aria-label', 'Музыканы тоқтату');
      }).catch(() => {
        /* The top music button remains available if autoplay is blocked. */
      });
    }
  });
}

/* February 2027 calendar: starts on Monday; highlight February 5. */
const calendar = document.getElementById('calendar');
if (calendar) {
  const weekdays = ['Дс', 'Сс', 'Ср', 'Бс', 'Жм', 'Сб', 'Жс'];
  weekdays.forEach((day) => {
    const cell = document.createElement('div');
    cell.className = 'weekday';
    cell.textContent = day;
    calendar.appendChild(cell);
  });
  for (let day = 1; day <= 28; day += 1) {
    const cell = document.createElement('div');
    cell.textContent = String(day);
    if (day === 5) {
      cell.className = 'selected';
      cell.setAttribute('aria-label', '5 ақпан — мерейтой');
    }
    calendar.appendChild(cell);
  }
}

/* Event time is Almaty time (UTC+5): 5 February 2027, 19:00. */
const countdown = document.getElementById('count');
const eventDate = new Date('2027-02-05T19:00:00+05:00');
function updateCountdown() {
  if (!countdown) return;
  const remaining = Math.max(0, Math.floor((eventDate.getTime() - Date.now()) / 1000));
  const values = [
    Math.floor(remaining / 86400),
    Math.floor((remaining % 86400) / 3600),
    Math.floor((remaining % 3600) / 60),
    remaining % 60
  ];
  const labels = ['күн', 'сағат', 'минут', 'секунд'];
  countdown.replaceChildren();
  values.forEach((value, index) => {
    const box = document.createElement('div');
    const number = document.createElement('strong');
    const label = document.createElement('small');
    number.textContent = String(value).padStart(2, '0');
    label.textContent = labels[index];
    box.append(number, label);
    countdown.appendChild(box);
  });
}
updateCountdown();
window.setInterval(updateCountdown, 1000);

/* RSVP form submits to Google Apps Script through a hidden iframe. */
const form = document.getElementById('rsvp-form');
const statusText = document.getElementById('rsvp-status');
const responseFrame = document.getElementById('rsvp-target');

if (form && statusText && responseFrame) {
  const submitButton = form.querySelector('button[type="submit"]');
  let pendingRequestId = null;
  let timeoutId = null;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(RSVP_URL)) {
      statusText.textContent = 'Google Apps Script сілтемесін script.js ішіне енгізіңіз.';
      return;
    }

    const requestId = (window.crypto && crypto.randomUUID)
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(16).slice(2)}-${Math.random().toString(16).slice(2)}`;
    pendingRequestId = requestId;

    const payload = new FormData(form);
    payload.set('requestId', requestId);
    if (!payload.has('wish')) payload.set('wish', '');

    const postForm = document.createElement('form');
    postForm.method = 'POST';
    postForm.action = RSVP_URL;
    postForm.target = 'rsvp-target';
    postForm.hidden = true;

    for (const [key, value] of payload.entries()) {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = key;
      input.value = String(value);
      postForm.appendChild(input);
    }

    document.body.appendChild(postForm);
    submitButton.disabled = true;
    statusText.textContent = 'Жауабыңыз жіберілуде…';
    postForm.submit();
    postForm.remove();

    window.clearTimeout(timeoutId);
    timeoutId = window.setTimeout(() => {
      if (pendingRequestId !== requestId) return;
      pendingRequestId = null;
      submitButton.disabled = false;
      statusText.textContent = 'Жауап расталмады. Google Sheets кестесін тексеріп, қайта көріңіз.';
    }, 30000);
  });

  window.addEventListener('message', (event) => {
    const data = event.data;
    if (!data || typeof data !== 'object' || data.requestId !== pendingRequestId) return;
    window.clearTimeout(timeoutId);
    pendingRequestId = null;
    submitButton.disabled = false;

    if (data.ok) {
      form.reset();
      statusText.textContent = 'Рақмет! Жауабыңыз қабылданды.';
    } else {
      statusText.textContent = 'Қате орын алды. Кейінірек қайта көріңіз.';
    }
  });
}
