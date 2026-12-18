# Тренажер «Муха»

## GitHub Pages

GitHub Actions автоматически собирает и публикует приложение в GitHub Pages при
каждом push в ветку `main`. В настройках репозитория откройте **Settings → Pages**
и выберите **GitHub Actions** в качестве источника публикации.

Сайт будет доступен по адресу `https://<username>.github.io/muha/`.

## Локальная разработка

```sh
npm ci
npm run dev
```

Для проверки production-сборки выполните `npm run build`.
