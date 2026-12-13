const WORKER_URL = "https://pipensx-feedback.i3sey.workers.dev";
const MAX_FILES = 4;
const MAX_TOTAL_BYTES = 10 * 1024 * 1024;
const ALLOWED_EXT = /\.(log|txt|zip|jpe?g|png|webp)$/i;
const TEXT_LOG_EXT = /\.(log|txt)$/i;
const IMAGE_EXT = /\.(jpe?g|png|webp)$/i;

const PIPENSX_LOG_MARKERS =
  /(?:\[\d+\]\s+\[(?:startup|ui|metadata|catalog|download|install|web|debrid|torrent|net|update|storage|error|warn)\]|Borealis\s+createWindow|CatalogService|DownloadManager|MainActivity|GameMetadataService|InstalledTitleService|pipensx)/i;

const ATMOSPHERE_CRASH_MARKERS =
  /(?:Atmosph[eè]re\s+Crash\s+Report|Report\s+formatted\s+by\s+Atmosph[eè]re|Program\s+ID:\s*[0-9a-fA-F]{16})/i;

const WEB_COMPANION_QR_RE =
  /^https?:\/\/(?:(?:192\.168|10\.\d{1,3}|172\.(?:1[6-9]|2\d|3[01]))\.\d{1,3}\.\d{1,3}|localhost)(?::\d+)?(?:\/|$)/i;

const GITHUB_GUIDE_QR_RE =
  /^https?:\/\/(?:www\.)?(?:github\.com\/i3sey|i3sey\.github\.io)/i;

const GENERIC_URL_RE = /^https?:\/\//i;

const GUIDE_LINKS = {
  troubleshooting: "./index.html#help/faq",
  storage: "./index.html#help/storage",
  ports: "./index.html#help/faq",
  sources: "./index.html#sources",
  notultranx: "./index.html#sources/notultranx",
  debrid: "./index.html#sources/torbox",
  applet: "./index.html#help/applet",
  updates: "./index.html#help/updates",
  web: "./index.html#help/web"
};

