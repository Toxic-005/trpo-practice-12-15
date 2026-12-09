# Практическая работа №14. Аудит и производительность

Практическая №14 продолжает каталог №13. Ветка [`composition-api`](https://github.com/Toxic-005/trpo-practice-12-15/tree/composition-api) содержит исходную версию для замеров. Требуется Node.js 22.18+ в ветке 22 или Node.js 24.12+.

```bash
git clone https://github.com/Toxic-005/trpo-practice-12-15.git
cd trpo-practice-12-15/pr14
git fetch origin composition-api:refs/heads/composition-api
npm ci
npm run dev
npm run lint
npm test
npm run build
npm run benchmark
```

Команда `git fetch` нужна для чтения базовой версии фильтра при замере. Если локальная ветка `composition-api` уже есть и совпадает с опубликованной, её можно пропустить.

Сценарий «Аудит · записи без названия» загружает `broken_items.json`. Для двух неполных записей интерфейс показывает «Без названия». Они участвуют в поиске и удаляются по исходным ID. Фильтр использует подготовленный поисковый текст, а счётчик и список читают общий `computed`.

- [Аудит дефектов и замеры](docs/audit-14.md)
- [Заполненный чек-лист](docs/quality_checklist.csv)
