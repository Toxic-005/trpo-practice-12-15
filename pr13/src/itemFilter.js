export function selectItems(items, search, status) {
  const query = search.trim().toLocaleLowerCase('ru')
  return items.filter(item => item.title.toLocaleLowerCase('ru').includes(query)
    && (status === 'all' || status === item.status))
}