const reportI18n = {
  ru: {
    pageTitle: "pipensx — помощник и обратная связь",
    locationReport: "Помощь и отчёт",
    themeDark: "Базовая чёрная",
    themeLight: "Базовая белая",
    reportTitle: "Центр помощи",
    tabWizard: "Помощник",
    tabDirectForm: "Отправить отчёт",
    wizardBack: "Назад",
    wizardRestart: "Сначала",
    wizardRootCrumb: "Выбор проблемы",
    wizardSolutionBadge: "ГОТОВОЕ РЕШЕНИЕ",
    wizardActionBadge: "ЗАПРОС РАЗРАБОТЧИКУ",
    wizardOpenGuide: "Открыть раздел в руководстве →",
    wizardStillBroken: "Не помогло — отправить баг-репорт",
    contextPathLabel: "Ветка помощника:",
    btnBackToWizard: "← В помощник",
    fieldTypeLabel: "Тип обращения",
    typeBug: "Ошибка / вылет",
    typeAutodeploy: "Проверка автоустановки",
    typeCatalog: "Запрос в каталог",
    typeFeedback: "Идея / фидбэк",
    fieldGameLabel: "Игра / порт / мод (и Title ID, если знаете)",
    fieldGamePlaceholder: "Например: GTA Vice City (порт) или Zelda TotK [0100F2C0115B6000]",
    fieldLaunchModeLabel: "Как запущен pipensx?",
    optSelect: "Выберите...",
    optLaunchTakeover: "Title Takeover (R + любая игра)",
    optLaunchApplet: "Applet Mode (через Альбом)",
    optUnknown: "Не уверен / не знаю",
    fieldSourceLabel: "Источник загрузки",
    optNotApplicable: "Не относится / не выбрано",
    optOther: "Другой",
    fieldStageLabel: "На каком этапе проблема?",
    optStagePeers: "Поиск пиров / висит 0%",
    optStageDownload: "Во время скачивания",
    optStageInstallStart: "В начале установки (~1 МБ)",
    optStageInstallMid: "Ошибка в процессе установки",
    optStageAfter100: "Скачалось 100%, но нет в меню",
    optStageCrash: "Вылет или зависание интерфейса",
    fieldVersionLabel: "Версия pipensx и прошивки",
    fieldVersionPlaceholder: "Напр.: pipensx 1.8.0, HOS 19.0, Atmosphère 1.8",
    fieldDescLabel: "Подробности",
    fieldDescPlaceholder:
      "Опишите, что вы делали перед ошибкой и какой текст ошибки появился на экране.",
    fieldDescPlaceholderAutodeploy:
      "Укажите название игры/порта, откуда качали и что именно произошло (например: скачался архив вместо установки или игра не появилась в меню).",
    fieldDescPlaceholderCatalog:
      "Укажите точное название игры / DLC / обновления и регион (если важно).",
    fieldDescPlaceholderFeedback:
      "Опишите вашу идею, предложение или вопрос по работе pipensx.",
    fieldFilesLabel: "Логи или фото экрана с 3 QR-кодами",
    optionalTag: "(необязательно)",
    logWarnTitle: "Важно перед прикреплением:",
    logWarnBody:
      "Не закрывайте pipensx после ошибки до снятия QR-кодов! Нужен экран с 3 QR-кодами (нажмите Минус − 3 раза подряд) или файл /switch/pipensx/pipensx.log. Одиночный QR веб-компаньона (1× Минус), QR GitHub и чёрный экран краша Atmosphère не подходят.",
    btnChooseFiles: "Выбрать pipensx.log или фото QR-логов",
    dropzoneHint:
      "Или перетащите файлы сюда. До 4 файлов (.log, .txt, .zip, .jpg, .png, .webp), суммарно до 10 МБ. Файлы проверяются автоматически.",
    confirmUnverifiedPhoto:
      "Подтверждаю, что на фото именно экран с QR-логами (3× Минус), а не веб-компаньон и не чёрный экран Atmosphère.",
    fieldContactLabel: "Контакт для ответа (необязательно)",
    fieldContactPlaceholder: "Telegram @username, Discord или email",
    fieldContactHint: "Оставьте пустым, если хотите отправить полностью анонимно.",
    requiredLegend: "* Обязательные поля",
    btnSubmit: "Отправить отчёт",
    btnSubmitAutodeploy: "Отправить запрос на проверку",
    btnSubmitCatalog: "Отправить запрос в каталог",
    btnSubmitFeedback: "Отправить фидбэк",
    btnSending: "Отправка...",
    btnRemove: "Удалить",
    asideHeading: "Как приложить логи",
    asidePhotoTitle: "Нажмите «−» три раза",
    asidePhotoDesc: "После ошибки оставьте pipensx открытым. Нажмите кнопку три раза подряд и сфотографируйте все QR-коды в одном кадре. Приложите фото к отчёту.",
    asideWrongTitle: "Какие фото не подойдут?",
    asideWrongDesc: "Одиночный QR-код веб-компаньона, ссылка на GitHub и чёрный экран Atmosphère не содержат нужных логов.",
    asideFileTitle: "Где найти файл лога?",
    asideFileDesc: "Вместо фото можно приложить файл с SD-карты. Откройте её через DBI → Run MTP Responder, FTP или картридер.",
    asideWhereTitle: "Кто увидит отчёт?",
    asideWhereDesc: "Описание ошибки или запроса появится в GitHub Issues. Логи и фото получит разработчик в Telegram.",
    btnBackGuide: "Руководство",
    badgeChecking: "ПРОВЕРКА...",
    badgeOk: "ПРОВЕРЕНО",
    badgeWarn: "ВНИМАНИЕ",
    badgeError: "НЕ ТОТ ФАЙЛ",
    verifyingMsg: "Анализируем содержимое файла...",
    verifyLogOk: "Обнаружен корректный лог pipensx.log.",
    verifyLogEmpty: "Файл пуст. Прикрепите /switch/pipensx/pipensx.log или фото экрана 3× Минус.",
    verifyLogAtmo:
      "Это краш-репорт Atmosphère, а не pipensx.log. Прикрепите /switch/pipensx/pipensx.log или фото экрана с 3 QR-кодами (3× Минус).",
    verifyLogUnknown:
      "Файл не похож на pipensx.log. Проверьте путь: /switch/pipensx/pipensx.log.",
    verifyZipOk: "ZIP-архив принят.",
    verifyQrOk: "Распознаны QR-логи pipensx #{session} ({found}/{total}).",
    verifyQrPartial:
      "Найдены QR-логи pipensx #{session}, но видно только {found} из {total} кодов — убедитесь, что в кадр попал весь экран, или добавьте второе фото.",
    verifyQrWebCompanion:
      "Это QR-код веб-компаньона (1× Минус)! Для логов нажмите Минус (−) 3 раза подряд или откройте Помощь → Сообщить об ошибке.",
    verifyQrGithub:
      "Это QR-код со ссылкой на GitHub / руководство, а не логи! Нажмите Минус (−) 3 раза подряд внутри pipensx.",
    verifyQrGenericUrl:
      "На фото обычный QR-код со ссылкой, а не экран QR-логов pipensx (3× Минус).",
    verifyQrNotFound:
      "QR-код на фото не распознан (возможны блики, размытие или это скриншот меню). Убедитесь, что это именно экран 3× Минус, и отметьте галочку ниже.",
    errNoGame: "Укажите название игры или порта.",
    errNoLaunchMode: "Выберите, как вы запускаете pipensx (Title Takeover или Applet Mode).",
    errNoDesc: "Пожалуйста, опишите проблему или запрос перед отправкой.",
    errNoFiles:
      "Для баг-репорта нужен pipensx.log или фото экрана с 3 QR-кодами (нажмите Минус 3 раза в pipensx).",
    errBlockedFiles:
      "Удалите неподходящие файлы (отмечены красным) и прикрепите настоящий pipensx.log или фото экрана 3× Минус.",
    errStillChecking: "Подождите секунду — идёт проверка прикреплённых файлов.",
    errConfirmUnverified:
      "Подтвердите галочкой под списком файлов, что на фото именно экран с QR-логами pipensx.",
    errTooManyFiles: "Можно прикрепить не более 4 файлов.",
    errTooLarge: "Общий размер файлов превышает 10 МБ.",
    errBadExt: "Неподдерживаемый формат файла. Разрешены: .log, .txt, .zip, .jpg, .png, .webp.",
    errNetwork: "Не удалось отправить отчёт. Проверьте интернет и попробуйте снова.",
    okSent: "Отправлено! Спасибо за помощь в улучшении pipensx.",
    okIssueLink: "Открыть созданный GitHub Issue"
  },
  en: {
    pageTitle: "pipensx — Help Assistant & Feedback",
    locationReport: "Help & Report",
    themeDark: "Basic Black",
    themeLight: "Basic White",
    reportTitle: "Help center",
    tabWizard: "Troubleshoot",
    tabDirectForm: "Send a report",
    wizardBack: "Back",
    wizardRestart: "Start over",
    wizardRootCrumb: "Choose issue",
    wizardSolutionBadge: "QUICK FIX",
    wizardActionBadge: "REQUEST TO DEVELOPER",
    wizardOpenGuide: "Open relevant guide section →",
    wizardStillBroken: "Didn't help — send a bug report",
    contextPathLabel: "Assistant path:",
    btnBackToWizard: "← Back to assistant",
    fieldTypeLabel: "Request type",
    typeBug: "Bug / Crash",
    typeAutodeploy: "Auto-install check",
    typeCatalog: "Catalog request",
    typeFeedback: "Feedback / Idea",
    fieldGameLabel: "Game / port / mod (and Title ID if known)",
    fieldGamePlaceholder: "e.g. GTA Vice City (port) or Zelda TotK [0100F2C0115B6000]",
    fieldLaunchModeLabel: "How do you launch pipensx?",
    optSelect: "Select...",
    optLaunchTakeover: "Title Takeover (hold R + any game)",
    optLaunchApplet: "Applet Mode (via Album)",
    optUnknown: "Not sure / unknown",
    fieldSourceLabel: "Download source",
    optNotApplicable: "Not applicable / none",
    optOther: "Other",
    fieldStageLabel: "When does the issue happen?",
    optStagePeers: "Peer search / stuck at 0%",
    optStageDownload: "While downloading",
    optStageInstallStart: "Right at install start (~1 MB)",
    optStageInstallMid: "Error mid-installation",
    optStageAfter100: "Downloaded 100%, missing on Home",
    optStageCrash: "App crash or UI freeze",
    fieldVersionLabel: "pipensx & Switch firmware version",
    fieldVersionPlaceholder: "e.g. pipensx 1.8.0, HOS 19.0, Atmosphère 1.8",
    fieldDescLabel: "Details",
    fieldDescPlaceholder:
      "Describe what you were doing right before the issue and any error message shown.",
    fieldDescPlaceholderAutodeploy:
      "Share the game/port name, download source, and what happened (e.g. downloaded archive instead of installing, or missing from Home).",
    fieldDescPlaceholderCatalog:
      "Share the exact game / DLC / update name and region if relevant.",
    fieldDescPlaceholderFeedback:
      "Share your idea, suggestion, or question about pipensx.",
    fieldFilesLabel: "Logs or 3-QR screen photo",
    optionalTag: "(optional)",
    logWarnTitle: "Important before attaching:",
    logWarnBody:
      "Do not close pipensx after an error before capturing QR codes! We need the 3-QR logs screen (press Minus − 3 times in a row) or /switch/pipensx/pipensx.log. The single Web Companion QR (1× Minus), GitHub QR, and black Atmosphère crash screen will not work.",
    btnChooseFiles: "Choose pipensx.log or QR log photo",
    dropzoneHint:
      "Or drag and drop files here. Up to 4 files (.log, .txt, .zip, .jpg, .png, .webp), 10 MB total. Files are verified automatically.",
    confirmUnverifiedPhoto:
      "I confirm this photo shows the 3× Minus QR logs screen, not the Web Companion QR or Atmosphère crash screen.",
    fieldContactLabel: "Contact for reply (optional)",
    fieldContactPlaceholder: "Telegram @username, Discord, or email",
    fieldContactHint: "Leave empty if you want to stay completely anonymous.",
    requiredLegend: "* Required fields",
    btnSubmit: "Send report",
    btnSubmitAutodeploy: "Send auto-install check",
    btnSubmitCatalog: "Send catalog request",
    btnSubmitFeedback: "Send feedback",
    btnSending: "Sending...",
    btnRemove: "Remove",
    asideHeading: "How to attach logs",
    asidePhotoTitle: "Press the minus button 3 times",
    asidePhotoDesc: "Keep pipensx open after the error. Press the button three times in a row. Take one photo showing all the QR codes and attach it to your report.",
    asideWrongTitle: "Which photos won’t work?",
    asideWrongDesc: "The Web Companion QR code, GitHub link and black Atmosphère crash screen don’t contain the required logs.",
    asideFileTitle: "Where is the log file?",
    asideFileDesc: "You can attach a file from your SD card instead. Use DBI → Run MTP Responder, FTP or a card reader.",
    asideWhereTitle: "Who can see my report?",
    asideWhereDesc: "The issue or request description appears in GitHub Issues. The developer receives logs and photos via Telegram.",
    btnBackGuide: "Guide",
    badgeChecking: "CHECKING...",
    badgeOk: "VERIFIED",
    badgeWarn: "CHECK",
    badgeError: "WRONG FILE",
    verifyingMsg: "Inspecting file contents...",
    verifyLogOk: "Valid pipensx.log detected.",
    verifyLogEmpty: "File is empty. Attach /switch/pipensx/pipensx.log or a 3× Minus QR photo.",
    verifyLogAtmo:
      "This is an Atmosphère crash report, not pipensx.log. Attach /switch/pipensx/pipensx.log or a 3× Minus QR screen photo.",
    verifyLogUnknown:
      "This file does not look like pipensx.log. Check the path: /switch/pipensx/pipensx.log.",
    verifyZipOk: "ZIP archive accepted.",
    verifyQrOk: "Verified pipensx QR logs #{session} ({found}/{total}).",
    verifyQrPartial:
      "Found pipensx QR logs #{session}, but only {found} of {total} codes were decoded — make sure the whole screen is visible or attach another photo.",
    verifyQrWebCompanion:
      "This is the Web Companion QR (1× Minus)! For logs, press Minus (−) 3 times in a row or open Help → Report a bug.",
    verifyQrGithub:
      "This is a GitHub / guide link QR, not logs! Press Minus (−) 3 times in a row inside pipensx.",
    verifyQrGenericUrl:
      "This photo contains a regular URL QR code, not the pipensx QR logs screen (3× Minus).",
    verifyQrNotFound:
      "Could not decode a QR code (glare, blur, or a menu screenshot). Make sure it's the 3× Minus logs screen and tick the confirmation box below.",
    errNoGame: "Please enter the game or port name.",
    errNoLaunchMode: "Please select how you launch pipensx (Title Takeover or Applet Mode).",
    errNoDesc: "Please describe what happened before sending.",
    errNoFiles:
      "Bug reports require pipensx.log or a photo of the 3-QR logs screen (press Minus 3 times in pipensx).",
    errBlockedFiles:
      "Please remove the invalid file(s) marked in red and attach a real pipensx.log or 3× Minus QR photo.",
    errStillChecking: "Please wait a second while attached files finish verifying.",
    errConfirmUnverified:
      "Please tick the confirmation checkbox below the file list to confirm your photo shows the QR logs screen.",
    errTooManyFiles: "You can attach up to 4 files.",
    errTooLarge: "Total file size exceeds 10 MB.",
    errBadExt: "Unsupported file type. Allowed: .log, .txt, .zip, .jpg, .png, .webp.",
    errNetwork: "Failed to send report. Check your connection and try again.",
    okSent: "Sent! Thank you for helping improve pipensx.",
    okIssueLink: "Open created GitHub Issue"
  }
};

