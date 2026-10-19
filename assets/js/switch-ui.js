// ==========================================================================
// pipensx - Nintendo Switch Horizon OS Native Logic
// ==========================================================================

let currentLang = 'ru';
let activeScreen = 'home';
let activeTileId = 'tile-overview';
let activeSourceKey = 'direct';

const tilesMetadata = {
  'tile-overview': {
    screenId: 'screen-overview',
    titleKey: 'tile1Title',
    subtitleKey: 'tile1Subtitle'
  },
  'tile-install': {
    screenId: 'screen-install',
    titleKey: 'tile2Title',
    subtitleKey: 'tile2Subtitle'
  },
  'tile-sources': {
    screenId: 'screen-sources',
    titleKey: 'tile3Title',
    subtitleKey: 'tile3Subtitle'
  },
  'tile-network': {
    screenId: 'screen-network',
    titleKey: 'tile4Title',
    subtitleKey: 'tile4Subtitle'
  },
  'tile-storage': {
    screenId: 'screen-storage',
    titleKey: 'tile5Title',
    subtitleKey: 'tile5Subtitle'
  },
  'tile-faq': {
    screenId: 'screen-faq',
    titleKey: 'tile6Title',
    subtitleKey: 'tile6Subtitle'
  }
};

const sourcesData = {
  ru: {
    direct: {
      title: 'Напрямую из раздачи',
      desc: 'Свич входит в раздачу напрямую и качает файлы сам. Ваш IP-адрес видят все участники раздачи. В России, Украине и остальных странах СНГ на это практически не реагируют. В Германии и Австрии провайдер может прислать претензию, иногда со счётом. Настройка не нужна.',
      nodeLeft: 'Консоль',
      stream: 'торрент P2P',
      nodeRight: 'Раздача'
    },
    torrserver: {
      title: 'Свой TorrServer',
      desc: 'Консоль подключается к вашему локальному серверу TorrServer по HTTP и принимает стриминговый поток, снижая нагрузку на процессор и Wi-Fi модуль Switch.',
      nodeLeft: 'Консоль',
      stream: 'HTTP стрим (LAN)',
      nodeRight: 'TorrServer'
    },
    realdebrid: {
      title: 'Real-Debrid',
      desc: 'Высокоскоростное облачное скачивание через HTTPS/CDN. Раздачи кэшируются на серверах провайдера, обеспечивая максимальную скорость интернет-канала.',
      nodeLeft: 'Консоль',
      stream: 'HTTPS CDN',
      nodeRight: 'Real-Debrid'
    },
    alldebrid: {
      title: 'AllDebrid',
      desc: 'Популярный дебрид-провайдер с поддержкой шифрования трафика и мгновенного кэша для популярных релизов.',
      nodeLeft: 'Консоль',
      stream: 'HTTPS CDN',
      nodeRight: 'AllDebrid'
    },
    torbox: {
      title: 'TorBox',
      desc: 'Специализированный облачный сервис загрузки торрентов с возможностью стриминга напрямую на игровые консоли.',
      nodeLeft: 'Консоль',
      stream: 'HTTPS CDN',
      nodeRight: 'TorBox'
    }
  },
  en: {
    direct: {
      title: 'Direct from Swarm',
      desc: 'Switch joins the swarm directly via DHT/PEX and fetches pieces. Your IP is visible to peers. Completely free and zero configuration required.',
      nodeLeft: 'Console',
      stream: 'torrent P2P',
      nodeRight: 'Swarm Peers'
    },
    torrserver: {
      title: 'Local TorrServer',
      desc: 'The console connects to your home TorrServer instance over HTTP, offloading BitTorrent piece processing from the Switch.',
      nodeLeft: 'Console',
      stream: 'HTTP stream (LAN)',
      nodeRight: 'TorrServer'
    },
    realdebrid: {
      title: 'Real-Debrid',
      desc: 'High-speed cloud downloads through HTTPS/CDN. Content is cached on provider servers, saturating your internet connection.',
      nodeLeft: 'Console',
      stream: 'HTTPS CDN',
      nodeRight: 'Real-Debrid'
    },
    alldebrid: {
      title: 'AllDebrid',
      desc: 'Encrypted cloud torrent fetcher providing instant cached access to popular titles.',
      nodeLeft: 'Console',
      stream: 'HTTPS CDN',
      nodeRight: 'AllDebrid'
    },
    torbox: {
      title: 'TorBox',
      desc: 'Specialized cloud seedbox service optimized for media streaming directly to homebrew devices.',
      nodeLeft: 'Console',
      stream: 'HTTPS CDN',
      nodeRight: 'TorBox'
    }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initI18n();
  initClock();
  initCarousel();
  initScreenNavigation();
  initSourcesList();
  initModals();
});

