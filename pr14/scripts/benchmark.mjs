import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { performance } from 'node:perf_hooks'
import { Buffer } from 'node:buffer'
import cases from '../src/data/practice14/performance_cases.json' with { type: 'json' }
import sample from '../src/data/practice13/items.json' with { type: 'json' }
import { indexItem, selectItems } from '../src/itemFilter.js'

const baselineSource = execFileSync('git', ['show', 'composition-api:src/itemFilter.js'], { encoding: 'utf8' })
const baselineModule = await import('data:text/javascript;base64,' + Buffer.from(baselineSource).toString('base64'))
const size = cases.find(entry => entry.case === 'filter_1000').items
const switches = cases.find(entry => entry.case === 'rapid_filter_switch').switches
const raw = Array.from({ length: size }, (_, index) => {
  const item = sample[index % sample.length]
  return { ...item, id: index + 1, title: item.title + ' / ' + (index + 1),
    status: item.active ? 'active' : 'inactive' }
})
const indexed = raw.map(indexItem)
const mode = ['active', 'inactive', 'all']
const scenarios = [
  { id: 'filter_1000', iterations: 250, inputs: [['ЭЛЕМЕНТ 3', 'all']] },
  { id: 'rapid_filter_switch', iterations: 6,
    inputs: Array.from({ length: switches }, (_, index) => ['', mode[index % mode.length]]) },
]

function measure(filter, items, inputs, iterations) {
  const time = performance.now()
  let checksum = 0
  for (let pass = 0; pass < iterations; pass++) {
    for (const [query, status] of inputs) checksum += filter(items, query, status).length
  }
  return { time: performance.now() - time, checksum }
}

function median(values) {
  return values.sort((left, right) => left - right)[Math.floor(values.length / 2)]
}

for (const { id, inputs, iterations } of scenarios) {
  for (const [query, status] of inputs) {
    assert.deepEqual(
      selectItems(indexed, query, status).map(item => item.id),
      baselineModule.selectItems(raw, query, status).map(item => item.id),
    )
  }
  const before = []
  const after = []
  measure(baselineModule.selectItems, raw, inputs, 8)
  measure(selectItems, indexed, inputs, 8)
  for (let round = 0; round < 9; round++) {
    const baseline = measure(baselineModule.selectItems, raw, inputs, iterations)
    const optimized = measure(selectItems, indexed, inputs, iterations)
    assert.equal(baseline.checksum, optimized.checksum)
    before.push(baseline.time / iterations)
    after.push(optimized.time / iterations)
  }
  console.log('| ' + [id, median(before).toFixed(3), median(after).toFixed(3)].join(' | ') + ' |')
}