const WIZARD_TREE = {
  ru: {
    root: {
      question: "Что случилось?",
      options: [
        { icon: "install", label: "Установка игры", description: "Ошибка установки или игра не появилась в меню", next: "install_type" },
        { icon: "download", label: "Загрузка", description: "Скачивание остановилось или источник недоступен", next: "download_source" },
        { icon: "crash", label: "Вылеты и зависания", description: "Приложение закрывается или не отвечает", next: "crash_mode" },
        { icon: "catalog", label: "Каталог и обновления", description: "Поиск игр, обновления и веб-компаньон", next: "catalog_update" },
        {
          icon: "feedback", label: "Другой вопрос", description: "Предложить идею или оставить отзыв",
          reportTemplate: { type: "feedback", category: "feedback" }
        }
      ]
    },
    install_type: {
      question: "Что именно происходит при установке?",
      options: [
        { label: "Скачалось 100%, но игры нет на главном экране", next: "install_missing_game" },
        { label: "Ошибка при установке (напр. unable to open CNMT NCA)", next: "install_cnmt_error" },
        {
          label: "Не хватает места на SD-карте / ошибка записи",
          solution: {
            title: "Очистите «осиротевшие» файлы и старые загрузки",
            text: "Прерванные установки оставляют мусор на SD-карте. Откройте DBI → Tools → Cleaning system from rubbish → Delete orphaned content from SD, а также очистите папку /switch/pipensx/downloads/.",
            guideKey: "storage",
            fallbackReport: {
              type: "bug",
              category: "install_storage",
              stage: "Installing (mid / error)"
            }
          }
        }
      ]
    },
    install_missing_game: {
      question: "Это обычная игра Nintendo Switch или порт / мод / архив?",
      options: [
        {
          label: "Порт, мод или архив (GTA, Pokopia, фанатский порт и т.д.)",
          solution: {
            title: "Порты и моды устанавливаются вручную",
            text: "Порты и архивы не ставятся автоматически как обычные NSP. Подключите Switch к ПК через DBI → Run MTP Responder, откройте 5: SD Card/switch/pipensx/downloads/ и распакуйте архив в корень SD-карты (или установите .nsp через DBI).",
            guideKey: "ports",
            primaryAction: {
              label: "Сгенерировать запрос на проверку авторазвёртывания",
              reportTemplate: {
                type: "autodeploy_check",
                category: "port_autodeploy",
                stage: "After 100% / missing icon",
                requireGame: true
              }
            },
            fallbackReport: {
              type: "bug",
              category: "install_port",
              stage: "After 100% / missing icon",
              requireGame: true
            }
          }
        },
        {
          label: "Обычная игра Switch (.nsp / .nsz / .xci)",
          solution: {
            title: "Проверьте папку downloads через DBI",
            text: "Откройте DBI → Browse SD Card → /switch/pipensx/downloads/. Если файлы .nsp/.nsz/.xci лежат там — установите их вручную через DBI. Если автоустановка должна была сработать для этой раздачи, отправьте запрос на проверку авторазвёртывания.",
            guideKey: "troubleshooting",
            primaryAction: {
              label: "Запросить проверку авторазвёртывания игры",
              reportTemplate: {
                type: "autodeploy_check",
                category: "game_autodeploy",
                stage: "After 100% / missing icon",
                requireGame: true
              }
            },
            fallbackReport: {
              type: "bug",
              category: "downloaded_not_installed",
              stage: "After 100% / missing icon",
              requireGame: true
            }
          }
        }
      ]
    },
    install_cnmt_error: {
      question: "Прошивка HOS, Atmosphère и sigpatches обновлены до актуальных?",
      options: [
        {
          label: "Нет / давно не обновлял / не уверен",
          solution: {
            title: "Обновите прошивку и ключи (sigpatches / sys-patch)",
            text: "Ошибка unable to open CNMT NCA и сбои при установке свежих патчей/DLC почти всегда вызваны устаревшей версией HOS, Atmosphère или ключей. Обновите систему и попробуйте снова.",
            guideKey: "troubleshooting",
            fallbackReport: {
              type: "bug",
              category: "install_cnmt",
              stage: "Installing (mid / error)",
              requireGame: true,
              requireVersion: true
            }
          }
        },
        {
          label: "Да, прошивка и Atmosphère свежие",
          reportTemplate: {
            type: "bug",
            category: "install_error",
            stage: "Installing (mid / error)",
            requireGame: true,
            requireVersion: true
          }
        }
      ]
    },
    download_source: {
      question: "Какой источник загрузки выбран в настройках pipensx?",
      options: [
        { label: "TorrServer", next: "source_torrserver" },
        {
          label: "notUltraNX",
          solution: {
            title: "Проверьте регистрацию и QR на not.ultranx.ru",
            text: "Для notUltraNX нужно зарегистрироваться на not.ultranx.ru и отсканировать QR-код справа на сайте в настройках pipensx. Если сервис не нужен — переключите источник на Direct Swarm.",
            guideKey: "notultranx",
            fallbackReport: {
              type: "bug",
              category: "source_notultranx",
              source: "notUltraNX",
              stage: "Downloading"
            }
          }
        },
        { label: "Real-Debrid / TorBox / другой Debrid", next: "source_debrid" },
        { label: "Direct Swarm (прямые торренты)", next: "source_swarm" }
      ]
    },
    source_torrserver: {
      question: "У вас поднят свой собственный TorrServer на ПК или VPS?",
      options: [
        {
          label: "Нет / я не знаю, что это",
          solution: {
            title: "Переключите источник на Direct Swarm или notUltraNX",
            text: "TorrServer — это внешний сервер, который пользователь хостит сам. Если у вас его нет, откройте Настройки → Источник загрузки и выберите Direct Swarm (напрямую из раздачи) или notUltraNX.",
            guideKey: "sources"
          }
        },
        {
          label: "Да, свой сервер настроен, но не работает",
          reportTemplate: {
            type: "bug",
            category: "download_torrserver",
            source: "TorrServer",
            stage: "Downloading"
          }
        }
      ]
    },
    source_debrid: {
      question: "Какая именно проблема с Debrid-сервисом?",
      options: [
        {
          label: "Висит fetching 100% на порте или скачался .rar",
          solution: {
            title: "Ограничение Debrid на портах и архивах",
            text: "Real-Debrid и другие Debrid-сервисы иногда отдают многофайловые порты в .rar или зависают на fetching 100%. Для таких раздач временно переключитесь на Direct Swarm или распакуйте .rar на ПК через DBI.",
            guideKey: "debrid",
            fallbackReport: {
              type: "bug",
              category: "debrid_rar_fetch",
              source: "Real-Debrid",
              stage: "Downloading",
              requireGame: true
            }
          }
        },
        {
          label: "Ошибка токена или «torrenting is off»",
          solution: {
            title: "Перепроверьте API-токен и переключите источник",
            text: "Проверьте API-токен в настройках (удобно вставлять через веб-компаньон). Если появляется «torrenting is off», выберите в настройках другой источник и верните обратно, либо включите Direct BitTorrent.",
            guideKey: "debrid",
            fallbackReport: {
              type: "bug",
              category: "debrid_token",
              source: "TorBox",
              stage: "Downloading"
            }
          }
        }
      ]
    },
    source_swarm: {
      question: "Вы в стране с баном/штрафами за торренты (напр. Германия) или просто висит 0%?",
      options: [
        {
          label: "В стране с блокировкой / штрафами за P2P",
          solution: {
            title: "Используйте Debrid-сервис или свой TorrServer на VPS",
            text: "Direct Swarm использует прямые торренты и светит ваш IP. В странах с жёстким контролем P2P подключите TorBox, Real-Debrid или свой TorrServer на VPS.",
            guideKey: "debrid"
          }
        },
        {
          label: "Просто висит 0% / нет скорости",
          reportTemplate: {
            type: "bug",
            category: "download_speed",
            source: "Direct Swarm",
            stage: "Peer search / 0%",
            requireGame: true
          }
        }
      ]
    },
    crash_mode: {
      question: "Как вы запускаете pipensx?",
      options: [
        {
          label: "Через Альбом (Applet Mode)",
          solution: {
            title: "Запускайте через Title Takeover (R + любая игра)",
            text: "В Applet Mode (через Альбом) приложению не хватает оперативной памяти — отсюда вылеты при скачивании и установке. Удерживайте кнопку R при запуске любой установленной игры, чтобы открыть hbmenu с полным доступом к RAM.",
            guideKey: "applet",
            fallbackReport: {
              type: "bug",
              category: "crash_applet",
              launchMode: "Applet Mode",
              stage: "Crash / UI freeze"
            }
          }
        },
        { label: "Через Title Takeover (R + любая игра)", next: "crash_moment" }
      ]
    },
    crash_moment: {
      question: "В какой момент происходит вылет?",
      options: [
        {
          label: "При удалении файлов для перекачки",
          solution: {
            title: "Очистите папку downloads вручную через DBI",
            text: "Удалите проблемные файлы из /switch/pipensx/downloads/ вручную через DBI и обновите pipensx до последней версии.",
            guideKey: "storage",
            fallbackReport: {
              type: "bug",
              category: "crash_delete",
              launchMode: "Title Takeover",
              stage: "Crash / UI freeze"
            }
          }
        },
        {
          label: "Сразу после ~1 МБ установки или в другом месте",
          reportTemplate: {
            type: "bug",
            category: "crash_install",
            launchMode: "Title Takeover",
            stage: "Installing (start / ~1 MB)",
            requireGame: true,
            requireVersion: true
          }
        }
      ]
    },
    catalog_update: {
      question: "Что именно не работает?",
      options: [
        {
          label: "Нет нужной игры или нового DLC в каталоге",
          action: {
            title: "Запрос на добавление игры или DLC",
            text: "Каталог синхронизируется с трекерами автоматически: свежие релизы и DLC обычно появляются в течение ~1 дня после выхода. Если игры всё ещё нет — отправьте запрос, логи не требуются.",
            buttonLabel: "Создать запрос в каталог",
            reportTemplate: {
              type: "catalog_request",
              category: "catalog_missing",
              requireGame: true
            }
          }
        },
        {
          label: "pipensx не обновляется сам (ошибка GitHub)",
          solution: {
            title: "Включите прокси или обновите .nro вручную",
            text: "Если провайдер блокирует GitHub, включите прокси в настройках pipensx или скачайте свежий pipensx.nro на ПК и скопируйте в /switch/pipensx/ через DBI.",
            guideKey: "updates",
            fallbackReport: {
              type: "bug",
              category: "self_update",
              stage: "Crash / UI freeze"
            }
          }
        },
        {
          label: "Не открывается веб-компаньон по QR-коду",
          solution: {
            title: "Проверьте Wi-Fi сеть и VPN на телефоне",
            text: "Телефон и Switch должны быть в одной Wi-Fi сети без VPN и изоляции клиентов (AP Isolation / гостевой Wi-Fi).",
            guideKey: "web",
            fallbackReport: {
              type: "bug",
              category: "web_companion"
            }
          }
        }
      ]
    }
  },
  en: {
    root: {
      question: "What happened?",
      options: [
        { icon: "install", label: "Installation", description: "Install failed or the game is missing from Home", next: "install_type" },
        { icon: "download", label: "Downloads", description: "Download stalled or source unavailable", next: "download_source" },
        { icon: "crash", label: "Crashes and freezes", description: "The app closes or stops responding", next: "crash_mode" },
        { icon: "catalog", label: "Catalog and updates", description: "Game search, updates and Web Companion", next: "catalog_update" },
        {
          icon: "feedback", label: "Something else", description: "Ask a question or share feedback",
          reportTemplate: { type: "feedback", category: "feedback" }
        }
      ]
    },
    install_type: {
      question: "What exactly happens during installation?",
      options: [
        { label: "Downloaded 100%, but the game isn't on Home", next: "install_missing_game" },
        { label: "Install error (e.g. unable to open CNMT NCA)", next: "install_cnmt_error" },
        {
          label: "Not enough SD space / write error",
          solution: {
            title: "Clean orphaned content and old downloads",
            text: "Interrupted installs leave orphaned files on the SD card. Open DBI → Tools → Cleaning system from rubbish → Delete orphaned content from SD, and clear /switch/pipensx/downloads/.",
            guideKey: "storage",
            fallbackReport: {
              type: "bug",
              category: "install_storage",
              stage: "Installing (mid / error)"
            }
          }
        }
      ]
    },
    install_missing_game: {
      question: "Is it a regular Nintendo Switch game or a port / mod / archive?",
      options: [
        {
          label: "Port, mod, or archive (GTA, Pokopia, fan port, etc.)",
          solution: {
            title: "Ports and mods require manual extraction",
            text: "Ports and archives are not auto-installed like standard NSPs. Connect Switch to PC via DBI → Run MTP Responder, open 5: SD Card/switch/pipensx/downloads/ and extract the archive to the SD root (or install .nsp via DBI).",
            guideKey: "ports",
            primaryAction: {
              label: "Generate auto-install check request",
              reportTemplate: {
                type: "autodeploy_check",
                category: "port_autodeploy",
                stage: "After 100% / missing icon",
                requireGame: true
              }
            },
            fallbackReport: {
              type: "bug",
              category: "install_port",
              stage: "After 100% / missing icon",
              requireGame: true
            }
          }
        },
        {
          label: "Regular Switch game (.nsp / .nsz / .xci)",
          solution: {
            title: "Check /switch/pipensx/downloads/ in DBI",
            text: "Open DBI → Browse SD Card → /switch/pipensx/downloads/. If .nsp/.nsz/.xci files are there, install them manually via DBI. If auto-install should have worked for this release, send an auto-install check request.",
            guideKey: "troubleshooting",
            primaryAction: {
              label: "Request auto-install check for this game",
              reportTemplate: {
                type: "autodeploy_check",
                category: "game_autodeploy",
                stage: "After 100% / missing icon",
                requireGame: true
              }
            },
            fallbackReport: {
              type: "bug",
              category: "downloaded_not_installed",
              stage: "After 100% / missing icon",
              requireGame: true
            }
          }
        }
      ]
    },
    install_cnmt_error: {
      question: "Are your HOS firmware, Atmosphère, and sigpatches up to date?",
      options: [
        {
          label: "No / haven't updated recently / not sure",
          solution: {
            title: "Update HOS, Atmosphère, and sigpatches",
            text: "The 'unable to open CNMT NCA' error on new updates/DLCs is almost always caused by outdated firmware or keys. Update HOS, Atmosphère, and sigpatches/sys-patch, then try again.",
            guideKey: "troubleshooting",
            fallbackReport: {
              type: "bug",
              category: "install_cnmt",
              stage: "Installing (mid / error)",
              requireGame: true,
              requireVersion: true
            }
          }
        },
        {
          label: "Yes, firmware and Atmosphère are up to date",
          reportTemplate: {
            type: "bug",
            category: "install_error",
            stage: "Installing (mid / error)",
            requireGame: true,
            requireVersion: true
          }
        }
      ]
    },
    download_source: {
      question: "Which download source is currently selected in pipensx?",
      options: [
        { label: "TorrServer", next: "source_torrserver" },
        {
          label: "notUltraNX",
          solution: {
            title: "Check registration & QR on not.ultranx.ru",
            text: "Sign up on not.ultranx.ru and scan the QR code on the right side of the page inside pipensx settings. If you don't need it, switch to Direct Swarm.",
            guideKey: "notultranx",
            fallbackReport: {
              type: "bug",
              category: "source_notultranx",
              source: "notUltraNX",
              stage: "Downloading"
            }
          }
        },
        { label: "Real-Debrid / TorBox / other Debrid", next: "source_debrid" },
        { label: "Direct Swarm (direct BitTorrent)", next: "source_swarm" }
      ]
    },
    source_torrserver: {
      question: "Do you host your own TorrServer on a PC or VPS?",
      options: [
        {
          label: "No / I don't know what that is",
          solution: {
            title: "Switch to Direct Swarm or notUltraNX",
            text: "TorrServer is a self-hosted external server. If you don't run one, open Settings → Download source and select Direct Swarm or notUltraNX.",
            guideKey: "sources"
          }
        },
        {
          label: "Yes, my server is configured but fails",
          reportTemplate: {
            type: "bug",
            category: "download_torrserver",
            source: "TorrServer",
            stage: "Downloading"
          }
        }
      ]
    },
    source_debrid: {
      question: "What problem happens with Debrid?",
      options: [
        {
          label: "Stuck at fetching 100% on a port or downloaded .rar",
          solution: {
            title: "Debrid limitation on ports & archives",
            text: "Debrid services sometimes serve multi-file ports as .rar archives or stall at fetching 100%. Temporarily switch to Direct Swarm for ports, or unpack the .rar on PC via DBI.",
            guideKey: "debrid",
            fallbackReport: {
              type: "bug",
              category: "debrid_rar_fetch",
              source: "Real-Debrid",
              stage: "Downloading",
              requireGame: true
            }
          }
        },
        {
          label: "Token error or 'torrenting is off'",
          solution: {
            title: "Re-check API token & toggle source",
            text: "Verify your API token (easiest via Web Companion). If you see 'torrenting is off', switch to another source and back, or enable Direct BitTorrent in settings.",
            guideKey: "debrid",
            fallbackReport: {
              type: "bug",
              category: "debrid_token",
              source: "TorBox",
              stage: "Downloading"
            }
          }
        }
      ]
    },
    source_swarm: {
      question: "Are you in a country with P2P torrent fines/blocks (e.g. Germany) or just stuck at 0%?",
      options: [
        {
          label: "In a country with P2P bans / fines",
          solution: {
            title: "Use a Debrid service or self-hosted TorrServer",
            text: "Direct Swarm connects directly to BitTorrent peers. Use TorBox, Real-Debrid, or a VPS TorrServer to avoid exposing your IP.",
            guideKey: "debrid"
          }
        },
        {
          label: "Just stuck at 0% / no speed",
          reportTemplate: {
            type: "bug",
            category: "download_speed",
            source: "Direct Swarm",
            stage: "Peer search / 0%",
            requireGame: true
          }
        }
      ]
    },
    crash_mode: {
      question: "How do you launch pipensx?",
      options: [
        {
          label: "Via Album (Applet Mode)",
          solution: {
            title: "Use Title Takeover (hold R + any game)",
            text: "Applet Mode limits available RAM and causes crashes during downloads/installs. Hold R while launching any installed game to open hbmenu with full memory access.",
            guideKey: "applet",
            fallbackReport: {
              type: "bug",
              category: "crash_applet",
              launchMode: "Applet Mode",
              stage: "Crash / UI freeze"
            }
          }
        },
        { label: "Via Title Takeover (hold R + any game)", next: "crash_moment" }
      ]
    },
    crash_moment: {
      question: "When does the crash happen?",
      options: [
        {
          label: "When deleting files to re-download",
          solution: {
            title: "Delete files manually via DBI",
            text: "Remove the stuck files from /switch/pipensx/downloads/ manually via DBI and update pipensx to the latest release.",
            guideKey: "storage",
            fallbackReport: {
              type: "bug",
              category: "crash_delete",
              launchMode: "Title Takeover",
              stage: "Crash / UI freeze"
            }
          }
        },
        {
          label: "Right after ~1 MB of install or elsewhere",
          reportTemplate: {
            type: "bug",
            category: "crash_install",
            launchMode: "Title Takeover",
            stage: "Installing (start / ~1 MB)",
            requireGame: true,
            requireVersion: true
          }
        }
      ]
    },
    catalog_update: {
      question: "What isn't working?",
      options: [
        {
          label: "Missing game or new DLC in the catalog",
          action: {
            title: "Request a game or DLC for the catalog",
            text: "The catalog syncs automatically and new releases/DLCs usually appear within ~1 day. If it's still missing, send a catalog request — no logs required.",
            buttonLabel: "Create catalog request",
            reportTemplate: {
              type: "catalog_request",
              category: "catalog_missing",
              requireGame: true
            }
          }
        },
        {
          label: "pipensx self-update fails (GitHub error)",
          solution: {
            title: "Use a proxy or update .nro manually",
            text: "If GitHub is blocked or unreachable from your Switch, configure a proxy in pipensx settings or download the latest pipensx.nro on PC and copy it to /switch/pipensx/ via DBI.",
            guideKey: "updates",
            fallbackReport: {
              type: "bug",
              category: "self_update",
              stage: "Crash / UI freeze"
            }
          }
        },
        {
          label: "Web Companion QR doesn't open on phone",
          solution: {
            title: "Check Wi-Fi network & phone VPN",
            text: "Your phone and Switch must be on the same Wi-Fi network with VPN disabled and no AP/client isolation.",
            guideKey: "web",
            fallbackReport: {
              type: "bug",
              category: "web_companion"
            }
          }
        }
      ]
    }
  }
};

