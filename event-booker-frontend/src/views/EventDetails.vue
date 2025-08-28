<template>
  <div v-if="event">
    <h1>{{ event.title }}</h1>
    <p>{{ event.description }}</p>
    <p><b>Kad:</b> {{ new Date(event.event_date).toLocaleString() }}</p>
    <p><b>Gde:</b> {{ event.location }}</p>

    <div v-if="event.max_capacity && event.max_capacity>0">
      <button :disabled="busy" @click="rsvp">
        RSVP ({{ event.rsvp_count }} / {{ event.max_capacity }})
      </button>
    </div>

    <p><b>Tagovi:</b>
      <RouterLink v-for="t in event.tags" :key="t.id" :to="`/tags/${t.id}`">#{{ t.name }}</RouterLink>
    </p>

    <CommentList :event-id="event.id" :comments="event.comments" @updated="reload" />
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { get, post } from '@/lib/api'
import { useRoute } from 'vue-router'
import CommentList from '@/components/CommentList.vue'
const route=useRoute()
const event = ref(null), busy=ref(false)
async function load(){ event.value = await get(`/events/${route.params.id}`) }
async function rsvp(){ busy.value=true; event.value = await get(`/events/rsvp/${route.params.id}`); busy.value=false }
function reload(){ load() }
watch(() => route.params.id, load, { immediate:true })
</script>