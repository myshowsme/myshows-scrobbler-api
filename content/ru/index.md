---
seo:
  title: Скробблинг для плееров и медиасерверов
  description: Скробблинг — отметка просмотра в реальном времени. Формат запроса
    надмножество scrobble-API Trakt и Simkl, поэтому один payload уходит во все
    три сервиса без изменений.
---

::u-page-hero
---
orientation: horizontal
---
#title
Scrobble API

#description
Скробблинг — это отметка просмотра в реальном времени. Плеер сообщает MyShows, что пользователь начал смотреть, где он сейчас и когда досмотрел. Просмотры собираются в истории на MyShows, а точные совпадения могут подтверждаться сами.

#links
  :::u-button
  ---
  color: primary
  size: xl
  to: /ru/start/quickstart
  trailing-icon: i-lucide-arrow-right
  ---
  Быстрый старт
  :::

  :::u-button
  ---
  color: neutral
  icon: i-simple-icons-github
  size: xl
  to: https://github.com/myshowsme/myshows-scrobbler
  target: _blank
  variant: outline
  ---
  Референс-клиент
  :::

#default
  :::div{class="w-full"}
  ```bash
  curl https://myshows.me/scrobble/stop \
    -H "Authorization: Bearer $MYSHOWS_TOKEN" \
    -H "Content-Type: application/json" \
    -d '{
      "progress": 92.0,
      "source_app": "my-player",
      "show":    { "ids": { "imdb": "tt11280740" } },
      "episode": { "season": 2, "number": 1 }
    }'
  ```
  :::
::

::u-page-section
---
class: pt-0
---
#title
Три эндпоинта на весь жизненный цикл просмотра

#description
API рассчитан на сторонних разработчиков: плееры, плагины, медиасерверы, мобильные клиенты.

#features
  :::u-page-feature
  ---
  icon: i-lucide-play
  to: /ru/scrobbling/lifecycle
  ---
  #title
  `POST /start`

  #description
  Пользователь начал смотреть — MyShows открывает сессию просмотра.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-pause
  to: /ru/scrobbling/lifecycle
  ---
  #title
  `POST /pause`

  #description
  Позиция обновляется раз в 10–30 секунд, пока идёт воспроизведение.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-check
  to: /ru/scrobbling/lifecycle
  ---
  #title
  `POST /stop`

  #description
  Прогресс перешёл 80% — просмотр попадает в историю пользователя на подтверждение или подтверждается сам.
  :::
::

::u-page-section
---
class: pt-0
---
#title
Один payload на три сервиса

#features
  :::u-page-feature
  ---
  icon: i-lucide-git-merge
  to: /ru/rules/trakt-simkl
  ---
  #title
  Совместимость с Trakt и Simkl

  #description
  Формат — надмножество их scrobble-API. Оба игнорируют неизвестные поля, поэтому тот же payload уходит во все три сервиса без изменений.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-fingerprint
  to: /ru/scrobbling/ids
  ---
  #title
  Точное сопоставление

  #description
  `myshowsId`, IMDb, TMDB и TVDB находят тайтл однозначно, а точные совпадения могут подтверждаться автоматически.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-tv
  to: /ru/scrobbling/anime
  ---
  #title
  Аниме и абсолютная нумерация

  #description
  Сквозной номер эпизода передаётся в `number_abs`. Пересчитывать его в пару «сезон + эпизод» на своей стороне не нужно.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-audio-lines
  to: /ru/scrobbling/metadata
  ---
  #title
  Метаданные качества

  #description
  Разрешение, HDR, аудиокодек, число каналов, язык дорожки. Значения совпадают со справочником Trakt.
  :::
::