let currentLang = "ru";
let currentMode = "wizard"; // "wizard" | "form"
let wizardHistory = [{ nodeId: "root", choiceLabel: null }];
let activeResult = null; // { kind: "solution" | "action", data, choiceLabel }
let activeTemplate = null; // active reportTemplate from wizard
let attachedFiles = []; // [{ id, file, status: "checking"|"ok"|"warn"|"error", msgKey, msgParams, summary }]
let nextFileId = 1;

function t(key, params) {
  let str =
    (reportI18n[currentLang] && reportI18n[currentLang][key]) ||
    reportI18n.ru[key] ||
    key;
  if (params) {
    Object.keys(params).forEach((k) => {
      str = str.replace(`{${k}}`, String(params[k]));
    });
  }
  return str;
}

function getTree() {
  return WIZARD_TREE[currentLang] || WIZARD_TREE.ru;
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

  renderWizard();
  updateFormForType();
  renderFileList();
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

/* ==========================================================================
   Mode Switching & Wizard Rendering
   ========================================================================== */

function getWizardPathLabels() {
  const labels = wizardHistory
    .map((step) => step.choiceLabel)
    .filter(Boolean);
  if (activeResult && activeResult.choiceLabel) {
    labels.push(activeResult.choiceLabel);
  }
  return labels;
}

function setMode(mode) {
  currentMode = mode === "form" ? "form" : "wizard";
  const wizardSec = document.getElementById("wizard-section");
  const formSec = document.getElementById("form-section");
  const wizardTab = document.getElementById("mode-wizard-btn");
  const formTab = document.getElementById("mode-form-btn");

  wizardTab.tabIndex = currentMode === "wizard" ? 0 : -1;
  formTab.tabIndex = currentMode === "form" ? 0 : -1;
  wizardSec.hidden = currentMode !== "wizard";
  formSec.hidden = currentMode !== "form";
  wizardTab.classList.toggle("active", currentMode === "wizard");
  wizardTab.setAttribute("aria-selected", String(currentMode === "wizard"));
  formTab.classList.toggle("active", currentMode === "form");
  formTab.setAttribute("aria-selected", String(currentMode === "form"));
}

function openFormWithTemplate(template, extraCrumb) {
  clearStatus();
  activeTemplate = template || { type: "bug" };
  const form = document.getElementById("report-form");

  const typeValue = activeTemplate.type || "bug";
  const radio = form.querySelector(`input[name="type"][value="${typeValue}"]`);
  if (radio) radio.checked = true;

  if (activeTemplate.launchMode) {
    document.getElementById("launch-mode").value = activeTemplate.launchMode;
  }
  if (activeTemplate.source) {
    document.getElementById("download-source").value = activeTemplate.source;
  }
  if (activeTemplate.stage) {
    document.getElementById("fail-stage").value = activeTemplate.stage;
  }

  const pathLabels = getWizardPathLabels();
  if (extraCrumb) pathLabels.push(extraCrumb);
  const contextBar = document.getElementById("form-context-bar");
  const contextPath = document.getElementById("form-context-path");
  if (pathLabels.length > 0) {
    contextPath.textContent = pathLabels.join(" → ");
    contextBar.hidden = false;
  } else {
    contextPath.textContent = "";
    contextBar.hidden = true;
  }

  setMode("form");
  updateFormForType();

  const focusTarget =
    activeTemplate.requireGame || typeValue === "autodeploy_check" || typeValue === "catalog_request"
      ? document.getElementById("game-name")
      : document.getElementById("description");
  if (focusTarget) focusTarget.focus();
}

function getSelectedType() {
  const checked = document.querySelector('#report-form input[name="type"]:checked');
  return checked ? checked.value : "bug";
}

function updateFormForType() {
  const type = getSelectedType();
  const isBug = type === "bug";
  const isAutodeploy = type === "autodeploy_check";
  const isCatalog = type === "catalog_request";
  const isFeedback = type === "feedback";

  const groupGame = document.getElementById("group-game");
  const groupBugMeta = document.getElementById("group-bug-meta");
  const groupStageVersion = document.getElementById("group-stage-version");
  const reqGame = document.getElementById("req-game");
  const reqLaunch = document.getElementById("req-launch");
  const reqVersion = document.getElementById("req-version");
  const reqFiles = document.getElementById("req-files");
  const optFilesTag = document.getElementById("opt-files-tag");
  const logWarnBox = document.getElementById("log-warning-box");
  const descEl = document.getElementById("description");
  const submitLabel = document.querySelector("#submit-btn span");

  groupGame.hidden = isFeedback;
  groupBugMeta.hidden = isCatalog || isFeedback;
  groupStageVersion.hidden = isCatalog || isFeedback;

  const gameRequired =
    isAutodeploy || isCatalog || Boolean(activeTemplate && activeTemplate.requireGame);
  reqGame.hidden = !gameRequired;
  reqLaunch.hidden = !isBug;
  reqVersion.hidden = !(isBug && activeTemplate && activeTemplate.requireVersion);

  reqFiles.hidden = !isBug;
  optFilesTag.hidden = isBug;
  logWarnBox.hidden = !isBug;

  if (isAutodeploy) {
    descEl.placeholder = t("fieldDescPlaceholderAutodeploy");
    submitLabel.textContent = t("btnSubmitAutodeploy");
  } else if (isCatalog) {
    descEl.placeholder = t("fieldDescPlaceholderCatalog");
    submitLabel.textContent = t("btnSubmitCatalog");
  } else if (isFeedback) {
    descEl.placeholder = t("fieldDescPlaceholderFeedback");
    submitLabel.textContent = t("btnSubmitFeedback");
  } else {
    descEl.placeholder = t("fieldDescPlaceholder");
    submitLabel.textContent = t("btnSubmit");
  }
}

function renderBreadcrumbs() {
  const crumbsEl = document.getElementById("wizard-breadcrumbs");
  const backBtn = document.getElementById("wizard-back-btn");
  const resetBtn = document.getElementById("wizard-reset-btn");
  crumbsEl.textContent = "";

  const labels = [t("wizardRootCrumb"), ...getWizardPathLabels()];
  labels.forEach((label, idx) => {
    if (idx > 0) {
      const sep = document.createElement("span");
      sep.className = "wizard-crumb-sep";
      sep.textContent = "›";
      crumbsEl.appendChild(sep);
    }
    const span = document.createElement("span");
    span.className =
      idx === labels.length - 1 ? "wizard-crumb wizard-crumb-current" : "wizard-crumb";
    span.textContent = label;
    crumbsEl.appendChild(span);
  });

  const hasHistory = wizardHistory.length > 1 || Boolean(activeResult);
  crumbsEl.closest(".wizard-header").hidden = !hasHistory;
  backBtn.hidden = !hasHistory;
  resetBtn.hidden = !hasHistory;
}

const topicIcons = {
  install: "M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5 M12 12v10 M7.5 4.5l9 5",
  download: "M12 3v12m-5-5 5 5 5-5 M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4",
  crash: "M12 9v4m0 4h.01 M10.3 4a2 2 0 0 1 3.4 0l8 14a2 2 0 0 1-1.7 3H4a2 2 0 0 1-1.7-3z",
  catalog: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  feedback: "M20 11.5a8.5 8.5 0 0 1-12 8L3 21l1.5-5A8.5 8.5 0 1 1 20 11.5z M8 12h.1m3.4 0h.1m3.4 0h.1"
};

function renderWizard() {
  const body = document.getElementById("wizard-body");
  if (!body) return;
  body.textContent = "";
  renderBreadcrumbs();

  if (activeResult) {
    const card = document.createElement("div");
    card.className =
      activeResult.kind === "action" ? "wizard-result-card is-action" : "wizard-result-card";

    const badge = document.createElement("div");
    badge.className = "wizard-result-badge";
    badge.textContent =
      activeResult.kind === "action" ? t("wizardActionBadge") : t("wizardSolutionBadge");
    card.appendChild(badge);

    const title = document.createElement("h2");
    title.className = "wizard-result-title";
    title.textContent = activeResult.data.title;
    card.appendChild(title);

    const text = document.createElement("p");
    text.className = "wizard-result-text";
    text.textContent = activeResult.data.text;
    card.appendChild(text);

    if (activeResult.data.guideKey && GUIDE_LINKS[activeResult.data.guideKey]) {
      const guideLink = document.createElement("a");
      guideLink.className = "wizard-guide-link";
      guideLink.href = GUIDE_LINKS[activeResult.data.guideKey];
      guideLink.textContent = t("wizardOpenGuide");
      card.appendChild(guideLink);
    }

    const actions = document.createElement("div");
    actions.className = "wizard-card-actions";

    if (activeResult.kind === "action" && activeResult.data.reportTemplate) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-primary-action";
      btn.textContent = activeResult.data.buttonLabel;
      btn.addEventListener("click", () => {
        openFormWithTemplate(activeResult.data.reportTemplate);
      });
      actions.appendChild(btn);
    }

    if (activeResult.data.primaryAction) {
      const primaryBtn = document.createElement("button");
      primaryBtn.type = "button";
      primaryBtn.className = "btn-primary-action";
      primaryBtn.textContent = activeResult.data.primaryAction.label;
      primaryBtn.addEventListener("click", () => {
        openFormWithTemplate(
          activeResult.data.primaryAction.reportTemplate,
          activeResult.data.primaryAction.label
        );
      });
      actions.appendChild(primaryBtn);
    }

    if (activeResult.data.fallbackReport) {
      const fbBtn = document.createElement("button");
      fbBtn.type = "button";
      fbBtn.className = "wizard-btn-secondary";
      fbBtn.textContent = t("wizardStillBroken");
      fbBtn.addEventListener("click", () => {
        openFormWithTemplate(activeResult.data.fallbackReport);
      });
      actions.appendChild(fbBtn);
    }

    if (actions.childNodes.length > 0) {
      card.appendChild(actions);
    }

    body.appendChild(card);
    return;
  }

  const tree = getTree();
  const currentStep = wizardHistory[wizardHistory.length - 1];
  const node = tree[currentStep.nodeId] || tree.root;

  const qEl = document.createElement("h2");
  qEl.className = "wizard-question";
  qEl.textContent = node.question;
  body.appendChild(qEl);

  if (node.hint) {
    const hintEl = document.createElement("p");
    hintEl.className = "wizard-subhint";
    hintEl.textContent = node.hint;
    body.appendChild(hintEl);
  }

  const optionsWrap = document.createElement("div");
  optionsWrap.className = "wizard-options";

  node.options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "wizard-option-btn";

    const labelSpan = document.createElement("span");
    labelSpan.textContent = opt.label;
    if (opt.icon) {
      const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      icon.setAttribute("class", "topic-icon " + opt.icon);
      icon.setAttribute("viewBox", "0 0 24 24");
      icon.setAttribute("aria-hidden", "true");
      const path = document.createElementNS(icon.namespaceURI, "path");
      path.setAttribute("d", topicIcons[opt.icon]);
      icon.appendChild(path);
      btn.appendChild(icon);
      const description = document.createElement("small");
      description.textContent = opt.description;
      labelSpan.appendChild(description);
    }

    const arrowSpan = document.createElement("span");
    arrowSpan.className = "wizard-option-arrow";
    arrowSpan.setAttribute("aria-hidden", "true");
    arrowSpan.textContent = "›";

    btn.appendChild(labelSpan);
    btn.appendChild(arrowSpan);

    btn.addEventListener("click", () => {
      clearStatus();
      if (opt.next) {
        wizardHistory.push({ nodeId: opt.next, choiceLabel: opt.label });
        activeResult = null;
        renderWizard();
      } else if (opt.solution) {
        activeResult = { kind: "solution", data: opt.solution, choiceLabel: opt.label };
        renderWizard();
      } else if (opt.action) {
        activeResult = { kind: "action", data: opt.action, choiceLabel: opt.label };
        renderWizard();
      } else if (opt.reportTemplate) {
        openFormWithTemplate(opt.reportTemplate, opt.label);
      }
    });

    optionsWrap.appendChild(btn);
  });

  body.appendChild(optionsWrap);
}

