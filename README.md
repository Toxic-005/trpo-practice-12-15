# Практические работы №12–15 по технологиям разработки программного обеспечения

| Работа | Что проверять | Ветка |
|---|---|---|
| №12 | Каталог задач на Options API | [main](https://github.com/Toxic-005/trpo-practice-12-15/tree/main) |
| №13 | Миграция каталога на Composition API | [composition-api](https://github.com/Toxic-005/trpo-practice-12-15/tree/composition-api) |
| №14 | Аудит каталога, тесты и замеры | [quality](https://github.com/Toxic-005/trpo-practice-12-15/tree/quality) |
| №15 | Менеджер прогноза Open-Meteo | [weather-manager](https://github.com/Toxic-005/trpo-practice-12-15/tree/weather-manager/weather-manager) |

## №12. Каталог задач

Требуется Node.js 22.18+ в ветке 22 или Node.js 24.12+. Каркас подготовлен на основе официального генератора `npm create vue@latest -- --default --bare catalog-template` и приведён к JavaScript.

```bash
git clone https://github.com/Toxic-005/trpo-practice-12-15.git
cd trpo-practice-12-15
npm ci
npm run dev
npm run build
```

Откройте адрес из терминала. В форме проверки состояний выберите сценарий загрузки, ошибки или пустого списка. Для проверки обычной работы выберите «Данные каталога», найдите задачу по названию, примените фильтр, добавьте запись и удалите её.

- `src/data` содержит оригинальные JSON из архива №12. Импорт Vite даёт приложению локальные данные без API. Промежуточные состояния воспроизводятся через асинхронный сценарий.
- `App.vue` владеет состоянием в `data`. В `computed` вычисляются видимый список и счётчик. `methods` загружают, добавляют и удаляют записи, а `mounted` запускает загрузку.
- `FilterPanel` и `ItemList` получают данные через props. `ItemCard` отправляет ID через emits, список передаёт событие в `App`. В цикле `v-for` ключом служит ID записи.

[Результаты проверки в Chromium](docs/checklist-12.md).

## №13. Миграция на Composition API

Переключитесь на ветку `composition-api`, затем запустите каталог теми же командами.

```bash
git switch composition-api
npm ci
npm run dev
npm run build
```

По умолчанию каталог показывает десять записей из `src/data/practice13/items.json`. Поле `active` преобразуется в статус для карточки и фильтра. Сценарий «Сравнение с №12» загружает исходные двенадцать задач. В выпадающем списке доступны оба крайних случая из `edge_cases.json`. Пустой массив даёт пустой экран, а запись без необязательного статуса остаётся доступной.

Таблица составлена по всем шести строкам `migration_map.csv`.

| Options API | Composition API | Пример в каталоге |
|---|---|---|
| `data` | `ref` | `items`, `query` и `scenario` в `useItems` |
| `computed` | `computed()` | `visibleItems` и `itemCount` |
| `methods` | функции | `reload`, `addItem`, `removeItem` |
| `mounted` | `onMounted()` | `App.vue` вызывает `onMounted(reload)` |
| `props` | `defineProps()` | `ItemList.vue` принимает `items` |
| `emits` | `defineEmits()` | `ItemCard.vue` отправляет событие `remove` |

`useItems` объединяет загрузку, фильтрацию и действия с записями. Он возвращает ссылки на состояние и функции, поэтому работает независимо от разметки. Компонент связывает их с формой, фильтром и состояниями интерфейса. В JavaScript к `ref` обращаются через `.value`, Vue раскрывает их в шаблоне автоматически.

[Сравнительная проверка в Chromium](docs/checklist-13.md).

## №14. Аудит и производительность

Ветка `quality` продолжает `composition-api`, которая служит исходной точкой аудита.

```bash
git switch quality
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
