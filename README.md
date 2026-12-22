# SKEBOB.GAME

Официальный сайт независимой игровой студии SKEBOB.GAME.

## Структура

- `index.html` — разметка главной страницы.
- `styles.css` — оформление, адаптивная версия и игровые обложки.
- `app.js` — поиск, фильтры каталога и мобильное меню.
- `assets/save-the-president.webp` — иллюстрация для Save the President.
- `assets/bimegi-drive.webp` — иллюстрация для Bimegi Drive.

## Запуск локально

Откройте `index.html` в браузере. Сборка и установка зависимостей не нужны.

## Публикация через GitHub Pages

1. Откройте **Settings → Pages** в репозитории.
2. В разделе **Build and deployment** выберите **Deploy from a branch**.
3. Выберите ветку **main** и папку **/(root)**.
4. Нажмите **Save**. После публикации GitHub покажет адрес сайта в этом же разделе.

## Обновление проектов

Список карточек игр находится в `index.html`. Для новой игры добавьте карточку с классом `game-card`, заполните `data-name` и `data-status`. Доступные статусы: `released` и `development`.

SKEBOB.GAME © 2026