/* ==========================================================================
   Client-side Log & QR Verification
   ========================================================================== */

function parsePipensxQrChunk(rawText, binaryData) {
  let bytes = null;
  if (binaryData && binaryData.length >= 16) {
    bytes = binaryData;
  } else if (typeof rawText === "string" && rawText.length >= 16) {
    bytes = [];
    for (let i = 0; i < 16; i += 1) {
      bytes.push(rawText.charCodeAt(i) & 0xff);
    }
  }
  if (!bytes || bytes.length < 16) return null;
  if (bytes[0] !== 0x50 || bytes[1] !== 0x5a || bytes[2] !== 1) return null;
  const session = ((bytes[3] << 8) | bytes[4]) & 0xffff;
  const idx = bytes[5];
  const total = bytes[6];
  if (total === 0 || total > 16 || idx >= total) return null;
  return {
    session: session.toString(16).toUpperCase().padStart(4, "0"),
    idx,
    total
  };
}

function classifyQrPayloads(decodedList) {
  const pzChunks = [];
  const urls = [];

  for (const item of decodedList) {
    const pz = parsePipensxQrChunk(item.text, item.binaryData);
    if (pz) {
      pzChunks.push(pz);
      continue;
    }
    const text = (item.text || "").trim();
    if (text) {
      urls.push(text);
    }
  }

  if (pzChunks.length > 0) {
    const bySession = {};
    for (const c of pzChunks) {
      if (!bySession[c.session]) {
        bySession[c.session] = { total: c.total, indices: new Set() };
      }
      bySession[c.session].indices.add(c.idx);
    }
    const bestSession = Object.keys(bySession).sort(
      (a, b) => bySession[b].indices.size - bySession[a].indices.size
    )[0];
    const found = bySession[bestSession].indices.size;
    const total = bySession[bestSession].total;

    if (found >= total) {
      return {
        status: "ok",
        msgKey: "verifyQrOk",
        msgParams: { session: bestSession, found, total },
        summary: `QR pipensx #${bestSession} (${found}/${total})`
      };
    }
    return {
      status: "warn",
      msgKey: "verifyQrPartial",
      msgParams: { session: bestSession, found, total },
      summary: `QR pipensx #${bestSession} partial (${found}/${total})`
    };
  }

  for (const url of urls) {
    if (WEB_COMPANION_QR_RE.test(url)) {
      return { status: "error", msgKey: "verifyQrWebCompanion", summary: "Blocked: Web Companion QR" };
    }
    if (GITHUB_GUIDE_QR_RE.test(url)) {
      return { status: "error", msgKey: "verifyQrGithub", summary: "Blocked: GitHub/Guide QR" };
    }
  }

  for (const url of urls) {
    if (GENERIC_URL_RE.test(url)) {
      return { status: "error", msgKey: "verifyQrGenericUrl", summary: "Blocked: URL QR" };
    }
  }

  return { status: "warn", msgKey: "verifyQrNotFound", summary: "Image: QR not decoded" };
}

