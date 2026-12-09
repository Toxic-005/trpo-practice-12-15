export function prepareTitle(title) {
  return typeof title === 'string' && title.trim() ? title.trim() : 'Без названия'
}

export function indexItem(item) {
  const title = prepareTitle(item.title)
  return { ...item, title, searchTitle: title.toLocaleLowerCase('ru') }
}

export function selectItems(items, search, status) {
  const query = search.trim().toLocaleLowerCase('ru')
  if (!query && status === 'all') return items

  return items.filter(item => (status === 'all' || status === item.status)
    && (!query || item.searchTitle.includes(query)))
}
