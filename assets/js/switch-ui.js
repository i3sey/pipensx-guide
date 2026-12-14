let refreshStart;
// ==========================================================================
// pipensx - Horizon OS guide logic
// The URL hash is the only source of truth: #section/param/param
// ==========================================================================

const SECTIONS = ['overview', 'start', 'install', 'sources', 'network', 'storage', 'help'];

const SOURCE_BASE = {
  notultranx: 'srcNotultranx',
  direct: 'srcDirect',
  torrserver: 'srcTorrserver',
  realdebrid: 'srcRealdebrid',
  alldebrid: 'srcAlldebrid',
  torbox: 'srcTorbox',
  debridlink: 'srcDebridlink',
  premiumize: 'srcPremiumize'
};
const CLOUD_SOURCES = new Set(['realdebrid', 'alldebrid', 'torbox', 'debridlink', 'premiumize']);

const STEPS = [
  { img: 'step1_ultrahand.jpg', cap: 'step1Cap' },
  { img: 'step2_packages.jpg', cap: 'step2Cap' },
  { img: 'step3_ultratuner.jpg', cap: 'step3Cap' },
  { img: 'step4_homebrews.jpg', cap: 'step4Cap' },
  { img: 'step5_pipensx_install.jpg', cap: 'step5Cap' }
];

const state = {
  lang: 'ru',
  section: 'overview',
  source: 'notultranx',
  step: 1,
  flashTimer: null
};

/* --------------------------------------------------------------------------
   1. Storage that never throws (blocked on file:// in some browsers)
   -------------------------------------------------------------------------- */
function readStore(key) {
  try {
    return localStorage.getItem(key);
  } catch (error) {
    return null;
  }
}

function writeStore(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    /* private mode or blocked storage: the guide still works */
  }
}

/* --------------------------------------------------------------------------
   2. Translation
   -------------------------------------------------------------------------- */
function t(key) {
  const dict = i18n[state.lang] || i18n.ru;
  return dict[key] !== undefined ? dict[key] : key;
}

function applyI18n() {
  const dict = i18n[state.lang] || i18n.ru;
  document.documentElement.lang = state.lang;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const value = dict[el.dataset.i18n];
    if (value !== undefined) el.textContent = value;
  });

  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    const value = dict[el.dataset.i18nAria];
    if (value !== undefined) el.setAttribute('aria-label', value);
  });

  document.querySelectorAll('[data-i18n-alt]').forEach(el => {
    const value = dict[el.dataset.i18nAlt];
    if (value !== undefined) el.setAttribute('alt', value);
  });

  const themeLabel = document.getElementById('themeLabel');
  if (themeLabel) {
    const theme = document.documentElement.getAttribute('data-theme') || 'dark';
    themeLabel.textContent = theme === 'dark' ? t('themeNameDark') : t('themeNameLight');
  }

  const langLabel = document.getElementById('langLabel');
  if (langLabel) langLabel.textContent = state.lang.toUpperCase();

  const locationLabel = document.getElementById('locationLabel');
  if (locationLabel) locationLabel.textContent = t('nav' + capitalize(state.section));

  document.querySelectorAll('.horizon-share-btn').forEach(btn => btn.classList.remove('is-copied'));

  refreshStepFigure();
  renderSourceDetail();
  updateDocumentTitle();
}

function setLanguage(lang, persist) {
  if (!i18n[lang]) return;
  state.lang = lang;
  applyI18n();
  refreshStart();
  if (persist) writeStore('pipensx_lang', lang);
}

/* --------------------------------------------------------------------------
   3. Theme
   -------------------------------------------------------------------------- */
function setTheme(theme, persist) {
  document.documentElement.setAttribute('data-theme', theme);
  const themeLabel = document.getElementById('themeLabel');
  if (themeLabel) {
    themeLabel.textContent = theme === 'dark' ? t('themeNameDark') : t('themeNameLight');
  }
  if (persist) writeStore('pipensx_theme', theme);
}

