# pipensx Interactive Web Guide

Интерактивное руководство и презентационная веб-страница для **pipensx** — нативного BitTorrent-клиента и установщика пакетов для Nintendo Switch.

Сайт оптимизирован для работы на **GitHub Pages** (статический HTML5/CSS3/JS без необходимости компиляции).

---

## 🚀 Локальный запуск

Для локального просмотра страницы достаточно запустить любой простой веб-сервер:

### Вариант 1: Python
```bash
python3 -m http.server 8080
```
Затем откройте в браузере: `http://localhost:8080`

### Вариант 2: Node.js / npx
```bash
npx serve .
```

---

## 📦 Развёртывание на GitHub Pages

1. Создайте репозиторий на GitHub (например, `pipensx-guide` или включите Pages в основном репозитории).
2. Запушьте файлы в ветку `main`:
   ```bash
   git add .
   git commit -m "Initial pipensx interactive guide"
   git remote add origin https://github.com/<ваш-аккаунт>/pipensx-guide.git
   git push -u origin main
   ```
3. В настройках репозитория на GitHub перейдите в **Settings -> Pages**:
   - **Source**: Deploy from a branch
   - **Branch**: `main` / `/ (root)`
   - Нажмите **Save**.
4. Страница будет автоматически доступна по адресу `https://<ваш-аккаунт>.github.io/pipensx-guide/`.

---

## 🎨 Возможности гайда

- **Обзор pipensx 1.8.0** с четырьмя экранами приложения и шестью карточками функций. При обновлении версии проверьте номер в index.html по VERSION, изображения screen_*.jpg по resources/ и тексты в assets/js/i18n.js по README.md и docs/ основного проекта.
- **Единая навигация**: шесть разделов, ссылка на поддержку и раскрывающееся меню на телефонах, адрес вида `#install/pc` или `#sources/torbox`, работают кнопки «назад/вперёд» браузера и перезагрузка.
- **Управление с клавиатуры**: Tab по элементам, стрелки внутри списков и вкладок, Enter/Space для выбора, Esc для закрытия модальных окон.
- **Интерактивный пошаговый мастер установки** через Ultrahand Overlay / Ultra Tuner: выбор шага показывает соответствующий экран консоли.
- **Интерактивный выбор режимов скачивания** (notUltraNX, Direct P2P, TorrServer, Real-Debrid, TorBox, AllDebrid, Debrid-Link, Premiumize).
- **Руководство по веб-компаньону** и быстрому подключению через QR-код.
- **Интерактивный Lightbox** для просмотра всех скриншотов консоли в высоком разрешении.
- **Шпаргалка по кнопкам управления** Joy-Con / Switch Pro Controller.
- **FAQ** с решением популярных вопросов (Applet Mode, порты, очистка памяти).

### Разделы и якоря

Гайд открывается на разделе «Обзор». Ссылку можно кинуть на любой экран, вкладку, шаг установки и конкретный вопрос:

| Ссылка | Что откроется |
| --- | --- |
| `#overview` | Обзор приложения |
| `#install` / `#install/wifi` / `#install/wifi/4` | Установка, вкладка по Wi-Fi, конкретный шаг |
| `#install/pc` | Установка с ПК и ссылки (pipensx.nro, DBI, hbmenu) |
| `#sources` / `#sources/notultranx` / `#sources/torbox` | Источники, конкретный режим загрузки |
| `#network` | Веб-компаньон |
| `#storage` | Хранилище |
| `#help` / `#help/keys` / `#help/faq` / `#help/contact` | Помощь и её блоки |
| `#help/applet` `#help/source` `#help/web` `#help/storage` `#help/updates` `#help/logs` | Конкретный вопрос из FAQ |

Кнопка «Ссылка» в правом верхнем углу раздела копирует адрес текущего состояния, так что ссылку не нужно собирать вручную.

## Фотография консоли

[Фотография Nintendo Switch](https://commons.wikimedia.org/wiki/File:Nintendo-Switch-wJoyCons-BlRd-Standing-FL.png) на главной странице — работа Evan-Amos в обработке Gunnar.offel, общественное достояние. Для сайта снимок уменьшен и сохранён в WebP.