/* --------------------------------------------------------------------------
   1. Theme Management (Basic Black / Basic White)
   -------------------------------------------------------------------------- */
function initTheme() {
  const savedTheme = localStorage.getItem('pipensx_theme') || 'dark';
  setTheme(savedTheme);

  const themeToggle = document.getElementById('themeToggleBtn');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const active = document.documentElement.getAttribute('data-theme') || 'dark';
      const next = active === 'dark' ? 'light' : 'dark';
      setTheme(next);
      localStorage.setItem('pipensx_theme', next);
    });
  }
}

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const themeLabel = document.getElementById('themeLabel');
  if (themeLabel) {
    themeLabel.textContent = theme === 'dark' ? i18n[currentLang].themeNameDark : i18n[currentLang].themeNameLight;
  }
}

/* --------------------------------------------------------------------------
   2. Internationalization (RU / EN)
   -------------------------------------------------------------------------- */
function initI18n() {
  const savedLang = localStorage.getItem('pipensx_lang') || 'ru';
  setLanguage(savedLang);

  const langBtn = document.getElementById('langToggleBtn');
  if (langBtn) {
    langBtn.addEventListener('click', () => {
      const nextLang = currentLang === 'ru' ? 'en' : 'ru';
      setLanguage(nextLang);
      localStorage.setItem('pipensx_lang', nextLang);
    });
  }
}

function setLanguage(lang) {
  if (!i18n[lang]) return;
  currentLang = lang;
  document.documentElement.lang = lang;

  const langLabel = document.getElementById('langLabel');
  if (langLabel) {
    langLabel.textContent = lang.toUpperCase();
  }

  // Update data-i18n elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (i18n[lang][key]) {
      el.textContent = i18n[lang][key];
    }
  });

  // Update theme label text
  const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
  const themeLabel = document.getElementById('themeLabel');
  if (themeLabel) {
    themeLabel.textContent = currentTheme === 'dark' ? i18n[currentLang].themeNameDark : i18n[currentLang].themeNameLight;
  }

  // Update carousel active title
  updateCarouselLabel();

  // Update download sources detail
  renderSourceDetails(activeSourceKey);
}

/* --------------------------------------------------------------------------
   3. Clock
   -------------------------------------------------------------------------- */
function initClock() {
  function updateTime() {
    const clockEl = document.getElementById('horizonClock');
    if (!clockEl) return;
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    clockEl.textContent = `${h}:${m}`;
  }
  updateTime();
  setInterval(updateTime, 1000);
}

/* --------------------------------------------------------------------------
   4. Carousel Logic
   -------------------------------------------------------------------------- */
function initCarousel() {
  const tiles = document.querySelectorAll('.horizon-game-tile');
  tiles.forEach(tile => {
    tile.addEventListener('click', () => {
      tiles.forEach(t => t.classList.remove('active'));
      tile.classList.add('active');
      activeTileId = tile.id;
      updateCarouselLabel();

      // Scroll tile into center view
      tile.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    });

    // Double click or enter directly opens screen
    tile.addEventListener('dblclick', () => {
      const targetScreen = tilesMetadata[tile.id].screenId;
      showScreen(targetScreen);
    });
  });

  updateCarouselLabel();
}

function updateCarouselLabel() {
  const titleEl = document.getElementById('activeTileTitle');
  const subEl = document.getElementById('activeTileSubtitle');
  const meta = tilesMetadata[activeTileId];

  if (meta && titleEl && subEl) {
    titleEl.textContent = i18n[currentLang][meta.titleKey];
    subEl.textContent = i18n[currentLang][meta.subtitleKey];
  }
}

/* --------------------------------------------------------------------------
   5. Screen Navigation
   -------------------------------------------------------------------------- */
