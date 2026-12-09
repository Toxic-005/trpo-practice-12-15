<script>
export default {
  props: { item: { type: Object, required: true } },
  emits: ['remove'],
}
</script>

<template>
  <article>
    <h3>{{ item.title }}</h3>
    <p class="muted">{{ item.statusLabel }}</p>
    <p v-if="item.priority != null">Приоритет · {{ item.priority }}</p>
    <button class="secondary" type="button" :aria-label="'Удалить ' + item.title"
      @click="$emit('remove', item.id)">Удалить</button>
  </article>
</template>
