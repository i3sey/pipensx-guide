// ==========================================================================
// pipensx Technical Guide - JavaScript Logic
// Bilingual Support (RU/EN), Dual Theme (Dark/Light), Accessible Controls
// ==========================================================================

let currentLang = 'ru';

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initI18n();
  initMobileMenu();
  initMethodTabs();
  initWizard();
  initModeSelector();
  initLightbox();
  initCopyButtons();
});

/* --------------------------------------------------------------------------
   1. Theme Management (Light / Dark)
   -------------------------------------------------------------------------- */
const sunSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;
const moonSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;

function initTheme() {
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('pipensx_theme') || 'dark';

  setTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const activeTheme = document.documentElement.getAttribute('data-theme') || 'dark';
      const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
      setTheme(newTheme);
      localStorage.setItem('pipensx_theme', newTheme);
    });
  }
}

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.innerHTML = theme === 'dark' ? sunSvg : moonSvg;
    const label = theme === 'dark' ? i18n[currentLang].themeToggleLight : i18n[currentLang].themeToggleDark;
    themeToggle.setAttribute('aria-label', label);
    themeToggle.setAttribute('title', label);
  }
}

/* --------------------------------------------------------------------------
   2. Internationalization (RU / EN)
   -------------------------------------------------------------------------- */
function initI18n() {
  const savedLang = localStorage.getItem('pipensx_lang') || 'ru';
  setLanguage(savedLang);

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const selectedLang = btn.getAttribute('data-lang');
      if (selectedLang && selectedLang !== currentLang) {
        setLanguage(selectedLang);
        localStorage.setItem('pipensx_lang', selectedLang);
      }
    });
  });
}

function setLanguage(lang) {
  if (!i18n[lang]) return;
  currentLang = lang;
  document.documentElement.lang = lang;

  // Update button active state
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });

  // Update all data-i18n text
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (i18n[lang][key]) {
      if (el.tagName === 'META') {
        el.setAttribute('content', i18n[lang][key]);
      } else {
        el.textContent = i18n[lang][key];
      }
    }
  });

  // Re-render dynamic mode selector text
  const activeModeBtn = document.querySelector('.mode-btn.active');
  const activeModeKey = activeModeBtn ? activeModeBtn.getAttribute('data-mode') : 'direct';
  renderModeCard(activeModeKey);

  // Update wizard next button text
  const currentStepEl = document.getElementById('currentStepNum');
  const currentStep = currentStepEl ? parseInt(currentStepEl.textContent, 10) : 1;
  const nextBtn = document.querySelector('.wizard-next-btn');
  if (nextBtn) {
    nextBtn.textContent = currentStep === 5 ? i18n[currentLang].btnToModes : i18n[currentLang].btnNext;
  }
}

/* --------------------------------------------------------------------------
   3. Mobile Menu Toggle
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const toggleBtn = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (!toggleBtn || !navLinks) return;

  toggleBtn.addEventListener('click', () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    toggleBtn.setAttribute('aria-expanded', String(!isExpanded));
    navLinks.classList.toggle('active');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      toggleBtn.setAttribute('aria-expanded', 'false');
      navLinks.classList.remove('active');
    });
  });
}

/* --------------------------------------------------------------------------
   4. Installation Method Tabs
   -------------------------------------------------------------------------- */
