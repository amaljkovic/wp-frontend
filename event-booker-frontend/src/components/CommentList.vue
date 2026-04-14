<template>
  <div>
    <h3>Komentari</h3>
    <form @submit.prevent="submit" style="display:flex; flex-direction:column; gap:8px; margin-bottom:12px">
      <input v-model="author" placeholder="Vaše ime" required />
      <textarea v-model="text" placeholder="Komentar" required></textarea>
      <button :disabled="busy">Pošalji</button>
    </form>
    <ul>
      <li v-for="c in comments" :key="c.id">
        <b>{{ c.author }}</b>: {{ c.text }}  ({{ c.creation_date }})
        <button @click="react(c.id, +1)">👍</button>
        <button @click="react(c.id, -1)">👎</button>
        ({{ c.like_count }})
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { post } from '@/lib/api'
const props = defineProps({ eventId: Number, comments: Array })
const emit = defineEmits(['updated'])
const author = ref(''), text = ref(''), busy = ref(false)

async function submit() {
  busy.value = true
  await post(`/events/comments/${props.eventId}`, { author: author.value, text: text.value, like_count: 0 })
  author.value = ''; text.value = ''
  emit('updated')
  busy.value = false
}
async function react(id, reaction) {
  busy.value = true
  await post(`/events/comments/reaction/${id}`, { reaction })
  emit('updated')
  busy.value = false
}
</script>