/* --------------------------------------------------------------------------
   4. Routing: #install, #install/pc, #install/wifi/4, #sources/torbox, #help/applet
   -------------------------------------------------------------------------- */
function parseRoute() {
  let raw = location.hash.replace(/^#\/?/, '');
  try {
    raw = decodeURIComponent(raw);
  } catch (error) {
    raw = '';
  }

  const [rawSection, a = '', b = ''] = raw.split('/');
  const section = SECTIONS.includes(rawSection) ? rawSection : 'overview';
  return { section, a, b };
}

function replaceHash(hash) {
  if (location.hash === hash) return;
  try {
    history.replaceState(null, '', hash);
  } catch (error) {
    // file:// and some sandboxes refuse history updates: keep the state in memory
    location.hash = hash;
  }
}

function renderRoute(isInitial) {
  const route = parseRoute();
  state.section = route.section;

  document.querySelectorAll('.horizon-screen').forEach(screen => {
    const active = screen.dataset.section === route.section;
    screen.classList.toggle('is-active', active);
    if (active) screen.scrollTop = 0;
  });

  document.querySelectorAll('.horizon-nav-btn').forEach(btn => {
    const active = btn.dataset.route === route.section;
    btn.classList.toggle('is-active', active);
    if (active) {
      btn.setAttribute('aria-current', 'page');
      centerInSidebar(btn);
    } else {
      btn.removeAttribute('aria-current');
    }
  });

  const locationLabel = document.getElementById('locationLabel');
  if (locationLabel) locationLabel.textContent = t('nav' + capitalize(route.section));

  let anchor = null;

  if (route.section === 'install') {
    const tab = route.a === 'pc' ? 'pc' : 'wifi';
    const step = Number(route.b);
    if (tab === 'wifi' && step >= 1 && step <= STEPS.length) state.step = step;
    setInstallTab(tab);
    refreshStepFigure();
  }

  if (route.section === 'sources') {
    const key = route.a.toLowerCase();
    setSource(Object.hasOwn(SOURCE_BASE, key) ? key : state.source);
  }

  if (route.section === 'help' && route.a) {
    anchor = document.getElementById('faq-' + route.a);
    const block = document.getElementById('help-' + route.a);
    if (!anchor && block) {
      block.scrollIntoView({ block: 'start' });
    }
  }

  if (route.section === 'help') {
    document.querySelectorAll('.horizon-faq').forEach(item => {
      item.open = item === anchor;
    });
  }

  updateDocumentTitle();

  if (isInitial) return;

  if (anchor) {
    anchor.scrollIntoView({ block: 'center' });
    anchor.querySelector('summary').focus({ preventScroll: true });
  } else {
    focusScreen(route.section);
  }
}

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

// The sidebar turns into a horizontal strip on small screens: keep the current item visible
function centerInSidebar(button) {
  const nav = button.closest('.horizon-sidebar');
  if (!nav || nav.scrollWidth <= nav.clientWidth) return;

  const navRect = nav.getBoundingClientRect();
  const btnRect = button.getBoundingClientRect();
  nav.scrollLeft += btnRect.left - navRect.left - (nav.clientWidth - btnRect.width) / 2;
}

function updateDocumentTitle() {
  document.title = `${t('nav' + capitalize(state.section))} · ${t('appName')}`;
}

function navigate(section) {
  if (location.hash === '#' + section) {
    renderRoute(false);
    return;
  }
  location.hash = section;
}

function focusScreen(section) {
  const screen = document.getElementById('screen-' + section);
  if (!screen) return;

  const heading = screen.querySelector('.horizon-section-title');
  if (heading) heading.focus({ preventScroll: true });
}

/* --------------------------------------------------------------------------
   5. Install: tabs and the step preview
   -------------------------------------------------------------------------- */
function setInstallTab(tab) {
  document.querySelectorAll('.horizon-tab').forEach(button => {
    const active = button.dataset.tab === tab;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-selected', String(active));
    button.tabIndex = active ? 0 : -1;
  });

  document.getElementById('panelWifi').hidden = tab !== 'wifi';
  document.getElementById('panelPc').hidden = tab !== 'pc';
}

function initInstallTabs() {
  const tabs = Array.from(document.querySelectorAll('.horizon-tab'));

  tabs.forEach((button, index) => {
    button.addEventListener('click', () => {
      const tab = button.dataset.tab;
      setInstallTab(tab);
      replaceHash(tab === 'pc' ? '#install/pc' : '#install/wifi/' + state.step);
    });

    button.addEventListener('keydown', event => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      event.preventDefault();
      const next = tabs[(index + (event.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      next.focus();
      next.click();
    });
  });

  document.querySelectorAll('.horizon-step').forEach(button => {
    button.addEventListener('click', () => {
      state.step = Number(button.dataset.step);
      refreshStepFigure();
      replaceHash('#install/wifi/' + state.step);
    });
  });

  refreshStepFigure();
}

function refreshStepFigure() {
  const steps = document.querySelectorAll('.horizon-step');
  if (!steps.length) return;

  const current = STEPS[state.step - 1] || STEPS[0];

  steps.forEach(button => {
    const active = Number(button.dataset.step) === state.step;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });

  const img = document.getElementById('stepFigureImg');
  const btn = document.getElementById('stepFigureBtn');
  const cap = document.getElementById('stepFigureCap');
  const src = './assets/images/' + current.img;

  if (img.getAttribute('src') !== src) img.setAttribute('src', src);
  img.dataset.i18nAlt = current.cap;
  img.setAttribute('alt', t(current.cap));
  if (btn) btn.dataset.zoom = src;
  if (cap) {
    cap.dataset.i18n = current.cap;
    cap.textContent = t(current.cap);
  }
}

/* --------------------------------------------------------------------------
   6. Download sources
   -------------------------------------------------------------------------- */
function setSource(key) {
  if (!SOURCE_BASE[key]) return;
  state.source = key;

  document.querySelectorAll('[data-source]').forEach(row => {
    const active = row.dataset.source === key;
    row.classList.toggle('is-active', active);
    row.setAttribute('aria-checked', String(active));
    row.tabIndex = active ? 0 : -1;
  });

  renderSourceDetail();
}

function renderSourceDetail() {
  const base = SOURCE_BASE[state.source];
  if (!base) return;

  const cloud = CLOUD_SOURCES.has(state.source);
  const instructions = cloud ? 'cloud' : base;
  const title = t(base + 'Title');
  document.getElementById('sourceDetailTitle').textContent = title;
  document.getElementById('sourceDetailDesc').textContent = t(base + 'Desc');
  document.getElementById('sourceStreamText').textContent = t(instructions + 'Stream');
  document.getElementById('sourceNodeRight').textContent = t(base + 'Right');
  document.getElementById('sourceNote').textContent = t(instructions + 'Note');
  document.getElementById('cloudInfo').hidden = !cloud;

  const steps = t(instructions + 'Setup')
    .replace('{provider}', title)
    .replace('{key}', t(state.source === 'realdebrid' ? 'apiToken' : 'apiKey'));
  document.getElementById('sourceSteps').replaceChildren(...steps.split('\n').map(text => {
    const item = document.createElement('li');
    item.textContent = text;
    return item;
  }));
}

function initSources() {
  const rows = Array.from(document.querySelectorAll('[data-source]'));

  rows.forEach((row, index) => {
    row.addEventListener('click', () => {
      setSource(row.dataset.source);
      replaceHash('#sources/' + row.dataset.source);
    });

    row.addEventListener('keydown', event => {
      const isNext = event.key === 'ArrowDown' || event.key === 'ArrowRight';
      const isPrev = event.key === 'ArrowUp' || event.key === 'ArrowLeft';
      if (!isNext && !isPrev) return;
      event.preventDefault();
      const next = rows[(index + (isNext ? 1 : rows.length - 1)) % rows.length];
      next.focus();
      next.click();
    });
  });
}

/* --------------------------------------------------------------------------
   7. Help: one open question at a time, each one linkable
   -------------------------------------------------------------------------- */
function initFaq() {
  const items = Array.from(document.querySelectorAll('.horizon-faq'));

  items.forEach(item => {
    item.addEventListener('toggle', () => {
      if (item.open) {
        items.forEach(other => {
          if (other !== item) other.open = false;
        });
      }

      const open = items.find(entry => entry.open);
      if (location.hash.startsWith('#help')) {
        replaceHash(open ? '#help/' + open.id.replace('faq-', '') : '#help');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   8. Share: copy a link to whatever is open right now
   -------------------------------------------------------------------------- */
function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
  }
  return Promise.resolve(fallbackCopy(text));
}

function fallbackCopy(text) {
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.position = 'fixed';
  field.style.opacity = '0';
  document.body.appendChild(field);
  field.select();
  try {
    document.execCommand('copy');
  } catch (error) {
    /* nothing else we can do; the URL is still visible in the address bar */
  }
  document.body.removeChild(field);
}

function announce(message) {
  const live = document.getElementById('liveStatus');
  if (live) live.textContent = message;
}

function initShare() {
  document.querySelectorAll('[data-share]').forEach(button => {
    const label = button.querySelector('[data-i18n]');

    button.addEventListener('click', () => {
      copyText(location.href);
      button.classList.add('is-copied');
      if (label) label.textContent = t('linkCopied');
      announce(t('linkCopied'));

      if (state.flashTimer) clearTimeout(state.flashTimer);
      state.flashTimer = setTimeout(() => {
        button.classList.remove('is-copied');
        if (label) label.textContent = t('copyLink');
      }, 1600);
    });
  });
}

/* --------------------------------------------------------------------------
   9. Modals
   -------------------------------------------------------------------------- */
const modalState = { open: null, lastFocus: null };

function openModal(modal) {
  if (!modal) return;
  modalState.lastFocus = document.activeElement;
  modal.hidden = false;
  modalState.open = modal;

  const target = modal.querySelector('.horizon-modal-close') || modal;
  target.focus();
}

function closeModal(modal) {
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  if (modalState.open === modal) modalState.open = null;
  if (modalState.lastFocus && document.contains(modalState.lastFocus)) {
    modalState.lastFocus.focus();
  }
  modalState.lastFocus = null;
}

function trapFocus(event) {
  const modal = modalState.open;
  if (!modal || event.key !== 'Tab') return;

  const focusable = modal.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])');
  if (!focusable.length) return;

  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function initModals() {
  const qrModal = document.getElementById('qrModal');
  const imgModal = document.getElementById('imgModal');
  const imgEl = document.getElementById('modalImageEl');
  const imgCaption = document.getElementById('imgModalCaption');

  document.getElementById('btnActionQr').addEventListener('click', () => openModal(qrModal));
  document.getElementById('qrModalClose').addEventListener('click', () => closeModal(qrModal));
  document.getElementById('imgModalClose').addEventListener('click', () => closeModal(imgModal));

  document.querySelectorAll('[data-close-modal]').forEach(backdrop => {
    backdrop.addEventListener('click', () => closeModal(backdrop.closest('.horizon-modal')));
  });

  document.querySelectorAll('.horizon-figure-btn').forEach(button => {
    button.addEventListener('click', () => {
      const figure = button.closest('figure');
      const image = button.querySelector('img');
      imgEl.src = button.dataset.zoom || image.src;
      imgEl.alt = image.alt || '';
      imgCaption.textContent = figure ? figure.querySelector('figcaption').textContent : image.alt;
      openModal(imgModal);
    });
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      if (!qrModal.hidden) closeModal(qrModal);
      if (!imgModal.hidden) closeModal(imgModal);
      return;
    }
    trapFocus(event);
  });
}

/* --------------------------------------------------------------------------
   10. Shell
   -------------------------------------------------------------------------- */
function initOverview() {
  const screens = ['screen_catalog', 'guide_download_mode', 'screen_detail', 'screen_downloads', 'screen_installed'];
  const preview = document.querySelector('.device img');
  const dots = document.querySelectorAll('[data-slide]');
  let current = 0;

  document.querySelectorAll('.slider button').forEach(button => {
    button.addEventListener('click', () => {
      current = button.dataset.step
        ? (current + Number(button.dataset.step) + screens.length) % screens.length
        : Number(button.dataset.slide);
      preview.src = `./assets/images/${screens[current]}.jpg`;
      preview.dataset.i18nAlt = 'shot' + current;
      preview.alt = t(preview.dataset.i18nAlt);
      dots.forEach((dot, i) => dot.setAttribute('aria-pressed', i === current));
    });
  });

  const dialog = document.getElementById('featureDetail');
  const link = document.getElementById('detailLink');
  const docs = 'https://github.com/i3sey/pipensx/blob/main/docs/';
  const destinations = [
    ['#sources', 'navSources'],
    [docs + 'CATALOG_SEARCH.md', 'readDocs'],
    ['#network', 'navNetwork'],
    ['#help', 'navHelp'],
    [docs + 'HOMEBREW.md', 'readDocs'],
    [docs + 'REMOTE_LIBRARY.md', 'readDocs']
  ];
  document.querySelectorAll('[data-feature]').forEach(button => {
    button.addEventListener('click', () => {
      const index = button.dataset.feature;
      document.getElementById('detailTitle').textContent = t('feature' + index);
      document.getElementById('detailBody').textContent = t('body' + index);
      const [href, label] = destinations[index];
      link.href = href;
      link.textContent = t(label);
      dialog.showModal();
    });
  });
  dialog.querySelector('.dismiss').onclick = link.onclick = () => dialog.close();
  window.addEventListener('hashchange', () => dialog.close());
}

function initNavigation() {
  const toggle = document.getElementById('toggleNav');
  const menu = document.getElementById('sidebar');
  const close = () => toggle.setAttribute('aria-expanded', 'false');
  toggle.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', toggle.getAttribute('aria-expanded') !== 'true');
  });
  document.addEventListener('click', event => {
    if (!toggle.contains(event.target)) close();
  });
  document.addEventListener('focusin', event => {
    if (!menu.contains(event.target) && event.target !== toggle) close();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      close();
      toggle.focus();
    }
  });
  window.addEventListener('hashchange', close);
}

function initShell() {
  initNavigation();
  document.getElementById('themeToggleBtn').addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    setTheme(current === 'dark' ? 'light' : 'dark', true);
  });

  document.getElementById('langToggleBtn').addEventListener('click', () => {
    setLanguage(state.lang === 'ru' ? 'en' : 'ru', true);
  });

  // The skip link must not become a route: it only moves focus
  document.querySelector('.skip-link').addEventListener('click', event => {
    event.preventDefault();
    const viewport = document.getElementById('mainViewport');
    viewport.focus();
    viewport.scrollIntoView({ block: 'start' });
  });

  window.addEventListener('hashchange', () => renderRoute(false));
}

document.addEventListener('DOMContentLoaded', () => {
  state.lang = readStore('pipensx_lang') || 'ru';
  setTheme(readStore('pipensx_theme') || 'dark', false);

  initShell();
  initOverview();
  initInstallTabs();
  initSources();
  initFaq();
  initShare();
  initModals();

  applyI18n();
  renderRoute(true);
  refreshStart = initStartGuide();
});