function initMethodTabs() {
  const tabs = document.querySelectorAll('.method-tab');
  const panels = document.querySelectorAll('.method-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      panels.forEach(p => p.classList.remove('active'));

      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      const targetId = tab.getAttribute('aria-controls');
      const targetPanel = document.getElementById(targetId);
      if (targetPanel) {
        targetPanel.classList.add('active');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   5. Installation Wizard (Step by step)
   -------------------------------------------------------------------------- */
function initWizard() {
  let currentStep = 1;
  const totalSteps = 5;

  const progressItems = document.querySelectorAll('.progress-step');
  const slides = document.querySelectorAll('.slide');
  const prevBtn = document.querySelector('.wizard-prev-btn');
  const nextBtn = document.querySelector('.wizard-next-btn');
  const counterEl = document.getElementById('currentStepNum');

  function updateWizard(step) {
    currentStep = step;

    progressItems.forEach(item => {
      const s = parseInt(item.getAttribute('data-step'), 10);
      item.classList.remove('active', 'completed');
      if (s === currentStep) {
        item.classList.add('active');
      } else if (s < currentStep) {
        item.classList.add('completed');
      }
    });

    slides.forEach(slide => {
      const s = parseInt(slide.getAttribute('data-slide'), 10);
      slide.classList.toggle('active', s === currentStep);
    });

    if (prevBtn) {
      prevBtn.disabled = currentStep === 1;
    }
    if (nextBtn) {
      nextBtn.textContent = currentStep === totalSteps ? i18n[currentLang].btnToModes : i18n[currentLang].btnNext;
    }
    if (counterEl) {
      counterEl.textContent = String(currentStep);
    }
  }

  progressItems.forEach(item => {
    const btn = item.querySelector('button');
    if (btn) {
      btn.addEventListener('click', () => {
        const s = parseInt(item.getAttribute('data-step'), 10);
        updateWizard(s);
      });
    }
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (currentStep > 1) updateWizard(currentStep - 1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (currentStep < totalSteps) {
        updateWizard(currentStep + 1);
      } else {
        const nextSection = document.getElementById('download-modes');
        if (nextSection) {
          nextSection.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  }
}

/* --------------------------------------------------------------------------
   6. Download Modes Data & Selector
   -------------------------------------------------------------------------- */
const modesLocalized = {
  ru: {
    direct: {
      title: 'Напрямую из раздачи (Direct P2P)',
      tag: 'Бесплатно • Без настройки',
      schemeLeft: 'Switch',
      schemeArrow: 'торрент P2P (DHT / PEX) →',
      schemeRight: 'Пиры раздачи',
      desc: 'Консоль самостоятельно подключается к торрент-рою через DHT и PEX и скачивает блоки. Не требует регистрации, аккаунтов или внешних устройств.',
      points: [
        'Работает автономно без стороннего оборудования.',
        'IP-адрес виден другим участникам раздачи (в странах СНГ это стандартная практика, в ЕС рекомендуется Debrid).',
        'Скорость загрузки зависит от количества доступных сидов и качества сигнала Wi-Fi.'
      ]
    },
    torrserver: {
      title: 'Свой TorrServer (Локальный стриминг)',
      tag: 'Бесплатно • Нужен локальный сервер',
      schemeLeft: 'Switch',
      schemeArrow: 'HTTP поток по локальной сети →',
      schemeRight: 'TorrServer (ПК / NAS)',
      desc: 'Если у вас в локальной сети запущен TorrServer (на ПК, сервере или роутере), pipensx делегирует загрузку ему, получая готовый поток по протоколу HTTP.',
      points: [
        'Снижает нагрузку на Wi-Fi модуль и аккумулятор Nintendo Switch.',
        'Торрент-трафик обрабатывается ПК или домашним сервером.',
        'Требует указания IP-адреса и порта сервера в настройках pipensx.'
      ]
    },
    debrid: {
      title: 'Debrid-сервисы (Real-Debrid / TorBox / AllDebrid)',
      tag: 'Подписка • Максимальная скорость',
      schemeLeft: 'Switch',
      schemeArrow: 'Зашифрованный HTTPS / CDN поток →',
      schemeRight: 'Debrid серверы',
      desc: 'Файлы загружаются через защищённое HTTPS-соединение с высокоскоростных кэширующих серверов Debrid без участия в P2P-раздаче.',
      points: [
        'Провайдер не фиксирует торрент-активность (актуально для регионов со строгим законодательством: Германия, Австрия).',
        'Кэшированные релизы отдаются на полной скорости интернет-канала без ожидания пиров.',
        'Требуется активный аккаунт и ввод API-ключа в настройках источника.'
      ]
    }
  },
  en: {
    direct: {
      title: 'Direct from Swarm (Direct P2P)',
      tag: 'Free • Zero Setup',
      schemeLeft: 'Switch',
      schemeArrow: 'torrent P2P (DHT / PEX) →',
      schemeRight: 'Swarm Peers',
      desc: 'The console connects directly to the BitTorrent swarm via DHT and PEX to download pieces. Requires no third-party accounts, registration, or hardware.',
      points: [
        'Fully standalone without external hardware.',
        'Your IP address is visible to swarm peers (standard practice in CIS, Debrid recommended in EU/US).',
        'Download speeds depend on available seeders and local Wi-Fi link quality.'
      ]
    },
    torrserver: {
      title: 'Local TorrServer (Stream Proxy)',
      tag: 'Free • Requires Local Server',
      schemeLeft: 'Switch',
      schemeArrow: 'Local LAN HTTP Stream →',
      schemeRight: 'TorrServer (PC / NAS)',
      desc: 'If you have a TorrServer instance running on your home network (PC, NAS, or router), pipensx delegates torrent orchestration to it and receives an HTTP stream.',
      points: [
        'Reduces CPU load, battery consumption, and Wi-Fi stress on the Switch.',
        'P2P torrent traffic is handled entirely by your PC or NAS.',
        'Requires setting the TorrServer IP and port in pipensx Source settings.'
      ]
    },
    debrid: {
      title: 'Debrid Services (Real-Debrid / TorBox / AllDebrid)',
      tag: 'Subscription • Maximum Speed',
      schemeLeft: 'Switch',
      schemeArrow: 'Encrypted HTTPS / CDN Stream →',
      schemeRight: 'Debrid Cloud',
      desc: 'Files are retrieved via encrypted HTTPS connections from Debrid cloud caches without participating in a P2P swarm.',
      points: [
        'Your ISP sees only standard HTTPS traffic (recommended in countries like Germany or Austria).',
        'Cached releases download at the full speed of your internet bandwidth with zero seeder wait times.',
        'Requires an active subscription and entering your API token in Source settings.'
      ]
    }
  }
};

function renderModeCard(modeKey) {
  const titleEl = document.getElementById('modeCardTitle');
  const tagEl = document.getElementById('modeCardTag');
  const descEl = document.getElementById('modeCardDesc');
  const pointsEl = document.getElementById('modeCardPoints');
  const schemeEl = document.getElementById('modeScheme');

  const dict = modesLocalized[currentLang] || modesLocalized.ru;
  const data = dict[modeKey];
  if (!data || !titleEl) return;

  titleEl.textContent = data.title;
  tagEl.textContent = data.tag;
  descEl.textContent = data.desc;

  schemeEl.innerHTML = `
    <span class="scheme-node">${data.schemeLeft}</span>
    <span class="scheme-arrow">${data.schemeArrow}</span>
    <span class="scheme-node">${data.schemeRight}</span>
  `;

  pointsEl.innerHTML = data.points.map(p => `<li>${p}</li>`).join('');
}

function initModeSelector() {
  const modeButtons = document.querySelectorAll('.mode-btn');
  if (!modeButtons.length) return;

  modeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const modeKey = btn.getAttribute('data-mode');
      modeButtons.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      renderModeCard(modeKey);
    });
  });

  renderModeCard('direct');
}

/* --------------------------------------------------------------------------
   7. Lightbox Modal
   -------------------------------------------------------------------------- */
function initLightbox() {
  const modal = document.getElementById('lightboxModal');
  const modalImg = document.getElementById('lightboxImg');
  const modalCaption = document.getElementById('lightboxCaption');
  const closeBtn = document.getElementById('lightboxClose');
  const backdrop = document.getElementById('lightboxBackdrop');

  if (!modal || !modalImg) return;

  function openLightbox(src, caption) {
    modalImg.src = src;
    modalCaption.textContent = caption || '';
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    modalImg.src = '';
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.zoomable-img').forEach(img => {
    img.addEventListener('click', () => {
      const caption = img.getAttribute('data-caption') || img.alt;
      openLightbox(img.src, caption);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (backdrop) backdrop.addEventListener('click', closeLightbox);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeLightbox();
    }
  });
}

/* --------------------------------------------------------------------------
   8. Copy to Clipboard
   -------------------------------------------------------------------------- */
function initCopyButtons() {
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const textToCopy = btn.getAttribute('data-copy');
      if (!textToCopy) return;

      try {
        await navigator.clipboard.writeText(textToCopy);
        const originalText = btn.textContent;
        btn.textContent = i18n[currentLang].copiedText;

        setTimeout(() => {
          btn.textContent = originalText;
        }, 2000);
      } catch (err) {
        console.error('Copy error:', err);
      }
    });
  });
}
