<template>
  <h1>Kategorije</h1>
  <ul>
    <li v-for="c in page.items" :key="c.id">
      <RouterLink :to="`/categories/${c.id}`">{{ c.name }}</RouterLink>
    </li>
  </ul>
</template>
<script setup>
import { ref, onMounted } from 'vue'
import { get } from '@/lib/api'
const page = ref({ items: [], page:1, totalPages:1 })
onMounted(async () => { page.value = await get('/categories') })
</script>
