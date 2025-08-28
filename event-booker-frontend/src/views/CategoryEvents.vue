<template>
  <div>
    <h1>Kategorija: {{ category?.name || '...' }}</h1>
    <p v-if="category">{{ category.description }}</p>

    <div v-if="loading">Učitavanje…</div>
    <div v-else>
      <EventCard v-for="e in page.items" :key="e.id" :event="e" />
      <Pagination :page="page.page" :total-pages="page.totalPages" @update:page="go" />
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { get } from '@/lib/api'
import EventCard from '@/components/EventCard.vue'
import Pagination from '@/components/Pagination.vue'

const route = useRoute(), router = useRouter()
const loading = ref(false)
const page = ref({ items: [], page: 1, totalPages: 1 })
const category = ref(null)

async function load(p = 1) {
  loading.value = true
  const id = Number(route.params.id)
  try {
    // events in kategoriji (paged)
    page.value = await get(`/events/category-filter/${id}`, { params: { page: p, size: 10 } })
    // fetch category meta (if you have a single-category endpoint, use it; else filter from list)
    const cats = await get('/categories')
    category.value = cats.find(c => c.id === id) ?? null
  } finally { loading.value = false }
}
function go(p) { router.push({ params: { id: route.params.id }, query: { page: p } }) }

watch(() => [route.params.id, route.query.page], ([, qp]) => load(Number(qp ?? 1)), { immediate: true })
</script>