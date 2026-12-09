import items from './data/items.json'
import filters from './data/filters.json'
import states from './data/ui_states.json'

const stateLabels = {
  success: 'Данные каталога',
  loading: 'Медленная загрузка',
  error: 'Ошибка загрузки',
  empty: 'Пустой каталог',
}

const statusLabels = new Map(filters.map(({ id, title }) => [id, title]))

export { filters }
export const scenarios = ['success', 'loading', 'error', 'empty']
  .map(id => states.find(entry => entry.state === id))
  .map(entry => ({ id: entry.state, title: stateLabels[entry.state], message: entry.message }))

export function prepareItem(item) {
  return { ...item, statusLabel: statusLabels.get(item.status) ?? 'Без статуса' }
}

export async function loadItems(id) {
  const scenario = scenarios.find(entry => entry.id === id)
  const delay = id === 'loading' ? 1000 : 120
  await new Promise(resolve => setTimeout(resolve, delay))
  if (id === 'error') throw new Error(scenario.message)
  return id === 'empty' ? [] : items.map(prepareItem)
}
