<template>
  <aside>
    <h3>Najviše reakcija</h3>
    <ul v-if="items.length">
      <li v-for="e in items" :key="e.id">
        <RouterLink :to="`/events/${e.id}`">{{ e.title }}</RouterLink>
        <small> ({{ e.reaction_sum }})</small>
      </li>
    </ul>
    <div v-else>—</div>
  </aside>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { get } from '@/lib/api'
const items = ref([])
onMounted(async () => {
  try { items.value = await get('/events/most-reactions', { params:{ limit:3 } }) } catch {}
})
</script>