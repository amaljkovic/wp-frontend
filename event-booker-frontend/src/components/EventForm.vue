<template>
  <form @submit.prevent="emitSave" style="display:grid; gap:8px; max-width:520px">
    <input v-model="m.title" placeholder="Naslov" required />
    <textarea v-model="m.description" placeholder="Opis" required />
    <input v-model="m.location" placeholder="Lokacija" required />
    <input type="date" v-model="m.event_date" required />

    <select v-model.number="m.category_id" required>
      <option :value="null" disabled>-- Kategorija --</option>
      <option v-for="c in categories" :key="c.id" :value="c.id">{{ c.name }}</option>
    </select>

    <input v-model="tagsRaw" placeholder="Tagovi (npr. rock, it, meetup)" />
    <input type="number" min="0" v-model.number="m.max_capacity" placeholder="Kapacitet (0 = bez limita)" />

    <div style="display:flex; gap:8px">
      <button>Sačuvaj</button>
      <button type="button" @click="$emit('cancel')">Otkaži</button>
    </div>
  </form>
</template>

<script setup>
import { ref, watch, computed } from 'vue'

const props = defineProps({
  value: { type: Object, default: null },               
  categories: { type: Array, default: () => [] }          
})
const emit = defineEmits(['save','cancel'])

const empty = () => ({
  id: null,
  title: '',
  description: '',
  location: '',
  event_date: '',        
  category_id: null,     
  max_capacity: 0,
  tags: []              
})
const m = ref(empty())

watch(() => props.value, (v) => {
  m.value = Object.assign(empty(), v || {})
}, { immediate: true })

const tagsRaw = computed({
  get: () => (m.value.tags?.join(', ') ?? ''),
  set: (txt) => {
    m.value.tags = (txt || '').split(',').map(s => s.trim()).filter(Boolean)
  }
})

function emitSave(){
  emit('save', { ...m.value })
}
</script>