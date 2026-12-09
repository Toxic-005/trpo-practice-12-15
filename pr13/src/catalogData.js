import items from './data/items.json'
import filters from './data/filters.json'
import states from './data/ui_states.json'
import items13 from './data/practice13/items.json'
import edgeCases from './data/practice13/edge_cases.json'

const stateLabels = {
  success: 'Данные каталога',
  loading: 'Медленная загрузка',
  error: 'Ошибка загрузки',
  empty: 'Пустой каталог',
}

const activeFilters = [
  filters[0],
  { id: 'active', title: 'Активные' },
  { id: 'inactive', title: 'Неактивные' },
  filters[1],
]
const caseLabels = { empty_list: 'Крайний случай · пустой список', missing_optional: 'Крайний случай · нет статуса' }
const statusLabels = new Map([...filters, ...activeFilters].map(({ id, title }) => [id, title]))

export { filters }
export const scenarios = ['success', 'loading', 'error', 'empty']
  .map(id => states.find(entry => entry.state === id))
  .map(entry => ({ id: entry.state, title: stateLabels[entry.state], message: entry.message }))
  .concat({ id: 'practice12', title: 'Сравнение с №12' },
    edgeCases.map(entry => ({ id: entry.case, title: caseLabels[entry.case] ?? entry.case })))

export function filtersFor(scenario) {
  return scenario === 'practice12' ? filters : activeFilters
}

export function prepareItem(item) {
  const status = typeof item.active === 'boolean' ? (item.active ? 'active' : 'inactive') : item.status
  return { ...item, status, statusLabel: statusLabels.get(status) ?? 'Без статуса' }
}

export async function loadItems(id) {
  const scenario = scenarios.find(entry => entry.id === id)
  const delay = id === 'loading' ? 1000 : 120
  await new Promise(resolve => setTimeout(resolve, delay))
  if (id === 'error') throw new Error(scenario.message)
  const edgeCase = edgeCases.find(entry => entry.case === id)
  if (edgeCase) return edgeCase.items.map(prepareItem)
  if (id === 'empty') return []
  return (id === 'practice12' ? items : items13).map(prepareItem)
}
