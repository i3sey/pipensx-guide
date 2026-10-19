// ==========================================================================
// pipensx Technical Guide - JavaScript Logic
// Clean, accessible, zero-slop implementation
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initMethodTabs();
  initWizard();
  initModeSelector();
  initLightbox();
  initCopyButtons();
});

/* --------------------------------------------------------------------------
   1. Mobile Menu Toggle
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
   2. Installation Method Tabs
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
   3. Installation Wizard (Step by step)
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
      nextBtn.textContent = currentStep === totalSteps ? 'К режимам загрузки' : 'Далее';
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
   4. Download Modes Selector
   -------------------------------------------------------------------------- */
const downloadModesData = {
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
};

function initModeSelector() {
  const modeButtons = document.querySelectorAll('.mode-btn');
  const titleEl = document.getElementById('modeCardTitle');
  const tagEl = document.getElementById('modeCardTag');
  const descEl = document.getElementById('modeCardDesc');
  const pointsEl = document.getElementById('modeCardPoints');
  const schemeEl = document.getElementById('modeScheme');

  if (!modeButtons.length || !titleEl) return;

  modeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const modeKey = btn.getAttribute('data-mode');
      const data = downloadModesData[modeKey];
      if (!data) return;

      modeButtons.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      titleEl.textContent = data.title;
      tagEl.textContent = data.tag;
      descEl.textContent = data.desc;

      schemeEl.innerHTML = `
        <span class="scheme-node">${data.schemeLeft}</span>
        <span class="scheme-arrow">${data.schemeArrow}</span>
        <span class="scheme-node">${data.schemeRight}</span>
      `;

      pointsEl.innerHTML = data.points.map(p => `<li>${p}</li>`).join('');
    });
  });
}

/* --------------------------------------------------------------------------
   5. Lightbox Modal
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
   6. Copy to Clipboard
   -------------------------------------------------------------------------- */
function initCopyButtons() {
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const textToCopy = btn.getAttribute('data-copy');
      if (!textToCopy) return;

      try {
        await navigator.clipboard.writeText(textToCopy);
        const originalText = btn.textContent;
        btn.textContent = 'Скопировано';

        setTimeout(() => {
          btn.textContent = originalText;
        }, 2000);
      } catch (err) {
        console.error('Ошибка копирования:', err);
      }
    });
  });
}
