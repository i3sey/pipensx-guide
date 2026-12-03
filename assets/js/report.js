const WORKER_URL = "https://pipensx-feedback.i3sey.workers.dev";
const MAX_FILES = 4;
const MAX_TOTAL_BYTES = 10 * 1024 * 1024;
const ALLOWED_EXT = /\.(log|txt|zip|jpe?g|png|webp)$/i;

const reportI18n = {
  ru: {
    pageTitle: "pipensx — сообщить об ошибке",
    locationReport: "Обратная связь",
    themeDark: "Базовая чёрная",
    themeLight: "Базовая белая",
    reportEyebrow: "ОБРАТНАЯ СВЯЗЬ И БАГ-РЕПОРТ",
    reportTitle: "Отправить отчёт без авторизации",
    reportLead:
      "Аккаунт GitHub или Google не нужен. Опишите, что произошло, и прикрепите файл pipensx.log или фото экрана с QR-логами.",
    fieldTypeLabel: "Тип обращения",
    typeBug: "Ошибка / вылет",
    typeFeedback: "Идея / фидбэк",
    typeQuestion: "Вопрос",
    fieldDescLabel: "Что произошло?",
    fieldDescPlaceholder:
      "Опишите, что вы делали перед ошибкой (например: скачивал торрент, устанавливал NSP/NSZ, открывал каталог).",
    fieldFilesLabel: "Логи или фото QR-экрана",
    btnChooseFiles: "Выбрать pipensx.log или фото",
    dropzoneHint:
      "Или перетащите файлы сюда. До 4 файлов (.log, .txt, .zip, .jpg, .png, .webp), суммарно до 10 МБ.",
    fieldVersionLabel: "Версия pipensx и прошивки (необязательно)",
    fieldVersionPlaceholder: "Например: pipensx 0.4.x, Atmosphère 1.8, HOS 19.0",
    fieldContactLabel: "Контакт для ответа (необязательно)",
    fieldContactPlaceholder: "Telegram @username, Discord или email",
    fieldContactHint: "Оставьте пустым, если хотите отправить полностью анонимно.",
    requiredLegend: "* Обязательные поля",
    btnSubmit: "Отправить отчёт",
    btnSending: "Отправка...",
    btnRemove: "Удалить",
    asideHeading: "Как достать логи за 10 секунд",
    asideBadgePhoto: "БЫСТРЕЕ ВСЕГО",
    asidePhotoTitle: "Фото экрана с QR-логами",
    asidePhotoDesc:
      "Внутри pipensx нажмите кнопку Минус (−) 3 раза подряд (или откройте Помощь → Сообщить об ошибке) и сфотографируйте экран с QR-кодами.",
    asideBadgeFile: "ЛУЧШИЙ ВАРИАНТ",
    asideFileTitle: "Файл pipensx.log",
    asideFileDesc:
      "Если есть доступ к SD-карте (картридер, Hekate UMS или FTP), прикрепите сам файл pipensx.log — в нём полная диагностика.",
    asideWhereTitle: "Куда уходит отчёт?",
    asideWhereDesc:
      "Описание автоматически создаст GitHub Issue, а файл лога или фото сразу придут разработчику в Telegram.",
    btnBackGuide: "Назад к руководству",
    errNoDesc: "Пожалуйста, опишите проблему перед отправкой.",
    errNoFiles:
      "Пожалуйста, прикрепите pipensx.log или фото экрана с QR-логами (нажмите Минус 3 раза в pipensx).",
    errTooManyFiles: "Можно прикрепить не более 4 файлов.",
    errTooLarge: "Общий размер файлов превышает 10 МБ.",
    errBadExt: "Неподдерживаемый формат файла. Разрешены: .log, .txt, .zip, .jpg, .png, .webp.",
    errNetwork: "Не удалось отправить отчёт. Проверьте интернет и попробуйте снова.",
    okSent: "Отчёт отправлен! Спасибо за помощь в улучшении pipensx.",
    okIssueLink: "Открыть созданный GitHub Issue"
  },
  en: {
    pageTitle: "pipensx — Report a Bug",
    locationReport: "Feedback",
    themeDark: "Basic Black",
    themeLight: "Basic White",
    reportEyebrow: "FEEDBACK & BUG REPORT",
    reportTitle: "Send a report without logging in",
    reportLead:
      "No GitHub or Google account needed. Describe what happened and attach pipensx.log or a photo of the QR logs screen.",
    fieldTypeLabel: "What are you sending?",
    typeBug: "Bug / Crash",
    typeFeedback: "Feedback / Idea",
    typeQuestion: "Question",
    fieldDescLabel: "What happened?",
    fieldDescPlaceholder:
      "Describe what you were doing right before the issue (e.g. downloading a torrent, installing NSP/NSZ, opening Catalog).",
    fieldFilesLabel: "Logs or QR photo",
    btnChooseFiles: "Choose pipensx.log or photo",
    dropzoneHint:
      "Or drag and drop files here. Up to 4 files (.log, .txt, .zip, .jpg, .png, .webp), 10 MB total.",
    fieldVersionLabel: "pipensx & Switch firmware version (optional)",
    fieldVersionPlaceholder: "e.g. pipensx 0.4.x, Atmosphère 1.8, HOS 19.0",
    fieldContactLabel: "Contact for reply (optional)",
    fieldContactPlaceholder: "Telegram @username, Discord, or email",
    fieldContactHint: "Leave empty if you want to stay completely anonymous.",
    requiredLegend: "* Required fields",
    btnSubmit: "Send report",
    btnSending: "Sending...",
    btnRemove: "Remove",
    asideHeading: "How to get logs in 10 seconds",
    asideBadgePhoto: "FASTEST",
    asidePhotoTitle: "Photo of QR logs",
    asidePhotoDesc:
      "In pipensx, press Minus (−) 3 times in a row (or open Help → Report a bug) and take a clear photo of the QR code screen.",
    asideBadgeFile: "BEST",
    asideFileTitle: "pipensx.log file",
    asideFileDesc:
      "If you have access to your SD card (card reader, Hekate UMS, or FTP), attach pipensx.log directly — it contains the full diagnostic trace.",
    asideWhereTitle: "Where does it go?",
    asideWhereDesc:
      "Your description creates a GitHub Issue automatically, and your log file or photo is sent directly to the developer in Telegram.",
    btnBackGuide: "Back to guide",
    errNoDesc: "Please describe what happened before sending.",
    errNoFiles:
      "Please attach pipensx.log or a photo of the QR logs screen (press Minus 3 times in pipensx).",
    errTooManyFiles: "You can attach up to 4 files.",
    errTooLarge: "Total file size exceeds 10 MB.",
    errBadExt: "Unsupported file type. Allowed: .log, .txt, .zip, .jpg, .png, .webp.",
    errNetwork: "Failed to send report. Check your connection and try again.",
    okSent: "Report sent! Thank you for helping improve pipensx.",
    okIssueLink: "Open created GitHub Issue"
  }
};

