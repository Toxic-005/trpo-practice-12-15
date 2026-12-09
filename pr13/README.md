# Практическая работа №13. Миграция на Composition API

Требуется Node.js 22.18+ в ветке 22 или Node.js 24.12+. Каталог запускается из папки `pr13`.

```bash
git clone https://github.com/Toxic-005/trpo-practice-12-15.git
cd trpo-practice-12-15/pr13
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
