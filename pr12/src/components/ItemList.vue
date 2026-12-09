<script>
import ItemCard from './ItemCard.vue'

export default {
  components: { ItemCard },
  props: { items: { type: Array, required: true } },
  emits: ['remove'],
}
</script>

<template>
  <ul class="cards">
    <li v-for="item in items" :key="item.id" class="card">
      <ItemCard :item="item" @remove="$emit('remove', $event)" />
    </li>
  </ul>
</template>
