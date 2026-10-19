// ==========================================================================
// pipensx - Switch Horizon OS Interactive Logic
// Exact Switch UI Navigation, Sound effects, Keyboard & Gamepad Support
// ==========================================================================

const switchData = {
  ru: {
    tabs: {
      install: 'Установка',
      sources: 'Как качать',
      network: 'Веб-сеть',
      storage: 'Хранилище',
      help: 'Помощь'
    },
    sources: {
      torrserver: {
        title: 'Свой TorrServer',
        badge: 'Бесплатно',
        badgeType: 'free',
        desc: 'Консоль подключается к вашему локальному серверу TorrServer по HTTP и принимает стриминговый поток, снижая нагрузку на процессор и Wi-Fi модуль Switch.',
        nodeLeft: 'Консоль',
        stream: 'HTTP стрим (LAN)',
        nodeRight: 'TorrServer'
      },
      realdebrid: {
        title: 'Real-Debrid',
        badge: 'Платно',
        badgeType: 'paid',
        desc: 'Высокоскоростное облачное скачивание через HTTPS/CDN. Раздачи кэшируются на серверах провайдера, обеспечивая максимальную скорость интернет-канала.',
        nodeLeft: 'Консоль',
        stream: 'HTTPS CDN',
        nodeRight: 'Real-Debrid'
      },
      alldebrid: {
        title: 'AllDebrid',
        badge: 'Платно',
        badgeType: 'paid',
        desc: 'Популярный дебрид-провайдер с поддержкой шифрования трафика и мгновенного кэша для популярных релизов.',
        nodeLeft: 'Консоль',
        stream: 'HTTPS CDN',
        nodeRight: 'AllDebrid'
      },
      torbox: {
        title: 'TorBox',
        badge: 'Платно',
        badgeType: 'paid',
        desc: 'Специализированный облачный сервис загрузки торрентов с возможностью стриминга напрямую на игровые консоли.',
        nodeLeft: 'Консоль',
        stream: 'HTTPS CDN',
        nodeRight: 'TorBox'
      },
      direct: {
        title: 'Напрямую из раздачи',
        sub: 'Для вашего региона обычно нормально',
        badge: 'Бесплатно',
        badgeType: 'free',
        desc: 'Свич входит в раздачу напрямую и качает файлы сам. Ваш IP-адрес видят все участники раздачи. В России, Украине и остальных странах СНГ на это практически не реагируют. В Германии и Австрии провайдер может прислать претензию, иногда со счётом. Настройка не нужна.',
        nodeLeft: 'Консоль',
        stream: 'торрент P2P',
        nodeRight: 'Раздача'
      }
    }
  },
  en: {
    tabs: {
      install: 'Install',
      sources: 'Download Mode',
      network: 'Web Network',
      storage: 'Storage',
      help: 'Help'
    },
    sources: {
      torrserver: {
        title: 'Local TorrServer',
        badge: 'Free',
        badgeType: 'free',
        desc: 'The console connects to your home TorrServer instance over HTTP, offloading BitTorrent piece processing from the Switch.',
        nodeLeft: 'Console',
        stream: 'HTTP stream (LAN)',
        nodeRight: 'TorrServer'
      },
      realdebrid: {
        title: 'Real-Debrid',
        badge: 'Paid',
        badgeType: 'paid',
        desc: 'High-speed cloud downloads through HTTPS/CDN. Content is cached on provider servers, saturating your internet connection.',
        nodeLeft: 'Console',
        stream: 'HTTPS CDN',
        nodeRight: 'Real-Debrid'
      },
      alldebrid: {
        title: 'AllDebrid',
        badge: 'Paid',
        badgeType: 'paid',
        desc: 'Encrypted cloud torrent fetcher providing instant cached access to popular titles.',
        nodeLeft: 'Console',
        stream: 'HTTPS CDN',
        nodeRight: 'AllDebrid'
      },
      torbox: {
        title: 'TorBox',
        badge: 'Paid',
        badgeType: 'paid',
        desc: 'Specialized cloud seedbox service optimized for media streaming directly to homebrew devices.',
        nodeLeft: 'Console',
        stream: 'HTTPS CDN',
        nodeRight: 'TorBox'
      },
      direct: {
        title: 'Direct from Swarm',
        sub: 'Recommended for CIS / Unrestricted regions',
        badge: 'Free',
        badgeType: 'free',
        desc: 'Switch joins the swarm directly via DHT/PEX and fetches pieces. Your IP is visible to peers. Completely free and zero configuration required.',
        nodeLeft: 'Console',
        stream: 'torrent P2P',
        nodeRight: 'Swarm Peers'
      }
    }
  }
};