let currentLang = "ru";
let selectedFiles = [];

function t(key) {
  return (reportI18n[currentLang] && reportI18n[currentLang][key]) || reportI18n.ru[key] || key;
}

function applyTheme(theme) {
  const next = theme === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  try {
    localStorage.setItem("pipensx_theme", next);
  } catch (e) { /* ignore */ }
  const themeLabel = document.getElementById("themeLabel");
  if (themeLabel) {
    themeLabel.textContent = next === "light" ? t("themeLight") : t("themeDark");
  }
}

function applyLanguage(lang) {
  currentLang = lang === "en" ? "en" : "ru";
  document.documentElement.lang = currentLang;
  document.title = t("pageTitle");
  try {
    localStorage.setItem("pipensx_lang", currentLang);
  } catch (e) { /* ignore */ }

  const langLabel = document.getElementById("langLabel");
  if (langLabel) langLabel.textContent = currentLang.toUpperCase();

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (reportI18n[currentLang][key]) {
      el.textContent = reportI18n[currentLang][key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (reportI18n[currentLang][key]) {
      el.setAttribute("placeholder", reportI18n[currentLang][key]);
    }
  });

  const theme = document.documentElement.getAttribute("data-theme") || "dark";
  const themeLabel = document.getElementById("themeLabel");
  if (themeLabel) {
    themeLabel.textContent = theme === "light" ? t("themeLight") : t("themeDark");
  }

  renderFileList();
}

