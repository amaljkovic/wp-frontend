<template>
  <div class = "two-col">
    <main>
    <h1>Najposećeniji (30 dana)</h1>
    <EventCard v-for="e in items" :key="e.id" :event="e" />
    </main> 
    <SidebarMostReactions />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { get } from '@/lib/api'
import EventCard from '@/components/EventCard.vue'
import SidebarMostReactions from '@/components/SidebarMostReactions.vue'
const items = ref([])
onMounted(async () => { items.value = await get('/events/views') })
</script>

<style scoped>
.two-col{
  display: grid;
  grid-template-columns: minmax(0,1fr) 320px; /* main on the LEFT, sidebar on the RIGHT */
  gap: 24px;
  align-items: start;
}
</style>