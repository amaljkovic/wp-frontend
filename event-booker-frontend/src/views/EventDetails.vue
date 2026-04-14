<template>
  <div v-if="event">
    <h1>{{ event.title }}</h1>

    <p><b>Opis:</b> {{ event.description }}</p>
    <p>
      <b>Kad:</b> {{ fmtDateTime(event.event_date) }}
      &nbsp;•&nbsp;
      <b>Kreirano:</b> {{ fmtDateTime(event.creation_date) }}
      &nbsp;•&nbsp;
      <b>Gde:</b> {{ event.location }}
    </p>
    <p>
      <b>Autor:</b> {{ event.author?.name }} {{ event.author?.last_name }}
      &nbsp;•&nbsp;
      <b>Kategorija:</b>
      <RouterLink v-if="event.category" :to="`/categories/${event.category.id}`">
        {{ event.category.name }}
      </RouterLink>
      &nbsp;•&nbsp;
      <b>Pregleda:</b> {{ event.view_count ?? 0 }}
    </p>

    <div style="display:flex; gap:8px; align-items:center; margin:8px 0">
      <button :disabled="busy || hasReacted" @click="react(+1)">👍 Like</button>
      <button :disabled="busy || hasReacted" @click="react(-1)">👎 Dislike</button>
      <span>
        <b>Reakcije:</b> {{ event.reaction ?? 0 }}
        <small v-if="hasReacted">(već ste reagovali)</small>
      </span>
    </div>

    <div v-if="(event.max_capacity ?? event.capacity ?? 0) > 0" style="margin:10px 0">
      <button
        :disabled="busy || isFull || alreadyRsvped"
        @click="rsvp"
      >
        RSVP ({{ event.rsvp_count ?? 0 }} / {{ event.max_capacity ?? event.capacity }})
      </button>
      <span v-if="alreadyRsvped" style="margin-left:8px">Već ste prijavljeni.</span>
      <span v-else-if="isFull" style="margin-left:8px">Popunjeno.</span>
    </div>

    <p v-if="event.tags?.length">
      <b>Tagovi:</b>
      <RouterLink
        v-for="t in event.tags"
        :key="t.id"
        :to="`/tags/${t.id}`"
        style="margin-right:8px"
      >
        #{{ t.name ?? t.keyword }}
      </RouterLink>
    </p>

    <CommentList :event-id="event.id" :comments="event.comments" @updated="reload" />
  </div>
  <section v-if="similar.length">
  <h3>Pročitaj još…</h3>
  <EventCard v-for="e in similar" :key="e.id" :event="e" />
</section>
</template>

<script setup>
import { ref, watch, computed } from 'vue'
import { useRoute } from 'vue-router'
import { get, post } from '@/lib/api'
import CommentList from '@/components/CommentList.vue'
import EventCard from '@/components/EventCard.vue'

const route = useRoute()
const event = ref(null)
const busy = ref(false)

const isFull = computed(() => {
  const cap = event.value?.max_capacity ?? event.value?.capacity ?? 0
  const cnt = event.value?.rsvp_count ?? 0
  return cap > 0 && cnt >= cap
})
const alreadyRsvped = computed(() => !!event.value?.alreadyRsvped)

const hasReacted = computed(() => (event.value?.myReaction ?? 0) !== 0)

function fmtDateTime(v){
  if (!v) return '—'
  return new Date(v).toLocaleString()
}

const similar = ref([])
async function load(){
  event.value = await get(`/events/${route.params.id}`)
  similar.value = await get(`/events/similar/${route.params.id}`)
}
async function reload(){ await load() }

async function rsvp(){
  if (busy.value || isFull.value || alreadyRsvped.value) return
  busy.value = true
  try {
    const updated = await get(`/events/rsvp/${route.params.id}`)
    if (updated) event.value = updated
    if (!updated) event.value = { ...(event.value ?? {}), alreadyRsvped: true }
  } finally { busy.value = false }
}

async function react(val){ // val = +1 or -1
  if (busy.value || hasReacted.value) return
  busy.value = true
  try {
    const updated = await post(`/events/reaction/${route.params.id}`, { reaction: val })
    if (updated) {
      event.value = updated           
    } else {
      event.value = {
        ...(event.value ?? {}),
        reaction: (event.value?.reaction ?? 0) + val,
        myReaction: val
      }
    }
  } finally { busy.value = false }
}

watch(() => route.params.id, load, { immediate:true })
</script>