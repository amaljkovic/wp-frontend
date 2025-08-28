<template>
  <div>
    <h2>Kategorije</h2>

    <form @submit.prevent="save" style="display:grid; gap:8px; max-width:420px; margin-bottom:16px">
      <input v-model="form.name" placeholder="Naziv" required />
      <textarea v-model="form.description" placeholder="Opis" required />
      <div style="display:flex; gap:8px">
        <button>{{ form.id ? 'Sačuvaj' : 'Dodaj' }}</button>
        <button type="button" v-if="form.id" @click="reset">Otkaži</button>
      </div>
    </form>

    <table border="1" cellspacing="0" cellpadding="6">
      <thead><tr><th>Naziv</th><th>Opis</th><th>Akcije</th></tr></thead>
      <tbody>
        <tr v-for="c in page.items" :key="c.id">
          <td>{{ c.name }}</td>
          <td>{{ c.description }}</td>
          <td>
            <button @click="form={...c}">Izmeni</button>
            <button @click="remove(c.id)">Obriši</button>
          </td>
        </tr>
      </tbody>
    </table>

    <Pagination :page="page.page" :total-pages="page.totalPages" @update:page="go"/>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { get, post, put, del } from '@/lib/api'
import Pagination from '@/components/Pagination.vue'

const route=useRoute(), router=useRouter()
const page = ref({ items:[], page:1, totalPages:1 })
const form = ref({ id:null, name:'', description:'' })

function reset(){ form.value = { id:null, name:'', description:'' } }
async function load(p=1){ page.value = await get('/categories', { params:{ page:p, size:10 } }) }
function go(p){ router.push({ query:{ page:p } }) }

async function save(){
  if (form.value.id) await put(`/categories/${form.value.id}`, form.value)
  else await post('/categories', form.value)
  reset(); load(Number(route.query.page ?? 1))
}
async function remove(id){ await del(`/categories/${id}`); load(Number(route.query.page ?? 1)) }

watch(()=>route.query.page, v=>load(Number(v ?? 1)), { immediate:true })
</script>