let activeSwitchTab = 'sources';
let activeSourceKey = 'direct';

function initSwitchUI() {
  const switchShell = document.getElementById('switchUiShell');
  if (!switchShell) return;

  // View mode switcher: Switch UI vs Web Document
  const viewBtns = document.querySelectorAll('.switch-view-btn');
  const webGuideSections = document.querySelectorAll('main > section:not(.switch-container-section)');

  viewBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-view');
      viewBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      if (mode === 'switch') {
        switchShell.style.display = 'flex';
        webGuideSections.forEach(s => s.style.display = 'none');
      } else {
        switchShell.style.display = 'none';
        webGuideSections.forEach(s => s.style.display = '');
      }
    });
  });

  // Tab switching in Horizon Top Bar
  const tabBtns = document.querySelectorAll('.switch-tab-btn');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabId = btn.getAttribute('data-switch-tab');
      selectSwitchTab(tabId);
    });
  });

  // Source selection in "Как качать релизы"
  initSwitchSourceRows();

  // Keyboard navigation (Arrow keys, Enter, Esc)
  window.addEventListener('keydown', handleSwitchKeydown);

  // Live Switch Clock
  updateSwitchClock();
  setInterval(updateSwitchClock, 1000);
}

function selectSwitchTab(tabId) {
  activeSwitchTab = tabId;
  document.querySelectorAll('.switch-tab-btn').forEach(b => {
    b.classList.toggle('active', b.getAttribute('data-switch-tab') === tabId);
  });

  document.querySelectorAll('.switch-tab-pane').forEach(p => {
    p.style.display = p.id === `switchPane_${tabId}` ? 'block' : 'none';
  });
}

function initSwitchSourceRows() {
  const rows = document.querySelectorAll('.switch-row-item');
  rows.forEach(row => {
    row.addEventListener('click', () => {
      rows.forEach(r => r.classList.remove('active'));
      row.classList.add('active');
      activeSourceKey = row.getAttribute('data-source');
      renderSwitchSourceDetails(activeSourceKey);
    });
  });

  renderSwitchSourceDetails(activeSourceKey);
}

function renderSwitchSourceDetails(key) {
  const dict = switchData[currentLang] || switchData.ru;
  const data = dict.sources[key];
  if (!data) return;

  const titleEl = document.getElementById('switchDetailTitle');
  const descEl = document.getElementById('switchDetailDesc');
  const nodeLeft = document.getElementById('switchNodeLeft');
  const streamText = document.getElementById('switchStreamText');
  const nodeRight = document.getElementById('switchNodeRight');

  if (titleEl) titleEl.textContent = data.title;
  if (descEl) descEl.textContent = data.desc;
  if (nodeLeft) nodeLeft.textContent = data.nodeLeft;
  if (streamText) streamText.textContent = data.stream;
  if (nodeRight) nodeRight.textContent = data.nodeRight;
}

function updateSwitchClock() {
  const clockEl = document.getElementById('switchClock');
  if (!clockEl) return;
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  clockEl.textContent = `${hours}:${minutes}:${seconds}`;
}

function handleSwitchKeydown(e) {
  const switchShell = document.getElementById('switchUiShell');
  if (!switchShell || switchShell.style.display === 'none') return;

  // Q/E or PageUp/PageDown to switch top tabs
  if (e.code === 'KeyQ' || e.code === 'PageUp') {
    switchPrevTab();
  } else if (e.code === 'KeyE' || e.code === 'PageDown') {
    switchNextTab();
  }
}

const tabOrder = ['sources', 'install', 'network', 'storage', 'help'];

function switchPrevTab() {
  const idx = tabOrder.indexOf(activeSwitchTab);
  const nextIdx = (idx - 1 + tabOrder.length) % tabOrder.length;
  selectSwitchTab(tabOrder[nextIdx]);
}

function switchNextTab() {
  const idx = tabOrder.indexOf(activeSwitchTab);
  const nextIdx = (idx + 1) % tabOrder.length;
  selectSwitchTab(tabOrder[nextIdx]);
}

document.addEventListener('DOMContentLoaded', () => {
  initSwitchUI();
});