function updateClock() {
  const clockEl = document.getElementById("horizonClock");
  if (!clockEl) return;
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  clockEl.textContent = `${hh}:${mm}`;
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function showStatus(kind, message, issueUrl) {
  const banner = document.getElementById("status-banner");
  banner.className = `status-banner visible ${kind}`;
  banner.textContent = "";

  const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  icon.setAttribute("width", "18");
  icon.setAttribute("height", "18");
  icon.setAttribute("viewBox", "0 0 24 24");
  icon.setAttribute("fill", "none");
  icon.setAttribute("stroke", "currentColor");
  icon.setAttribute("stroke-width", "2");
  icon.setAttribute("aria-hidden", "true");
  icon.style.flexShrink = "0";
  icon.style.marginTop = "2px";

  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute(
    "d",
    kind === "success"
      ? "M20 6L9 17l-5-5"
      : "M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"
  );
  icon.appendChild(path);
  banner.appendChild(icon);

  const textWrap = document.createElement("div");
  const msgSpan = document.createElement("span");
  msgSpan.textContent = message;
  textWrap.appendChild(msgSpan);

  if (issueUrl) {
    textWrap.appendChild(document.createTextNode(" "));
    const link = document.createElement("a");
    link.href = issueUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = t("okIssueLink");
    textWrap.appendChild(link);
  }

  banner.appendChild(textWrap);
}

function clearStatus() {
  const banner = document.getElementById("status-banner");
  banner.className = "status-banner";
  banner.textContent = "";
}

function addFiles(fileList) {
  clearStatus();
  const incoming = Array.from(fileList || []);
  for (const file of incoming) {
    if (!ALLOWED_EXT.test(file.name)) {
      showStatus("error", t("errBadExt"));
      return;
    }
    if (selectedFiles.length >= MAX_FILES) {
      showStatus("error", t("errTooManyFiles"));
      return;
    }
    const nextTotal = selectedFiles.reduce((sum, f) => sum + f.size, 0) + file.size;
    if (nextTotal > MAX_TOTAL_BYTES) {
      showStatus("error", t("errTooLarge"));
      return;
    }
    const dup = selectedFiles.some((f) => f.name === file.name && f.size === file.size);
    if (!dup) {
      selectedFiles.push(file);
    }
  }
  renderFileList();
}

function renderFileList() {
  const listEl = document.getElementById("file-list");
  if (!listEl) return;
  listEl.textContent = "";

  selectedFiles.forEach((file, index) => {
    const li = document.createElement("li");
    li.className = "file-item";

    const meta = document.createElement("div");
    meta.className = "file-meta";

    const nameSpan = document.createElement("span");
    nameSpan.className = "file-name";
    nameSpan.textContent = file.name;

    const sizeSpan = document.createElement("span");
    sizeSpan.className = "file-size";
    sizeSpan.textContent = `(${formatBytes(file.size)})`;

    meta.appendChild(nameSpan);
    meta.appendChild(sizeSpan);

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "file-remove";
    removeBtn.textContent = t("btnRemove");
    removeBtn.addEventListener("click", () => {
      selectedFiles.splice(index, 1);
      renderFileList();
    });

    li.appendChild(meta);
    li.appendChild(removeBtn);
    listEl.appendChild(li);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  let savedLang = "ru";
  let savedTheme = "dark";
  try {
    savedLang = localStorage.getItem("pipensx_lang") || "ru";
    savedTheme = localStorage.getItem("pipensx_theme") || "dark";
  } catch (e) { /* ignore */ }

  applyTheme(savedTheme);
  applyLanguage(savedLang);
  updateClock();
  setInterval(updateClock, 30000);

  document.getElementById("langToggleBtn").addEventListener("click", () => {
    applyLanguage(currentLang === "ru" ? "en" : "ru");
  });

  document.getElementById("themeToggleBtn").addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme") || "dark";
    applyTheme(cur === "dark" ? "light" : "dark");
  });

  const fileInput = document.getElementById("file-input");
  const pickBtn = document.getElementById("file-pick-btn");
  const dropzone = document.getElementById("dropzone");
  const form = document.getElementById("report-form");
  const submitBtn = document.getElementById("submit-btn");
  const submitLabel = submitBtn.querySelector("span");

  pickBtn.addEventListener("click", () => fileInput.click());

  fileInput.addEventListener("change", () => {
    addFiles(fileInput.files);
    fileInput.value = "";
  });

  dropzone.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropzone.classList.add("drag-over");
  });

  dropzone.addEventListener("dragleave", () => {
    dropzone.classList.remove("drag-over");
  });

  dropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    dropzone.classList.remove("drag-over");
    if (e.dataTransfer && e.dataTransfer.files) {
      addFiles(e.dataTransfer.files);
    }
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearStatus();

    const description = document.getElementById("description").value.trim();
    if (!description) {
      showStatus("error", t("errNoDesc"));
      document.getElementById("description").focus();
      return;
    }

    if (selectedFiles.length === 0) {
      showStatus("error", t("errNoFiles"));
      pickBtn.focus();
      return;
    }

    const typeInput = form.querySelector('input[name="type"]:checked');
    const formData = new FormData();
    formData.append("type", typeInput ? typeInput.value : "bug");
    formData.append("description", description);
    formData.append("version", document.getElementById("version").value.trim());
    formData.append("contact", document.getElementById("contact").value.trim());
    formData.append("lang", currentLang);
    selectedFiles.forEach((file) => formData.append("files", file, file.name));

    submitBtn.disabled = true;
    submitLabel.textContent = t("btnSending");

    try {
      const response = await fetch(WORKER_URL, {
        method: "POST",
        body: formData
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.ok) {
        showStatus("error", data.error || t("errNetwork"));
        return;
      }

      showStatus("success", t("okSent"), data.issueUrl || "");
      form.reset();
      selectedFiles = [];
      renderFileList();
    } catch {
      showStatus("error", t("errNetwork"));
    } finally {
      submitBtn.disabled = false;
      submitLabel.textContent = t("btnSubmit");
    }
  });
});