function loadImageElement(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(err);
    };
    img.src = url;
  });
}

function scanCanvasWithJsQR(ctx, width, height) {
  if (typeof window.jsQR !== "function") return [];
  const results = [];
  const seenKeys = new Set();

  function addResult(res) {
    if (!res) return;
    const key = res.data || (res.binaryData ? res.binaryData.slice(0, 12).join(",") : "");
    if (!key || seenKeys.has(key)) return;
    seenKeys.add(key);
    results.push({ text: res.data || "", binaryData: res.binaryData || null });
  }

  // 1. Full image pass (catches single large QR like Web Companion or GitHub immediately).
  const fullData = ctx.getImageData(0, 0, width, height);
  addResult(window.jsQR(fullData.data, width, height, { inversionAttempts: "attemptBoth" }));

  // 2. Grid passes (3x2 and 2x2 with overlap) to catch multi-QR bug report screens in browsers without BarcodeDetector.
  const grids = [
    { cols: 3, rows: 2 },
    { cols: 2, rows: 2 }
  ];
  for (const grid of grids) {
    const tileW = Math.ceil((width / grid.cols) * 1.18);
    const tileH = Math.ceil((height / grid.rows) * 1.18);
    for (let r = 0; r < grid.rows; r += 1) {
      for (let c = 0; c < grid.cols; c += 1) {
        const sx = Math.max(0, Math.min(width - tileW, Math.floor((c * width) / grid.cols - tileW * 0.08)));
        const sy = Math.max(0, Math.min(height - tileH, Math.floor((r * height) / grid.rows - tileH * 0.08)));
        const w = Math.min(tileW, width - sx);
        const h = Math.min(tileH, height - sy);
        if (w < 60 || h < 60) continue;
        const tile = ctx.getImageData(sx, sy, w, h);
        addResult(window.jsQR(tile.data, w, h, { inversionAttempts: "attemptBoth" }));
      }
    }
    if (results.some((r) => parsePipensxQrChunk(r.text, r.binaryData))) {
      break;
    }
  }

  return results;
}

