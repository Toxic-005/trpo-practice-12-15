<script setup>
import ItemCard from './ItemCard.vue'

defineProps({ items: { type: Array, required: true } })
defineEmits(['remove'])
</script>

<template>
  <ul class="cards">
    <li v-for="item in items" :key="item.id" class="card">
      <ItemCard :item="item" @remove="$emit('remove', $event)" />
    </li>
  </ul>
</template>
