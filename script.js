'use strict';

// Номер варіанта (порядковий номер у журналі групи)
const VARIANT = 16;
// Затримка перед показом модального вікна: 1 хвилина
const MODAL_DELAY = 60000;

/* ==========================================================
   1. Зберігання даних про ОС і браузер у localStorage
   ========================================================== */
function collectSystemInfo() {
  const uaData = navigator.userAgentData;
  return {
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    uaPlatform: uaData ? uaData.platform : 'недоступно',
    uaBrands: uaData ? uaData.brands.map((b) => `${b.brand} ${b.version}`).join(', ') : 'недоступно',
    vendor: navigator.vendor,
    language: navigator.language,
    languages: navigator.languages.join(', '),
    cookieEnabled: String(navigator.cookieEnabled),
    onLine: String(navigator.onLine),
    cpuCores: String(navigator.hardwareConcurrency),
    deviceMemoryGB: String(navigator.deviceMemory ?? 'недоступно'),
    screenSize: `${screen.width}x${screen.height}`,
    colorDepth: String(screen.colorDepth),
    windowSize: `${window.innerWidth}x${window.innerHeight}`,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  };
}

function saveSystemInfo() {
  const info = collectSystemInfo();
  Object.entries(info).forEach(([key, value]) => {
    localStorage.setItem(key, value);
  });
}

/* Відображення всієї інформації з localStorage у футері */
function renderStorage() {
  const box = document.getElementById('system-info');
  box.innerHTML = '';

  const table = document.createElement('table');
  const keys = [];
  for (let i = 0; i < localStorage.length; i++) {
    keys.push(localStorage.key(i));
  }
  keys.sort();

  keys.forEach((key) => {
    const row = document.createElement('tr');
    const th = document.createElement('th');
    const td = document.createElement('td');
    th.textContent = key;
    td.textContent = localStorage.getItem(key);
    row.append(th, td);
    table.append(row);
  });
  box.append(table);
}

/* ==========================================================
   2. Відгуки з сервера (JSONPlaceholder)
   ========================================================== */
async function loadReviews() {
  const list = document.getElementById('reviews-list');
  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`
    );
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const comments = await response.json();

    list.innerHTML = '';
    // Відображення у порядку отримання
    comments.forEach((comment) => {
      const card = document.createElement('article');
      card.className = 'review';

      const name = document.createElement('h3');
      name.textContent = comment.name;

      const email = document.createElement('p');
      email.className = 'review-email';
      email.textContent = comment.email;

      const body = document.createElement('p');
      body.textContent = comment.body;

      card.append(name, email, body);
      list.append(card);
    });
  } catch (error) {
    list.textContent = `Не вдалося завантажити відгуки: ${error.message}`;
  }
}

/* ==========================================================
   3. Модальне вікно форми зворотного зв'язку (через 1 хвилину)
   ========================================================== */
function initModal() {
  const modal = document.getElementById('modal');
  const closeBtn = document.getElementById('modal-close');

  function closeModal() {
    modal.hidden = true;
    // Запам'ятовуємо, що користувач закрив вікно (на час сесії)
    sessionStorage.setItem('modalClosed', '1');
  }

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  });

  // Якщо вікно вже закривали під час цієї сесії — не показуємо знову
  if (sessionStorage.getItem('modalClosed')) {
    return;
  }
  setTimeout(() => {
    modal.hidden = false;
  }, MODAL_DELAY);
}

/* ==========================================================
   4. Денна / нічна тема
   ========================================================== */
const THEME_KEY = 'themeManual';
let currentTheme = 'light';

// Денна тема: 07:00–21:00, нічна — увесь інший час
function getAutoTheme() {
  const hours = new Date().getHours();
  return hours >= 7 && hours < 21 ? 'light' : 'dark';
}

function applyTheme(theme) {
  const button = document.getElementById('theme-toggle');
  currentTheme = theme;
  document.body.classList.toggle('dark-mode', theme === 'dark');
  button.textContent = theme === 'dark' ? '☀️ Світла тема' : '🌙 Темна тема';
}

function initTheme() {
  const button = document.getElementById('theme-toggle');

  // Ручний вибір (якщо був) має пріоритет, інакше — за часом доби
  applyTheme(sessionStorage.getItem(THEME_KEY) || getAutoTheme());

  button.addEventListener('click', () => {
    const next = currentTheme === 'dark' ? 'light' : 'dark';
    sessionStorage.setItem(THEME_KEY, next);
    applyTheme(next);
  });

  // Щохвилини перевіряємо час доби, якщо тему не перемикали вручну
  setInterval(() => {
    if (!sessionStorage.getItem(THEME_KEY)) {
      applyTheme(getAutoTheme());
    }
  }, 60000);
}

/* ==========================================================
   Запуск
   ========================================================== */
saveSystemInfo();
renderStorage();
loadReviews();
initModal();
initTheme();
