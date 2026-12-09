export function selectItems(items, search, status) {
  const query = search.trim().toLocaleLowerCase('ru')
  return items.filter(item => item.title.toLocaleLowerCase('ru').includes(query)
    && (status === 'all' || status === item.status))
}

export function prepareTitle(title) {
  return typeof title === 'string' && title.trim() ? title.trim() : 'Без названия'
}
