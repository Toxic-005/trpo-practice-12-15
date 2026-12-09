import { computed, createApp, h, nextTick, ref } from 'vue'

const root = document.querySelector('#app')
const defect = new URLSearchParams(location.search).has('defect')
const rows = ref([{ id: 11, title: 'A' }, { id: 22, title: 'B' }])
let calls = 0
function select() { calls++; return rows.value.filter(item => item.title) }
const visible = computed(select)

const Card = {
  props: ['item'],
  emits: ['rename'],
  setup(props, { emit }) {
    function rename() {
      if (defect) props.item.title = 'X'
      else emit('rename', props.item.id)
    }
    return () => h('li', { 'data-id': props.item.id }, [
      h('span', props.item.title), h('input'), h('button', { onClick: rename }, 'rename'),
    ])
  },
}

const app = createApp({
  setup() {
    function rename(id) { rows.value = rows.value.map(row => row.id === id ? { ...row, title: 'X' } : row) }
    return () => h('main', [
      h('p', String((defect ? select() : visible.value).length)),
      h('ul', (defect ? select() : visible.value).map((item, index) =>
        h(Card, { key: defect ? index : item.id, item, onRename: rename }))),
    ])
  },
})

app.mount(root)
const initialCalls = calls
const original = rows.value[0]
root.querySelector('input').value = 'draft'
rows.value = [...rows.value].reverse()
await nextTick()
const inputOwner = [...root.querySelectorAll('li')].find(row => row.querySelector('input').value === 'draft')
root.querySelector('[data-id="11"] button').click()
await nextTick()
window.audit = { initialCalls, draftOwner: Number(inputOwner.dataset.id), originalTitle: original.title }
