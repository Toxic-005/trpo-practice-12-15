# Практические работы по ТРПО

Четыре самостоятельных проекта на Vue 3. В каждой папке есть исходные данные, инструкция запуска и результаты проверок.

| Работа | Результат | Инструкция |
| --- | --- | --- |
| [№12](pr12/) | Каталог задач на Options API | [pr12/README.md](pr12/README.md) |
| [№13](pr13/) | Миграция каталога на Composition API | [pr13/README.md](pr13/README.md) |
| [№14](pr14/) | Аудит, автотесты и замеры производительности | [pr14/README.md](pr14/README.md) |
| [№15](pr15/) | Погодный менеджер Open-Meteo с офлайн-режимом | [pr15/README.md](pr15/README.md) |

## Запуск

Нужен Node.js 22.18+ в ветке 22 или Node.js 24.12+. Клонируйте репозиторий и перейдите в папку нужной работы. Например, для №12 выполните следующие команды.

```bash
git clone https://github.com/Toxic-005/trpo-practice-12-15.git
cd trpo-practice-12-15/pr12
npm ci
npm run dev
```

Адрес приложения появится в терминале. Production-сборка запускается командой `npm run build` из папки каждой работы. В №14 и №15 также есть команда `npm test`.

История отдельных этапов доступна в ветках [`composition-api`](https://github.com/Toxic-005/trpo-practice-12-15/tree/composition-api), [`quality`](https://github.com/Toxic-005/trpo-practice-12-15/tree/quality) и [`weather-manager`](https://github.com/Toxic-005/trpo-practice-12-15/tree/weather-manager).
