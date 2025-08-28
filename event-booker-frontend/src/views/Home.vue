<template>
  <div class = "two-col">
    <main>
    <h1>Najnoviji događaji</h1>
    <div v-if="!page">Loading…</div>
    <div v-else>
      <EventCard v-for="e in page.items" :key="e.id" :event="e" />
      <div class="flex gap-8 my-12">
        <button :disabled="page.page<=1" @click="go(page.page-1)">Prev</button>
        <span>Strana {{ page.page }} / {{ page.totalPages }}</span>
        <button :disabled="page.page>=page.totalPages" @click="go(page.page+1)">Next</button>
      </div>
    </div>
  </main>
  <SidebarMostReactions />
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { get } from '@/lib/api'
import { useRoute, useRouter } from 'vue-router'
import EventCard from '@/components/EventCard.vue'
import SidebarMostReactions from '@/components/SidebarMostReactions.vue'

const route = useRoute(), router = useRouter()
const page = ref(null)

async function fetchPage(p=1) {
  page.value = await get('/events', { params: { page: p, size: 10 } })
}
function go(p){ router.push({ query: { ...route.query, page: p } }) }

watch(() => route.query.page, (v) => fetchPage(Number(v ?? 1)), { immediate: true })
</script>

<style scoped>
.two-col{
  display: grid;
  grid-template-columns: minmax(0,1fr) 320px; /* main on the LEFT, sidebar on the RIGHT */
  gap: 24px;
  align-items: start;
}
</style>