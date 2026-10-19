// ==========================================================================
// pipensx Technical Guide - Internationalization Dictionary (RU / EN)
// ==========================================================================

const i18n = {
  ru: {
    // Header & Meta
    pageTitle: 'pipensx — Руководство по установке и настройке',
    metaDesc: 'Техническое руководство по установке, выбору источника загрузки и настройке pipensx для Nintendo Switch.',
    docsBadge: 'документация',
    navAbout: 'О проекте',
    navInstall: 'Установка',
    navModes: 'Режимы загрузки',
    navWeb: 'Веб-компаньон',
    navControls: 'Управление',
    navFaq: 'FAQ',
    downloadNro: 'Скачать .NRO',
    themeToggleLight: 'Светлая тема',
    themeToggleDark: 'Тёмная тема',

    // Hero
    heroTitle: 'BitTorrent-клиент и менеджер установки для Nintendo Switch',
    heroLead: 'pipensx — нативное homebrew-приложение с графическим интерфейсом на базе Borealis. Поддерживает последовательную установку NSP/NSZ пакетов по мере загрузки блоков (sequential streaming install), прямое P2P-соединение (DHT/PEX), удалённый веб-интерфейс и работу через TorrServer или Debrid-сервисы.',
    btnInstallGuide: 'Инструкция по установке',
    btnCompareSources: 'Сравнение источников',
    reqLabel: 'Требования:',
    reqValue: 'Nintendo Switch с Atmosphere • Запуск только в Title Override (Application Mode)',
    heroCaption: 'Главный экран каталога pipensx',

    // Specs
    spec1Title: 'Потоковая установка',
    spec1Desc: 'Пакеты устанавливаются в память консоли или на SD-карту одновременно с получением фрагментов из торрент-сети, без двойного расхода свободного места.',
    spec2Title: 'Управление по сети',
    spec2Desc: 'Встроенный веб-сервер позволяет открывать интерфейс управления в браузере смартфона или ПК в одной локальной сети, добавляя ссылки и отслеживая очередь.',
    spec3Title: 'Гибкая маршрутизация',
    spec3Desc: 'Прямой P2P-трафик через встроенный BitTorrent-стек, проксирование через SOCKS5/HTTP, вынос загрузки на домашний TorrServer или скачивание через Debrid CDN.',

    // Installation Section
    installHeading: 'Установка приложения',
    installSubheading: 'Доступны два метода: автоматическая установка через оверлей Ultra Tuner прямо с консоли или ручное копирование файла на SD-карту.',
    tabUltraTuner: 'Через Ultra Tuner (с консоли по Wi-Fi)',
    tabManual: 'Вручную (через ПК / DBI)',
    wizardStepLabel: 'Шаг',
    wizardStepOf: 'из',
    btnBack: 'Назад',
    btnNext: 'Далее',
    btnToModes: 'К режимам загрузки',
    
    // Wizard Steps
    step1Nav: '1. Оверлей',
    step2Nav: '2. Packages',
    step3Nav: '3. Software',
    step4Nav: '4. Homebrews',
    step5Nav: '5. Установка',

    step1Title: '1. Вызов Ultrahand Overlay',
    step1Desc: 'Находясь на домашнем экране Switch или в запущенной игре, вызовите меню Ultrahand Overlay назначенной комбинацией кнопок:',
    step1Hotkey: 'L + D-Pad Вниз + R3 (нажатие правого стика)',
    step1Tip: 'Внизу экрана обратите внимание на подсказку перехода между вкладками: кнопка R открывает раздел Packages.',

    step2Title: '2. Переход во вкладку Packages',
    step2Desc1: 'Нажмите R, чтобы переключиться на вкладку Packages.',
    step2Desc2: 'Выберите в списке пакет Ultra Tuner и подтвердите выбор кнопкой A.',
    step2Tip: 'Ultra Tuner содержит каталог системных твиков и список проверенных homebrew-приложений.',

    step3Title: '3. Раздел Software',
    step3Desc1: 'В меню Ultra Tuner перейдите к блоку Downloads.',
    step3Desc2: 'Выберите пункт Software и нажмите клавишу A.',

    step4Title: '4. Категория Homebrews',
    step4Desc1: 'В открывшемся перечне категорий выберите пункт Homebrews и нажмите A.',
    step4Tip: 'Консоль должна иметь активное подключение к сети Wi-Fi для обновления списка и скачивания файлов.',

    step5Title: '5. Установка и запуск',
    step5Desc1: 'Найдите в списке pipensx со статусом Latest и нажмите A. Файл pipensx.nro будет автоматически загружен и помещён в директорию sdmc:/switch/pipensx/.',
    noticeTitle: 'Обязательное условие запуска: Title Override',
    noticeText1: 'Не запускайте pipensx через значок «Альбом» (Applet Mode). В этом режиме операционная система ограничивает объём доступной оперативной памяти, что приведёт к аварийному завершению работы торрент-движка.',
    noticeText2: 'Как запустить корректно: зажмите и удерживайте кнопку R на контроллере и запустите любую установленную игру на главном экране Switch. Откроется hbmenu в полнопамятном режиме (Application Mode).',

    // Manual Guide
    manual1Title: 'Скачивание исполняемого файла',
    manual1Desc: 'Скачайте последнюю версию pipensx.nro со страницы официальных релизов:',
    btnCopyLink: 'Скопировать ссылку',
    manual2Title: 'Подключение к SD-карте',
    manual2Desc: 'Подключите microSD к компьютеру через картридер или запустите на Switch homebrew DBI в режиме Run MTP Responder и соедините консоль с ПК через кабель USB-C.',
    manual3Title: 'Копирование файла',
    manual3Desc: 'Поместите файл pipensx.nro строго по пути:',
    btnCopyPath: 'Скопировать путь',
    manual4Title: 'Запуск в режиме Title Override',
    manual4Desc: 'Отключите консоль от ПК. На главном экране Switch зажмите R и запустите любую установленную игру для перехода в Homebrew Menu с полным объёмом RAM.',
    copiedText: 'Скопировано',

    // Download Modes
    modesHeading: 'Первый запуск: выбор режима загрузки',
    modesSubheading: 'При первом входе приложение предлагает определить способ получения данных. Этот параметр можно изменить в любой момент в настройках источника.',
    modesCaption: 'Экран настройки источника загрузок в pipensx',
    modeDirectBtn: 'Напрямую из раздачи',
    modeTorrserverBtn: 'Свой TorrServer',
    modeDebridBtn: 'Debrid-сервисы',

    // Web Companion
    wcHeading: 'Веб-компаньон: удалённое управление',
    wcSubheading: 'Встроенный HTTP-сервер pipensx позволяет работать с очередью и каталогом со смартфона или компьютера через обычный браузер.',
    wc1Title: 'Вызов QR-кода на консоли',
    wc1Desc: 'Находясь в любом разделе pipensx, нажмите клавишу - (Минус). На экране отобразится QR-код и локальный IP-адрес интерфейса.',
    wc2Title: 'Подключение с устройства',
    wc2Desc: 'Убедитесь, что телефон или ПК подключён к той же Wi-Fi сети. Отсканируйте QR-код камерой или введите адрес вручную в браузере (например, http://192.168.1.143:8080).',
    wc3Title: 'Управление и отправка торрентов',
    wc3Desc: 'В веб-интерфейсе доступен поиск по каталогу, мониторинг скорости, пауза и отправка .torrent файлов или magnet-ссылок напрямую на Switch.',
    wcPortNote: 'Порт по умолчанию: 8080 (защита PIN-кодом настраивается в меню «Сеть»)',
    wcCaption: 'Настройки сети и адрес веб-компаньона',

    // Showcase
    showcaseHeading: 'Обзор интерфейса и структуры данных',
    showcaseSubheading: 'Основные экраны приложения: каталог, детальная карточка релиза, статус очередей и управление местом на карте памяти.',
    sc1Title: 'Карточка игры и выбор компонентов',
    sc1Desc: 'Позволяет отмечать отдельные дополнения и патчи для избирательной установки без скачивания лишних файлов.',
    sc2Title: 'Очередь и статус установки',
    sc2Desc: 'Отображает текущую скорость, график передачи данных, число пиров и статус sequential streaming установки пакета.',
    sc3Title: 'Управление хранилищем',
    sc3Desc: 'Отображает распределение занятого пространства и позволяет в один клик удалить завершённые инсталляторы или очистить кэш.',
    sc4Title: 'Справка и диагностика',
    sc4Desc: 'Встроенная шпаргалка по управлению и инструмент генерации QR-кодов с логами для отправки разработчикам при сбоях.',

    // Controls
    controlsHeading: 'Схема управления',
    controlsSubheading: 'Назначение аппаратных клавиш Nintendo Switch в интерфейсе pipensx.',
    colButton: 'Кнопка',
    colAction: 'Действие',
    colContext: 'Контекст',
    c1Action: 'Переключение основных вкладок',
    c1Context: 'Верхняя панель навигации (Каталог, Очередь, Настройки, Помощь)',
    c2Action: 'Поиск по каталогу',
    c2Context: 'Открывает клавиатуру для поиска по названию игры или порта',
    c3Action: 'Добавить / убрать из Избранного',
    c3Context: 'В списке игр или на карточке конкретного тайтла',
    c4Action: 'Подтверждение / Открыть карточку',
    c4Context: 'Выбор элемента в меню или списке',
    c5Action: 'Назад / Закрыть диалог',
    c5Context: 'Возврат на предыдущий экран',
    c6Action: 'QR-код веб-компаньона',
    c6Context: 'Отображение экрана быстрого подключения смартфона',
    c7Action: 'Выход из программы',
    c7Context: 'Корректная остановка фоновых потоков и сохранение очереди',

    // FAQ
    faqHeading: 'Часто задаваемые вопросы',
    faqSubheading: 'Решение технических сложностей при запуске и загрузке.',
    faq1Q: 'Приложение закрывается с ошибкой нехватки памяти или сообщает об Applet Mode',
    faq1A1: 'Homebrew Menu было открыто через ярлык Галереи (Альбом). В этом режиме Horizon OS выделяет приложению строгий лимит памяти (около 32-40 МБ), которого недостаточно для декодирования торрент-пакетов и распаковки.',
    faq1A2: 'Решение: зажмите кнопку R и запустите любую установленную игру с главного экрана Switch. Запустится hbmenu в режиме Title Override с доступом ко всей свободной оперативной памяти.',
    faq2Q: 'Где на SD-карте сохраняются очереди, кэш и логи?',
    faq2A: 'Все рабочие данные изолированы в папке SD:/switch/pipensx/:',
    faq3Q: 'Скорость загрузки равна 0 КБ/с или поиск пиров не завершается',
    faq3A1: '1. Убедитесь в стабильности сигнала Wi-Fi в системных настройках Switch.',
    faq3A2: '2. Некоторые домашние роутеры и интернет-провайдеры блокируют DHT/P2P трафик. В этом случае переключите источник в pipensx на локальный TorrServer или настройте Debrid-провайдера (Real-Debrid / TorBox), где скачивание происходит по стандартному HTTPS-порту.',
    faq3A3: '3. В разделе «Сеть» можно указать адрес персонального SOCKS5 или HTTP прокси-сервера.',
    faq4Q: 'Содержит ли приложение пиратские ключи или базы игр?',
    faq4A: 'Нет. pipensx не распространяет ключи Nintendo, прошивки, игровые архивы или закрытые базы. Это клиентское программное обеспечение с открытым исходным кодом под лицензией GPL-3.0 для взаимодействия с легальными torrent-ресурсами и домашними серверами.',

    // Footer
    footerDesc: 'Нативный BitTorrent-клиент и менеджер установки для Nintendo Switch homebrew.',
    footerMeta: 'Лицензия GPL-3.0 • Разработка: i3sey',
    footerColTitle: 'Ресурсы',
    footerGhSource: 'Исходный код на GitHub',
    footerGhReleases: 'Страница релизов (.nro)',
    footerGhIssues: 'Отслеживание ошибок',

    // Lightbox
    lightboxClose: 'Закрыть ✕'
  },

  en: {
    // Header & Meta
    pageTitle: 'pipensx — Installation and Setup Guide',
    metaDesc: 'Technical guide for installation, download source selection, and configuration of pipensx for Nintendo Switch.',
    docsBadge: 'documentation',
    navAbout: 'About',
    navInstall: 'Installation',
    navModes: 'Download Modes',
    navWeb: 'Web Companion',
    navControls: 'Controls',
    navFaq: 'FAQ',
    downloadNro: 'Download .NRO',
    themeToggleLight: 'Light theme',
    themeToggleDark: 'Dark theme',

    // Hero
    heroTitle: 'BitTorrent client and package installer for Nintendo Switch',
    heroLead: 'pipensx is a native homebrew application with a Borealis-based UI. It supports sequential NSP/NSZ streaming installation while torrent pieces arrive, direct P2P connections (DHT/PEX), a remote web interface, and backend integration with TorrServer or Debrid services.',
    btnInstallGuide: 'Installation guide',
    btnCompareSources: 'Compare sources',
    reqLabel: 'Requirements:',
    reqValue: 'Nintendo Switch running Atmosphere • Launch only in Title Override (Application Mode)',
    heroCaption: 'pipensx main catalog view',

    // Specs
    spec1Title: 'Streaming Installation',
    spec1Desc: 'Packages install directly to system storage or SD card as chunks download from the torrent swarm, eliminating double space requirements.',
    spec2Title: 'Network Management',
    spec2Desc: 'An integrated web server lets you open the management UI in any desktop or mobile browser on the same Wi-Fi network to add links and manage queues.',
    spec3Title: 'Flexible Routing',
    spec3Desc: 'Direct P2P traffic through the embedded BitTorrent stack, optional SOCKS5/HTTP proxying, offloaded downloads to a local TorrServer, or Debrid CDN fetching.',

    // Installation Section
    installHeading: 'Application Installation',
    installSubheading: 'Two methods are available: automatic installation via the Ultra Tuner overlay directly on the console, or manual file copying to your SD card.',
    tabUltraTuner: 'Via Ultra Tuner (on-console over Wi-Fi)',
    tabManual: 'Manual (via PC / DBI)',
    wizardStepLabel: 'Step',
    wizardStepOf: 'of',
    btnBack: 'Back',
    btnNext: 'Next',
    btnToModes: 'To download modes',

    // Wizard Steps
    step1Nav: '1. Overlay',
    step2Nav: '2. Packages',
    step3Nav: '3. Software',
    step4Nav: '4. Homebrews',
    step5Nav: '5. Installation',

    step1Title: '1. Open Ultrahand Overlay',
    step1Desc: 'From the Switch home menu or inside any running game, open the Ultrahand Overlay using your assigned shortcut:',
    step1Hotkey: 'L + D-Pad Down + R3 (Right Stick Click)',
    step1Tip: 'Look at the bottom navigation prompt: pressing R switches to the Packages tab.',

    step2Title: '2. Switch to Packages Tab',
    step2Desc1: 'Press R to switch over to the Packages tab.',
    step2Desc2: 'Select Ultra Tuner from the list and confirm with A.',
    step2Tip: 'Ultra Tuner provides system tweaks and a curated directory of homebrew applications.',

    step3Title: '3. Software Section',
    step3Desc1: 'In the Ultra Tuner menu, scroll down to the Downloads section.',
    step3Desc2: 'Select Software and press A.',

    step4Title: '4. Homebrews Category',
    step4Desc1: 'From the category list, select Homebrews and press A.',
    step4Tip: 'Ensure your console is connected to Wi-Fi to refresh package manifests and download files.',

    step5Title: '5. Install and Launch',
    step5Desc1: 'Locate pipensx with the Latest status and press A. The pipensx.nro binary will be downloaded automatically to sdmc:/switch/pipensx/.',
    noticeTitle: 'Essential Launch Requirement: Title Override',
    noticeText1: 'Do not launch pipensx through the Album icon (Applet Mode). In applet mode, Horizon OS strictly restricts available RAM, causing the torrent engine to terminate.',
    noticeText2: 'Correct launch method: Hold the R button on your controller while launching any installed game from the main screen. This opens hbmenu in full Application Mode with unrestricted memory.',

    // Manual Guide
    manual1Title: 'Download Application Binary',
    manual1Desc: 'Download the latest pipensx.nro release from GitHub:',
    btnCopyLink: 'Copy link',
    manual2Title: 'Connect SD Card',
    manual2Desc: 'Insert your microSD into a PC card reader, or run the DBI homebrew on your Switch in Run MTP Responder mode and connect via USB-C.',
    manual3Title: 'Copy File to Destination',
    manual3Desc: 'Place the pipensx.nro file into the exact path:',
    btnCopyPath: 'Copy path',
    manual4Title: 'Launch in Title Override Mode',
    manual4Desc: 'Disconnect the console from your PC. On the Switch home screen, hold R while launching any game to access Homebrew Menu with full RAM access.',
    copiedText: 'Copied',

    // Download Modes
    modesHeading: 'First Launch: Choosing a Download Mode',
    modesSubheading: 'On initial setup, pipensx prompts you to select how content should be fetched. You can change this anytime in Source settings.',
    modesCaption: 'Source selection screen in pipensx',
    modeDirectBtn: 'Direct from Swarm',
    modeTorrserverBtn: 'Local TorrServer',
    modeDebridBtn: 'Debrid Services',

    // Web Companion
    wcHeading: 'Web Companion: Remote Control',
    wcSubheading: 'An embedded HTTP server lets you monitor downloads and browse the catalog from your phone or PC browser.',
    wc1Title: 'Show QR Code on Console',
    wc1Desc: 'From any screen in pipensx, press - (Minus). The screen displays a connection QR code and the local IP address.',
    wc2Title: 'Connect from Device',
    wc2Desc: 'Ensure your phone or PC is on the same local Wi-Fi network. Scan the QR code with your camera or navigate to the address in your browser (e.g. http://192.168.1.143:8080).',
    wc3Title: 'Control and Send Torrents',
    wc3Desc: 'The web UI lets you search the catalog, monitor speeds, pause/resume, and upload .torrent files or magnet links directly to the Switch.',
    wcPortNote: 'Default port: 8080 (optional PIN security can be configured in Network settings)',
    wcCaption: 'Network settings and Web Companion IP address',

    // Showcase
    showcaseHeading: 'Interface and Storage Overview',
    showcaseSubheading: 'Key application screens: catalog browser, release details, download queue, and storage management.',
    sc1Title: 'Release Details and Component Selector',
    sc1Desc: 'Select specific updates and DLCs for modular installation without downloading unneeded files.',
    sc2Title: 'Queue and Installation Progress',
    sc2Desc: 'Real-time download speed graph, peer metrics, and sequential streaming installation status.',
    sc3Title: 'Storage Management',
    sc3Desc: 'Detailed SD card space allocation with one-click cleanup for finished downloads and image cache.',
    sc4Title: 'Diagnostics and Help',
    sc4Desc: 'Built-in controller reference and QR log exporter for submitting diagnostic traces to developers.',

    // Controls
    controlsHeading: 'Controller Layout',
    controlsSubheading: 'Hardware button mapping for Nintendo Switch controllers in pipensx.',
    colButton: 'Button',
    colAction: 'Action',
    colContext: 'Context',
    c1Action: 'Switch main tabs',
    c1Context: 'Top navigation bar (Catalog, Queue, Settings, Help)',
    c2Action: 'Search catalog',
    c2Context: 'Opens on-screen keyboard to search titles and homebrew ports',
    c3Action: 'Add / remove favorite',
    c3Context: 'In title lists or detailed release cards',
    c4Action: 'Confirm / Open card',
    c4Context: 'Select item or confirm action',
    c5Action: 'Back / Close dialog',
    c5Context: 'Return to previous screen',
    c6Action: 'Web Companion QR code',
    c6Context: 'Displays full-screen connection QR code',
    c7Action: 'Exit application',
    c7Context: 'Cleanly shuts down torrent threads and saves queue state',

    // FAQ
    faqHeading: 'Frequently Asked Questions',
    faqSubheading: 'Troubleshooting common startup and networking issues.',
    faq1Q: 'Application crashes with an out-of-memory error or warns about Applet Mode',
    faq1A1: 'Homebrew Menu was launched via the Album icon. In this mode, Horizon OS restricts available memory to ~32-40 MB, which is insufficient for torrent piece buffers and decompression.',
    faq1A2: 'Solution: Hold the R button while launching any installed game from the main Switch menu to start hbmenu in Title Override mode with unrestricted memory.',
    faq2Q: 'Where are queue files, cache, and logs stored on the SD card?',
    faq2A: 'All runtime application data is contained under SD:/switch/pipensx/:',
    faq3Q: 'Download speed is 0 KB/s or peer discovery never completes',
    faq3A1: '1. Verify Wi-Fi signal quality in Switch system settings.',
    faq3A2: '2. Some routers or ISPs throttle or block DHT/P2P traffic. In this case, switch the source to a local TorrServer or configure a Debrid provider (Real-Debrid / TorBox) where downloads use standard HTTPS ports.',
    faq3A3: '3. An HTTP or SOCKS5 proxy can also be specified in Network settings.',
    faq4Q: 'Does pipensx distribute proprietary keys or game databases?',
    faq4A: 'No. pipensx does not bundle Nintendo keys, firmware, copyrighted archives, or proprietary databases. It is an open-source client licensed under GPL-3.0 designed to interface with legal torrent sources and personal media servers.',

    // Footer
    footerDesc: 'Native BitTorrent download manager and streaming package installer for Nintendo Switch homebrew.',
    footerMeta: 'Licensed under GPL-3.0 • Developed by i3sey',
    footerColTitle: 'Resources',
    footerGhSource: 'GitHub Source Repository',
    footerGhReleases: 'Releases (.nro)',
    footerGhIssues: 'Issue Tracker',

    // Lightbox
    lightboxClose: 'Close ✕'
  }
};
