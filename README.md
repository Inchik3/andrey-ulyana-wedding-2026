# Свадебное приглашение Андрея и Ульяны

Статический одностраничный сайт-приглашение на свадьбу. Работает без сборщика, npm и фреймворков.

## Как запустить

Откройте `index.html` в браузере. Также можно запустить папку через любой простой статический сервер.

## Где менять данные

Все основные данные находятся в `js/config.js`.

- Имена: `weddingConfig.couple`.
- Дата: `weddingConfig.wedding.dateText`, `dateNumeric`, `dateISO`, `countdownTarget`.
- Время событий: `weddingConfig.schedule`.
- Приветственный текст: `weddingConfig.invitation`.
- Программа дня: массив `weddingConfig.schedule`.
- Адрес и название площадки: `weddingConfig.locations.ceremony`.
- Ссылка на карту: `weddingConfig.locations.ceremony.mapUrl`.
- Дресс-код: `weddingConfig.dressCode`.
- Напитки: `weddingConfig.rsvp.drinks`.
- Срок подтверждения: `weddingConfig.wedding.rsvpDeadline` и `weddingConfig.rsvp.deadlineText`.
- Google Apps Script: `weddingConfig.rsvp.googleAppsScriptUrl`.

## Фотографии

Фотографии лежат в `assets/images/`.

- Фото пары: `assets/images/couple.jpg`.
- Фото места проведения: `assets/images/venue.webp`.

При замене сохраняйте имена файлов или обновляйте пути в HTML и `js/config.js`.

## Музыка

Музыкальный файл находится здесь:

`assets/audio/wedding-music.mp3`

Чтобы заменить музыку, положите новый MP3 по этому пути с тем же именем. Громкость меняется в `js/config.js`, поле `weddingConfig.music.volume`. Чтобы отключить музыку полностью, установите `weddingConfig.music.enabled = false`.

Браузер может заблокировать autoplay до первого действия пользователя. Это нормальное поведение: сайт всё равно открывается сразу, а музыку можно включить круглой кнопкой.

## Анкета и Google Sheets

Ответы отправляются в Google Apps Script URL из `weddingConfig.rsvp.googleAppsScriptUrl`.

Если URL пустой, сайт сохраняет ответ в `localStorage` и выводит данные в консоль. Это удобно для проверки без подключенной таблицы.

## GitHub Pages

Для публикации на GitHub Pages загрузите содержимое папки `project` в репозиторий и включите Pages для ветки с `index.html`.

## Google Apps Script

Готовый код для Apps Script лежит в `google-apps-script/Code.gs`. После публикации веб-приложения вставьте полученный URL `/exec` в `weddingConfig.rsvp.googleAppsScriptUrl`.
