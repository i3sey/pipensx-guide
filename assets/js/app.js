// ==========================================================================
// pipensx Interactive Guide - JavaScript Logic
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initInstallationTabs();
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
    navLinks.classList.toggle('active');
  });

  // Close menu when clicking any nav link
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });
}

/* --------------------------------------------------------------------------
   2. Installation Method Tabs (Ultra Tuner vs Manual)
   -------------------------------------------------------------------------- */
function initInstallationTabs() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-tab');

      tabButtons.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      const targetContent = document.getElementById(targetId);
      if (targetContent) {
        targetContent.classList.add('active');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   3. Interactive Installation Wizard (Ultra Tuner)
   -------------------------------------------------------------------------- */
function initWizard() {
  let currentStep = 1;
  const totalSteps = 5;

  const stepNodes = document.querySelectorAll('.wizard-step-node');
  const slides = document.querySelectorAll('.wizard-slide');
  const prevBtn = document.querySelector('.wizard-prev-btn');
  const nextBtn = document.querySelector('.wizard-next-btn');
  const counterEl = document.getElementById('currentStepNum');

  function updateWizard(step) {
    currentStep = step;

    // Update Step Nodes
    stepNodes.forEach(node => {
      const nodeStep = parseInt(node.getAttribute('data-step'), 10);
      node.classList.remove('active', 'completed');
      if (nodeStep === currentStep) {
        node.classList.add('active');
      } else if (nodeStep < currentStep) {
        node.classList.add('completed');
      }
    });

    // Update Slides
    slides.forEach(slide => {
      const slideStep = parseInt(slide.getAttribute('data-slide'), 10);
      if (slideStep === currentStep) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });

    // Update Buttons
    if (prevBtn) {
      prevBtn.disabled = currentStep === 1;
    }
    if (nextBtn) {
      if (currentStep === totalSteps) {
        nextBtn.textContent = 'Готово! 🎉';
      } else {
        nextBtn.textContent = 'Далее →';
      }
    }

    if (counterEl) {
      counterEl.textContent = currentStep;
    }
  }

  // Click on step nodes
  stepNodes.forEach(node => {
    node.addEventListener('click', () => {
      const step = parseInt(node.getAttribute('data-step'), 10);
      updateWizard(step);
    });
  });

  // Next / Prev button clicks
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (currentStep > 1) {
        updateWizard(currentStep - 1);
      }
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (currentStep < totalSteps) {
        updateWizard(currentStep + 1);
      } else {
        // Scroll to next section
        const nextSection = document.getElementById('first-launch');
        if (nextSection) {
          nextSection.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  }
}

/* --------------------------------------------------------------------------
   4. Interactive Download Mode Selector
   -------------------------------------------------------------------------- */
const downloadModesData = {
  direct: {
    title: 'Напрямую из раздачи (Direct P2P)',
    badge: 'Идеально для РФ и СНГ',
    leftNode: 'Консоль Switch',
    arrowLabel: 'торрент P2P (DHT / PEX)',
    rightNode: 'Пиры раздачи',
    description: 'Switch подключается к торрент-сети напрямую через протоколы DHT и PEX и качает файл собственными силами. Настройка не требуется — работает «из коробки». В РФ и большинстве стран СНГ это полностью комфортный и бесплатный способ без ограничений со стороны провайдера.',
    features: [
      '✅ 100% бесплатно и без регистрации',
      '✅ Не требует внешних серверов, TorrServer или ПК',
      'ℹ️ Ваш IP виден в торрент-рое (в Германии/Австрии лучше использовать Debrid)'
    ]
  },
  torrserver: {
    title: 'Свой TorrServer (Локальный сервер)',
    badge: 'Для продвинутых пользователей',
    leftNode: 'Консоль Switch',
    arrowLabel: 'HTTP-поток (LAN)',
    rightNode: 'TorrServer (ПК/NAS)',
    description: 'Если у вас в домашней сети есть ПК, роутер или домашний сервер (NAS/Raspberry Pi) с запущенным TorrServer, pipensx может делегировать скачивание ему, а консоль будет принимать готовый высокоскоростной HTTP-поток без нагрузки на Wi-Fi чип Switch.',
    features: [
      '✅ Бесплатно, без сторонних платных подписок',
      '✅ Экономит заряд батареи и снижает нагрузку на процессор Switch',
      'ℹ️ Требует заранее установленный TorrServer в локальной сети'
    ]
  },
  debrid: {
    title: 'Debrid-сервисы (Real-Debrid / TorBox / AllDebrid)',
    badge: 'Максимальная скорость и приватность',
    leftNode: 'Консоль Switch',
    arrowLabel: 'Зашифрованный HTTPS / CDN',
    rightNode: 'Debrid Облако',
    description: 'Облачные дебрид-сервисы мгновенно скачивают торрент на свои высокоскоростные сервера (или берут из уже готового кэша) и отдают вашей консоли файл по защищённому HTTPS-каналу на максимальной скорости вашего интернета.',
    features: [
      '🚀 Мгновенный старт без поиска пиров для популярных раздач',
      '🔒 Провайдер видит только обычный HTTPS-трафик (безопасно для ЕС/США)',
      'ℹ️ Требуется платная подписка (API-токен вводится в настройках pipensx)'
    ]
  }
};

function initModeSelector() {
  const modeTabs = document.querySelectorAll('.mode-tab');
  const titleEl = document.getElementById('modeTitle');
  const badgeEl = document.getElementById('modeRecBadge');
  const descEl = document.getElementById('modeDesc');
  const featuresEl = document.getElementById('modeFeatures');
  const diagramEl = document.getElementById('modeDiagram');

  if (!modeTabs.length || !titleEl) return;

  modeTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const modeKey = tab.getAttribute('data-mode');
      const data = downloadModesData[modeKey];
      if (!data) return;

      modeTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      titleEl.textContent = data.title;
      badgeEl.textContent = data.badge;
      descEl.textContent = data.description;

      // Update diagram
      diagramEl.innerHTML = `
        <div class="diagram-node">${data.leftNode}</div>
        <div class="diagram-arrow">
          <span>${data.arrowLabel}</span>
          <div class="arrow-line"></div>
        </div>
        <div class="diagram-node">${data.rightNode}</div>
      `;

      // Update features
      featuresEl.innerHTML = data.features.map(f => `<div class="m-feat">${f}</div>`).join('');
    });
  });
}

/* --------------------------------------------------------------------------
   5. Lightbox Modal for Screenshots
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
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    modal.classList.remove('active');
    modalImg.src = '';
    document.body.style.overflow = '';
  }

  // Bind to all zoomable images
  document.querySelectorAll('.zoomable-img').forEach(img => {
    img.addEventListener('click', () => {
      const caption = img.getAttribute('data-caption') || img.alt;
      openLightbox(img.src, caption);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (backdrop) backdrop.addEventListener('click', closeLightbox);

  // Close on ESC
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
        btn.textContent = 'Скопировано! ✓';
        btn.classList.add('copied');

        setTimeout(() => {
          btn.textContent = originalText;
          btn.classList.remove('copied');
        }, 2000);
      } catch (err) {
        console.error('Ошибка копирования:', err);
      }
    });
  });
}

/* --------------------------------------------------------------------------
   7. FAQ Accordion
   -------------------------------------------------------------------------- */
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const parent = btn.closest('.faq-item');
    if (!parent) return;

    const isActive = parent.classList.contains('active');
    // Close other items
    document.querySelectorAll('.faq-item').forEach(item => item.classList.remove('active'));

    if (!isActive) {
      parent.classList.add('active');
    }
  });
});