async function verifyImageFile(file) {
  try {
    const img = await loadImageElement(file);
    const maxDim = 1600;
    const scale = Math.min(1, maxDim / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
    const width = Math.max(1, Math.round(img.naturalWidth * scale));
    const height = Math.max(1, Math.round(img.naturalHeight * scale));

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, width, height);

    const decoded = [];

    if (typeof window.BarcodeDetector === "function") {
      try {
        const detector = new window.BarcodeDetector({ formats: ["qr_code"] });
        const codes = await detector.detect(canvas);
        for (const code of codes || []) {
          decoded.push({ text: code.rawValue || "", binaryData: null });
        }
      } catch {
        /* fallback to jsQR */
      }
    }

    if (decoded.length === 0) {
      const jsQrHits = scanCanvasWithJsQR(ctx, width, height);
      decoded.push(...jsQrHits);
    }

    return classifyQrPayloads(decoded);
  } catch {
    return { status: "warn", msgKey: "verifyQrNotFound", summary: "Image: decode error" };
  }
}

async function verifyTextLogFile(file) {
  try {
    const text = await file.slice(0, 65536).text();
    if (!text.trim()) {
      return { status: "error", msgKey: "verifyLogEmpty", summary: "Blocked: empty log" };
    }
    if (PIPENSX_LOG_MARKERS.test(text)) {
      return { status: "ok", msgKey: "verifyLogOk", summary: "pipensx.log verified" };
    }
    if (ATMOSPHERE_CRASH_MARKERS.test(text)) {
      return { status: "error", msgKey: "verifyLogAtmo", summary: "Blocked: Atmosphere crash log" };
    }
    return { status: "error", msgKey: "verifyLogUnknown", summary: "Blocked: unrecognized text log" };
  } catch {
    return { status: "error", msgKey: "verifyLogUnknown", summary: "Blocked: unreadable log" };
  }
}

async function verifyAttachedEntry(entry) {
  const name = entry.file.name || "";
  let result;
  if (TEXT_LOG_EXT.test(name)) {
    result = await verifyTextLogFile(entry.file);
  } else if (IMAGE_EXT.test(name)) {
    result = await verifyImageFile(entry.file);
  } else {
    result = { status: "ok", msgKey: "verifyZipOk", summary: "ZIP attached" };
  }

  entry.status = result.status;
  entry.msgKey = result.msgKey;
  entry.msgParams = result.msgParams || null;
  entry.summary = result.summary || "";
  renderFileList();
}