function initScreenNavigation() {
  // Bottom launch button
  const launchBtn = document.getElementById('btnActionLaunch');
  if (launchBtn) {
    launchBtn.addEventListener('click', () => {
      if (activeScreen === 'home') {
        const targetScreen = tilesMetadata[activeTileId].screenId;
        showScreen(targetScreen);
      }
    });
  }

  // Bottom back button
  const backBtn = document.getElementById('btnActionBack');
  if (backBtn) {
    backBtn.addEventListener('click', () => {
      showScreen('home');
    });
  }

  // Quick Action circle tools on home
  document.querySelectorAll('.horizon-circle-tool').forEach(tool => {
    tool.addEventListener('click', () => {
      const target = tool.getAttribute('data-open-screen');
      if (target) {
        showScreen(target);
      }
    });
  });
}

function showScreen(screenId) {
  activeScreen = screenId;

  document.querySelectorAll('.horizon-screen').forEach(screen => {
    screen.classList.toggle('active', screen.id === screenId);
  });

  // Update Bottom Horizon prompt bar
  const isHome = screenId === 'home';
  const homePrompts = document.getElementById('promptsHome');
  const subPrompts = document.getElementById('promptsSub');

  if (homePrompts && subPrompts) {
    homePrompts.style.display = isHome ? 'flex' : 'none';
    subPrompts.style.display = isHome ? 'none' : 'flex';
  }
}

/* --------------------------------------------------------------------------
   6. Download Modes List
   -------------------------------------------------------------------------- */
function initSourcesList() {
  const rowItems = document.querySelectorAll('.horizon-row-card');
  rowItems.forEach(row => {
    row.addEventListener('click', () => {
      rowItems.forEach(r => r.classList.remove('active'));
      row.classList.add('active');
      activeSourceKey = row.getAttribute('data-source');
      renderSourceDetails(activeSourceKey);
    });
  });

  renderSourceDetails(activeSourceKey);
}

function renderSourceDetails(key) {
  const dict = sourcesData[currentLang] || sourcesData.ru;
  const data = dict[key];
  if (!data) return;

  const titleEl = document.getElementById('sourceDetailTitle');
  const descEl = document.getElementById('sourceDetailDesc');
  const nodeLeft = document.getElementById('sourceNodeLeft');
  const streamText = document.getElementById('sourceStreamText');
  const nodeRight = document.getElementById('sourceNodeRight');

  if (titleEl) titleEl.textContent = data.title;
  if (descEl) descEl.textContent = data.desc;
  if (nodeLeft) nodeLeft.textContent = data.nodeLeft;
  if (streamText) streamText.textContent = data.stream;
  if (nodeRight) nodeRight.textContent = data.nodeRight;
}

/* --------------------------------------------------------------------------
   7. Modals: Web QR & Lightbox
   -------------------------------------------------------------------------- */
function initModals() {
  // Web QR modal trigger
  const qrBtn = document.getElementById('btnActionQr');
  const qrModal = document.getElementById('qrModal');
  const qrClose = document.getElementById('qrModalClose');
  const qrBackdrop = document.getElementById('qrModalBackdrop');

  function openQrModal() {
    if (qrModal) qrModal.classList.add('active');
  }

  function closeQrModal() {
    if (qrModal) qrModal.classList.remove('active');
  }

  if (qrBtn) qrBtn.addEventListener('click', openQrModal);
  if (qrClose) qrClose.addEventListener('click', closeQrModal);
  if (qrBackdrop) qrBackdrop.addEventListener('click', closeQrModal);

  // Lightbox modal for image zooms
  const imgModal = document.getElementById('imgModal');
  const imgModalEl = document.getElementById('modalImageEl');
  const imgClose = document.getElementById('imgModalClose');
  const imgBackdrop = document.getElementById('imgModalBackdrop');

  function openImage(src) {
    if (imgModal && imgModalEl) {
      imgModalEl.src = src;
      imgModal.classList.add('active');
    }
  }

  function closeImage() {
    if (imgModal && imgModalEl) {
      imgModal.classList.remove('active');
      imgModalEl.src = '';
    }
  }

  document.querySelectorAll('.zoomable-screen').forEach(img => {
    img.addEventListener('click', () => {
      openImage(img.src);
    });
  });

  if (imgClose) imgClose.addEventListener('click', closeImage);
  if (imgBackdrop) imgBackdrop.addEventListener('click', closeImage);

  // ESC to close
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeQrModal();
      closeImage();
    }
  });
}
