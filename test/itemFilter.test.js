import assert from 'node:assert/strict'
import test from 'node:test'
import brokenItems from '../src/data/practice14/broken_items.json' with { type: 'json' }
import { indexItem, selectItems } from '../src/itemFilter.js'

test('all malformed records render safely with their original IDs', () => {
  const items = brokenItems.map(indexItem)
  assert.deepEqual(items.map(item => item.id), [1, 2, 3])
  assert.deepEqual(items.map(item => item.title), ['OK', 'Без названия', 'Без названия'])
})

test('fallback titles are searchable without mutating incoming data', () => {
  const source = Object.freeze({ id: 11, title: null })
  const items = [indexItem(source)]
  assert.deepEqual(selectItems(items, '  БЕЗ НАЗВАНИЯ ', 'all').map(item => item.id), [11])
  assert.equal(source.title, null)
})

test('search and status filters compose and keep source order', () => {
  const items = [
    { id: 23, title: 'Доклад А', status: 'active' },
    { id: 18, title: 'Доклад Б', status: 'inactive' },
    { id: 12, title: 'Доклад В', status: 'active' },
  ].map(indexItem)
  assert.deepEqual(selectItems(items, '  ДОКЛАД ', 'active').map(item => item.id), [23, 12])
  assert.equal(selectItems(items, ' ', 'all'), items)
  assert.deepEqual(selectItems(items, 'нет совпадения', 'all'), [])
})

test('empty dataset stays empty with or without a filter', () => {
  assert.deepEqual(selectItems([], 'нет совпадения', 'active'), [])
  assert.deepEqual(selectItems([], '', 'all'), [])
})