function addFiles(fileList) {
  clearStatus();
  const incoming = Array.from(fileList || []);
  for (const file of incoming) {
    if (!ALLOWED_EXT.test(file.name)) {
      showStatus("error", t("errBadExt"));
      return;
    }
    if (attachedFiles.length >= MAX_FILES) {
      showStatus("error", t("errTooManyFiles"));
      return;
    }
    const nextTotal = attachedFiles.reduce((sum, item) => sum + item.file.size, 0) + file.size;
    if (nextTotal > MAX_TOTAL_BYTES) {
      showStatus("error", t("errTooLarge"));
      return;
    }
    const dup = attachedFiles.some(
      (item) => item.file.name === file.name && item.file.size === file.size
    );
    if (!dup) {
      const entry = {
        id: nextFileId++,
        file,
        status: "checking",
        msgKey: "verifyingMsg",
        msgParams: null,
        summary: ""
      };
      attachedFiles.push(entry);
      verifyAttachedEntry(entry);
    }
  }
  renderFileList();
}

function needsUnverifiedConfirmation() {
  return attachedFiles.some(
    (item) => item.status === "warn" && item.msgKey === "verifyQrNotFound"
  );
}

function renderFileList() {
  const listEl = document.getElementById("file-list");
  if (!listEl) return;
  listEl.textContent = "";

  attachedFiles.forEach((entry, index) => {
    const li = document.createElement("li");
    li.className = `file-item is-${entry.status}`;

    const topRow = document.createElement("div");
    topRow.className = "file-item-top";

    const meta = document.createElement("div");
    meta.className = "file-meta";

    const nameSpan = document.createElement("span");
    nameSpan.className = "file-name";
    nameSpan.textContent = entry.file.name;

    const sizeSpan = document.createElement("span");
    sizeSpan.className = "file-size";
    sizeSpan.textContent = `(${formatBytes(entry.file.size)})`;

    meta.appendChild(nameSpan);
    meta.appendChild(sizeSpan);

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "file-remove";
    removeBtn.textContent = t("btnRemove");
    removeBtn.addEventListener("click", () => {
      attachedFiles.splice(index, 1);
      renderFileList();
    });

    topRow.appendChild(meta);
    topRow.appendChild(removeBtn);

    const statusRow = document.createElement("div");
    statusRow.className = "file-status-row";

    const badge = document.createElement("span");
    badge.className = "file-status-badge";
    const badgeKey =
      entry.status === "ok"
        ? "badgeOk"
        : entry.status === "warn"
        ? "badgeWarn"
        : entry.status === "error"
        ? "badgeError"
        : "badgeChecking";
    badge.textContent = t(badgeKey);

    const msg = document.createElement("span");
    msg.className = "file-status-msg";
    msg.textContent = t(entry.msgKey, entry.msgParams);

    statusRow.appendChild(badge);
    statusRow.appendChild(msg);

    li.appendChild(topRow);
    li.appendChild(statusRow);
    listEl.appendChild(li);
  });

  const confirmWrap = document.getElementById("unverified-confirm-wrap");
  const confirmBox = document.getElementById("unverified-confirm");
  const showConfirm = needsUnverifiedConfirmation();
  confirmWrap.hidden = !showConfirm;
  if (!showConfirm && confirmBox) {
    confirmBox.checked = false;
  }
}

/* ==========================================================================
   Bootstrap & Event Listeners
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  let savedLang = "ru";
  let savedTheme = "dark";
  try {
    savedLang = localStorage.getItem("pipensx_lang") || "ru";
    savedTheme = localStorage.getItem("pipensx_theme") || "dark";
  } catch (e) { /* ignore */ }

  applyTheme(savedTheme);
  applyLanguage(savedLang);

  document.getElementById("langToggleBtn").addEventListener("click", () => {
    applyLanguage(currentLang === "ru" ? "en" : "ru");
  });

  document.getElementById("themeToggleBtn").addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme") || "dark";
    applyTheme(cur === "dark" ? "light" : "dark");
  });

  document.querySelector(".report-mode-switch").addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const tabs = event.currentTarget.querySelectorAll('[role="tab"]');
    const target = event.key === "Home" ? tabs[0] : event.key === "End" ? tabs[1]
      : event.target === tabs[0] ? tabs[1] : tabs[0];
    target.focus();
    if (target.getAttribute("aria-selected") !== "true") target.click();
  });

  document.getElementById("mode-wizard-btn").addEventListener("click", () => {
    clearStatus();
    setMode("wizard");
  });

  document.getElementById("mode-form-btn").addEventListener("click", () => {
    clearStatus();
    activeTemplate = null;
    document.getElementById("form-context-bar").hidden = true;
    setMode("form");
    updateFormForType();
  });

  document.getElementById("back-to-wizard-btn").addEventListener("click", () => {
    clearStatus();
    setMode("wizard");
  });

  document.getElementById("wizard-back-btn").addEventListener("click", () => {
    clearStatus();
    if (activeResult) {
      activeResult = null;
    } else if (wizardHistory.length > 1) {
      wizardHistory.pop();
    }
    renderWizard();
  });

  document.getElementById("wizard-reset-btn").addEventListener("click", () => {
    clearStatus();
    wizardHistory = [{ nodeId: "root", choiceLabel: null }];
    activeResult = null;
    renderWizard();
  });

  const form = document.getElementById("report-form");
  form.querySelectorAll('input[name="type"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      clearStatus();
      updateFormForType();
    });
  });

  const fileInput = document.getElementById("file-input");
  const pickBtn = document.getElementById("file-pick-btn");
  const dropzone = document.getElementById("dropzone");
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

    const type = getSelectedType();
    const isBug = type === "bug";
    const isAutodeploy = type === "autodeploy_check";
    const isCatalog = type === "catalog_request";

    const gameName = document.getElementById("game-name").value.trim();
    const launchMode = document.getElementById("launch-mode").value.trim();
    const source = document.getElementById("download-source").value.trim();
    const stage = document.getElementById("fail-stage").value.trim();
    const version = document.getElementById("version").value.trim();
    const description = document.getElementById("description").value.trim();
    const contact = document.getElementById("contact").value.trim();

    const gameRequired =
      isAutodeploy || isCatalog || Boolean(activeTemplate && activeTemplate.requireGame);
    if (gameRequired && !gameName) {
      showStatus("error", t("errNoGame"));
      document.getElementById("game-name").focus();
      return;
    }

    if (isBug && !launchMode) {
      showStatus("error", t("errNoLaunchMode"));
      document.getElementById("launch-mode").focus();
      return;
    }

    if (!description) {
      showStatus("error", t("errNoDesc"));
      document.getElementById("description").focus();
      return;
    }

    if (attachedFiles.some((item) => item.status === "checking")) {
      showStatus("error", t("errStillChecking"));
      return;
    }

    if (attachedFiles.some((item) => item.status === "error")) {
      showStatus("error", t("errBlockedFiles"));
      return;
    }

    if (isBug && attachedFiles.length === 0) {
      showStatus("error", t("errNoFiles"));
      pickBtn.focus();
      return;
    }

    if (needsUnverifiedConfirmation()) {
      const confirmBox = document.getElementById("unverified-confirm");
      if (!confirmBox || !confirmBox.checked) {
        showStatus("error", t("errConfirmUnverified"));
        if (confirmBox) confirmBox.focus();
        return;
      }
    }

    const wizardPath = document.getElementById("form-context-path").textContent.trim();
    const verificationSummary = attachedFiles
      .map((item) => item.summary)
      .filter(Boolean)
      .join("; ");

    const formData = new FormData();
    formData.append("type", type);
    formData.append("description", description);
    formData.append("version", version);
    formData.append("contact", contact);
    formData.append("lang", currentLang);
    if (activeTemplate && activeTemplate.category) {
      formData.append("category", activeTemplate.category);
    }
    if (wizardPath) formData.append("wizardPath", wizardPath);
    if (gameName) formData.append("gameName", gameName);
    if (launchMode) formData.append("launchMode", launchMode);
    if (source) formData.append("source", source);
    if (stage) formData.append("stage", stage);
    if (verificationSummary) formData.append("verification", verificationSummary);

    attachedFiles.forEach((item) => formData.append("files", item.file, item.file.name));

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
      attachedFiles = [];
      activeTemplate = null;
      document.getElementById("form-context-bar").hidden = true;
      renderFileList();
      updateFormForType();
    } catch {
      showStatus("error", t("errNetwork"));
    } finally {
      submitBtn.disabled = false;
      updateFormForType();
    }
  });
});
