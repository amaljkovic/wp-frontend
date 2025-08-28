<template>
  <div class = "two-col">
    <main>
    <h1>Pretraga</h1>

    <div v-if="!term">Unesite pojam u polje za pretragu iznad.</div>

    <div v-else>
      <p v-if="loading">Pretražujem…</p>
      <template v-else>
        <p v-if="page.items.length === 0">Nema rezultata za “{{ term }}”.</p>
        <div v-else>
          <p>Rezultati za “{{ term }}”</p>
          <EventCard v-for="e in page.items" :key="e.id" :event="e" />
          <Pagination :page="page.page" :total-pages="page.totalPages" @update:page="go"/>
        </div>
      </template>
    </div>
  </main>
  <SidebarMostReactions/>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { get } from '@/lib/api'
import EventCard from '@/components/EventCard.vue'
import Pagination from '@/components/Pagination.vue'
import SidebarMostReactions from '@/components/SidebarMostReactions.vue'


const route = useRoute(), router = useRouter()
const term = ref('')
const page = ref({ items:[], page:1, totalPages:1 })
const loading = ref(false)

async function fetchPage(p=1) {
  if (!term.value) return
  loading.value = true
  try {
    page.value = await get(`/events/search/${encodeURIComponent(term.value)}`, { params: { page: p, size: 10 } })
  } finally {
    loading.value = false
  }
}

function go(p){ router.push({ query: { q: term.value, page: p } }) }

watch(
  () => [route.query.q, route.query.page],
  ([q, p]) => {
    term.value = (q ?? '').toString().trim()
    fetchPage(Number(p ?? 1))
  },
  { immediate: true }
)
</script>

<style scoped>
.two-col{
  display: grid;
  grid-template-columns: minmax(0,1fr) 320px; /* main on the LEFT, sidebar on the RIGHT */
  gap: 24px;
  align-items: start;
}
</style>