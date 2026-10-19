// ==========================================================================
// pipensx - Nintendo Switch Horizon OS Internationalization (RU / EN)
// ==========================================================================

const i18n = {
  ru: {
    // Top Bar
    userName: 'pipensx',
    userStatus: 'Online',
    themeNameDark: 'Базовая чёрная',
    themeNameLight: 'Базовая белая',

    // Home Screen Tiles
    tile1Title: 'pipensx',
    tile1Subtitle: 'Главный каталог и потоковая установка',
    tile2Title: 'Установка',
    tile2Subtitle: 'Через Ultra Tuner прямо со Switch или ПК',
    tile3Title: 'Как качать релизы',
    tile3Subtitle: 'Напрямую из раздачи, TorrServer или Debrid',
    tile4Title: 'Веб-компаньон',
    tile4Subtitle: 'Управление очередью со смартфона по Wi-Fi',
    tile5Title: 'Хранилище',
    tile5Subtitle: 'Управление свободным местом на SD-карте',
    tile6Title: 'Управление и FAQ',
    tile6Subtitle: 'Шпаргалка по кнопкам и решение вопросов',

    // Bottom Bar Prompts
    btnLaunch: 'Запустить',
    btnBackHome: 'Главный экран',
    btnSelect: 'Выбрать',
    btnDownloadNro: 'Скачать .NRO',
    btnGithub: 'GitHub',
    btnWebQr: 'Веб QR',
    copiedText: 'Скопировано',

    // Sub-Screen 1: Overview
    overviewHeading: 'pipensx — BitTorrent-клиент для Nintendo Switch',
    overviewLead: 'Нативное homebrew-приложение с графическим интерфейсом на базе Borealis. Поддерживает sequential streaming install (установку NSP/NSZ пакетов по мере поступления блоков из торрент-сети), фоновую работу очереди и удалённый веб-интерфейс.',
    spec1Title: 'Потоковая установка на лету',
    spec1Desc: 'Пакеты монтируются и устанавливаются в память консоли одновременно со скачиванием блоков, исключая необходимость двойного свободного места на карте памяти.',
    spec2Title: 'Встроенный веб-сервер',
    spec2Desc: 'Управляйте загрузками, просматривайте каталог и отправляйте magnet-ссылки прямо из браузера смартфона или ПК в одной локальной сети.',
    spec3Title: 'Гибкая маршрутизация',
    spec3Desc: 'Прямой P2P-трафик (DHT/PEX), перенаправление загрузки на домашний TorrServer или скачивание через облачные Debrid-сервисы с защитой от провайдера.',
    reqWarningTitle: 'Обязательное требование к запуску',
    reqWarningText: 'Запускайте pipensx только в режиме Title Override (Application Mode) — удерживайте кнопку R на геймпаде при запуске любой установленной игры на главном экране консоли. В режиме альбома (Applet Mode) операционная система выделяет слишком мало памяти, что приводит к сбою торрент-движка.',

    // Sub-Screen 2: Installation
    installHeading: 'Установка приложения',
    installMethodTuner: 'Через Ultra Tuner (без ПК по Wi-Fi)',
    installMethodManual: 'Вручную через ПК / DBI',
    step1Title: '1. Вызов Ultrahand Overlay',
    step1Desc: 'Нажмите комбинацию L + D-Pad Вниз + R3 (клик правого стика) для открытия системного меню оверлея.',
    step2Title: '2. Переход во вкладку Packages',
    step2Desc: 'Нажмите R для перехода на вкладку Packages. Выберите пакет Ultra Tuner и подтвердите клавишей A.',
    step3Title: '3. Раздел Software',
    step3Desc: 'В меню Ultra Tuner спуститесь к блоку Downloads и выберите пункт Software.',
    step4Title: '4. Категория Homebrews',
    step4Desc: 'Выберите подраздел Homebrews. Убедитесь, что Switch подключён к Wi-Fi для обновления списков.',
    step5Title: '5. Установка pipensx',
    step5Desc: 'Найдите в списке pipensx со статусом Latest и нажмите A. Файл pipensx.nro скачается и распакуется автоматически.',
    manualDesc1: '1. Скачайте свежий pipensx.nro с GitHub Releases.',
    manualDesc2: '2. Подключите microSD через картридер или запустите DBI в режиме Run MTP Responder.',
    manualDesc3: '3. Поместите файл по пути SD:/switch/pipensx/pipensx.nro.',
    manualDesc4: '4. Запустите консоль и откройте hbmenu с удержанием кнопки R.',

    // Sub-Screen 3: Sources
    sourcesHeading: 'Как качать релизы',
    sourcesLead: 'pipensx может брать файлы прямо из раздачи или через сервер-посредник. Выбор можно поменять в настройках в любой момент.',
    badgeFree: 'Бесплатно',
    badgePaid: 'Платно',

    // Sub-Screen 4: Web Companion
    wcHeading: 'Настройки: Сеть и Веб-компаньон',
    wcStatusLabel: 'Веб-компаньон',
    wcStatusVal: 'Вкл.',
    wcAddressLabel: 'Адрес',
    wcPinLabel: 'PIN-код',
    wcProxyLabel: 'Прокси',
    wcProxyVal: 'Прямое подключение',
    wcHint: 'Нажмите кнопку Минус (-) на консоли в любой момент, чтобы вывести QR-код со ссылкой на экран.',

    // Sub-Screen 5: Storage
    storageHeading: 'Настройки: Хранилище',
    storageFreeText: 'SD-карта: 65 GB свободно',
    storageCleanDownloads: 'Удалить файлы завершённых загрузок',
    storageCleanImages: 'Очистить кэш изображений',
    storageCleanMeta: 'Очистить метаданные торрентов',
    storageNothing: 'Нечего освобождать',

    // Sub-Screen 6: Controls & FAQ
    controlsHeading: 'Помощь и Управление',
    cardMainTitle: 'Главное',
    cardMainDesc: 'Вращающаяся подборка популярных и новых игр и портов. Кнопка А открывает карточку.',
    cardLrTitle: 'L / R',
    cardLrDesc: 'Плечевые кнопки переключают вкладки верхнего меню.',
    cardGamesTitle: 'Игры и Порты',
    cardGamesDesc: 'Сетка из шести колонок. Кнопка А открывает страницу игры.',
    cardYzrTitle: 'Y и ZR',
    cardYzrDesc: 'Кнопка Y открывает глобальный поиск. Кнопка ZR добавляет или удаляет тайтл из избранного.',
    cardMinusTitle: 'Минус (-)',
    cardMinusDesc: 'Показывает полноэкранный QR-код веб-компаньона.',
    cardPlusTitle: 'Плюс (+)',
    cardPlusDesc: 'Безопасный выход из pipensx с сохранением состояния очереди.',
    btnShowLogsQr: 'Показать последние логи в виде QR-кодов'
  },

  en: {
    // Top Bar
    userName: 'pipensx',
    userStatus: 'Online',
    themeNameDark: 'Basic Black',
    themeNameLight: 'Basic White',

    // Home Screen Tiles
    tile1Title: 'pipensx',
    tile1Subtitle: 'Main catalog and streaming installation',
    tile2Title: 'Installation',
    tile2Subtitle: 'Via Ultra Tuner directly on Switch or PC',
    tile3Title: 'Download Modes',
    tile3Subtitle: 'Direct Swarm, TorrServer or Debrid',
    tile4Title: 'Web Companion',
    tile4Subtitle: 'Queue control from your phone over Wi-Fi',
    tile5Title: 'Storage',
    tile5Subtitle: 'SD card space management and cache cleanup',
    tile6Title: 'Controls & FAQ',
    tile6Subtitle: 'Button cheatsheet and troubleshooting',

    // Bottom Bar Prompts
    btnLaunch: 'Launch',
    btnBackHome: 'Home Menu',
    btnSelect: 'Select',
    btnDownloadNro: 'Download .NRO',
    btnGithub: 'GitHub',
    btnWebQr: 'Web QR',
    copiedText: 'Copied',

    // Sub-Screen 1: Overview
    overviewHeading: 'pipensx — BitTorrent Client for Nintendo Switch',
    overviewLead: 'Native homebrew application featuring a Borealis-powered graphical interface. Supports sequential streaming installation (NSP/NSZ packages install simultaneously as pieces download), persistent FIFO background queues, and a remote web interface.',
    spec1Title: 'Sequential Streaming Install',
    spec1Desc: 'Packages are mounted and installed directly to console storage or SD card as chunks arrive, eliminating the need for duplicate free space.',
    spec2Title: 'Built-in Web Server',
    spec2Desc: 'Manage your queue, browse catalog releases, and send magnet links from any mobile or desktop browser on the same Wi-Fi network.',
    spec3Title: 'Flexible Routing',
    spec3Desc: 'Direct P2P traffic (DHT/PEX), offloaded downloads to a local TorrServer instance, or encrypted cloud Debrid fetching with ISP isolation.',
    reqWarningTitle: 'Essential Launch Requirement',
    reqWarningText: 'Always launch pipensx in Title Override (Application Mode) by holding R while launching any installed game from the home menu. In Album applet mode, Horizon OS allocates insufficient RAM, causing the torrent engine to terminate.',

    // Sub-Screen 2: Installation
    installHeading: 'Application Installation',
    installMethodTuner: 'Via Ultra Tuner (on-console over Wi-Fi)',
    installMethodManual: 'Manual via PC / DBI',
    step1Title: '1. Open Ultrahand Overlay',
    step1Desc: 'Press L + D-Pad Down + R3 (Right Stick Click) to display the Ultrahand overlay menu.',
    step2Title: '2. Switch to Packages Tab',
    step2Desc: 'Press R to switch over to Packages. Select Ultra Tuner and confirm with A.',
    step3Title: '3. Software Section',
    step3Desc: 'In Ultra Tuner, scroll down to Downloads and select Software.',
    step4Title: '4. Homebrews Category',
    step4Desc: 'Select Homebrews. Ensure your Switch is connected to Wi-Fi to refresh the list.',
    step5Title: '5. Install pipensx',
    step5Desc: 'Locate pipensx with Latest status and press A. The pipensx.nro file will be downloaded and deployed automatically.',
    manualDesc1: '1. Download the latest pipensx.nro from GitHub Releases.',
    manualDesc2: '2. Connect microSD via card reader or run DBI in Run MTP Responder mode.',
    manualDesc3: '3. Place the file at SD:/switch/pipensx/pipensx.nro.',
    manualDesc4: '4. Power on Switch and launch hbmenu while holding R.',

    // Sub-Screen 3: Sources
    sourcesHeading: 'How to Download Releases',
    sourcesLead: 'pipensx can fetch files directly from the torrent swarm or through an intermediary server. You can change this anytime in Source settings.',
    badgeFree: 'Free',
    badgePaid: 'Paid',

    // Sub-Screen 4: Web Companion
    wcHeading: 'Settings: Network and Web Companion',
    wcStatusLabel: 'Web Companion',
    wcStatusVal: 'On',
    wcAddressLabel: 'Address',
    wcPinLabel: 'PIN Code',
    wcProxyLabel: 'Proxy',
    wcProxyVal: 'Direct Connection',
    wcHint: 'Press Minus (-) on your controller anytime to bring up the full-screen connection QR code.',

    // Sub-Screen 5: Storage
    storageHeading: 'Settings: Storage',
    storageFreeText: 'SD Card: 65 GB free',
    storageCleanDownloads: 'Delete completed download files',
    storageCleanImages: 'Clear image cache',
    storageCleanMeta: 'Clear torrent metadata',
    storageNothing: 'Nothing to free',

    // Sub-Screen 6: Controls & FAQ
    controlsHeading: 'Help & Controls Reference',
    cardMainTitle: 'Main Overview',
    cardMainDesc: 'Rotating showcase of popular and newly released titles and ports. Press A to open card.',
    cardLrTitle: 'L / R',
    cardLrDesc: 'Bumper shoulder buttons cycle between main top navigation tabs.',
    cardGamesTitle: 'Games & Ports',
    cardGamesDesc: 'Six-column responsive grid view. Press A to select and open game details.',
    cardYzrTitle: 'Y and ZR',
    cardYzrDesc: 'Press Y to open global title search. Press ZR to toggle favorite status.',
    cardMinusTitle: 'Minus (-)',
    cardMinusDesc: 'Displays the full-screen Web Companion connection QR code.',
    cardPlusTitle: 'Plus (+)',
    cardPlusDesc: 'Gracefully shuts down torrent threads and saves FIFO queue state.',
    btnShowLogsQr: 'Show recent error logs as QR codes'
  }
};
