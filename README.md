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

- **Интерактивный пошаговый мастер установки** через Ultrahand Overlay / Ultra Tuner.
- **Интерактивный выбор режимов скачивания** (Direct P2P, TorrServer, Real-Debrid, TorBox, AllDebrid).
- **Руководство по веб-компаньону** и быстрому подключению через QR-код.
- **Интерактивный Lightbox** для просмотра всех скриншотов консоли в высоком разрешении.
- **Шпаргалка по кнопкам управления** Joy-Con / Switch Pro Controller.
- **FAQ** с решением популярных вопросов (Applet Mode, порты, очистка памяти).
