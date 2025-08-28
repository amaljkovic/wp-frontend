<template>
  <div>
    <h2>Događaji</h2>

    <EventForm :value="editing" :categories="cats" @save="save" @cancel="editing=null"/>

    <table border="1" cellspacing="0" cellpadding="6">
      <thead><tr>
        <th>Naslov</th><th>Kategorija</th><th>Datum</th><th>Akcije</th>
      </tr></thead>
      <tbody>
        <tr v-for="e in page.items" :key="e.id">
          <td><RouterLink :to="`/events/${e.id}`">{{ e.title }}</RouterLink></td>
          <td>{{ e.category?.name }}</td>
          <td>{{ (e.eventDate ?? e.event_date) }}</td>
          <td>
            <button @click="editing=e">Izmeni</button>
            <button @click="remove(e.id)">Obriši</button>
          </td>
        </tr>
      </tbody>
    </table>

    <Pagination :page="page.page" :total-pages="page.totalPages" @update:page="go"/>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { get, post, put, del } from '@/lib/api'
import Pagination from '@/components/Pagination.vue'
import EventForm from '@/components/EventForm.vue'

const route=useRoute(), router=useRouter()
const page = ref({ items:[], page:1, totalPages:1 })
const cats = ref([])
const editing = ref(null)

async function load(p=1){
  page.value = await get('/events', { params:{ page:p, size:10 } })
}
async function loadCats(){ const res = await get('/categories'); cats.value = res.items ?? res }
function go(p){ router.push({ query:{ page:p } }) }

async function save(payload){
  if (payload.id) await put(`/events/${payload.id}`, payload)
  else await post('/events', payload)
  editing.value = null
  load(Number(route.query.page ?? 1))
}
async function remove(id){
  await del(`/events/${id}`)
  load(Number(route.query.page ?? 1))
}

onMounted(()=>{ load(); loadCats() })
watch(()=>route.query.page, v=>load(Number(v ?? 1)))
</script>