<template>
  <div>
    <h2>Korisnici</h2>

    <form @submit.prevent="save" style="display:grid; gap:8px; max-width:520px; margin-bottom:16px">
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px">
        <input v-model="form.name" placeholder="Ime" required />
        <input v-model="form.last_name" placeholder="Prezime" required />
      </div>
      <input v-model="form.email" type="email" placeholder="Email" required />
      <div v-if="!form.id" style="display:grid; grid-template-columns:1fr 1fr; gap:8px">
        <input v-model="form.password" type="password" placeholder="Lozinka" required />
        <input v-model="form.passwordConfirm" type="password" placeholder="Potvrda lozinke" required />
      </div>
      <div style="display:flex; gap:12px; align-items:center">
        <label><input type="checkbox" v-model="form.role" /> Admin</label>
        <label><input type="checkbox" v-model="form.active" /> Aktivan</label>
      </div>
      <div style="display:flex; gap:8px">
        <button>{{ form.id ? 'Sačuvaj izmene' : 'Dodaj korisnika' }}</button>
        <button type="button" v-if="form.id" @click="reset">Otkaži</button>
      </div>
    </form>

    <table border="1" cellspacing="0" cellpadding="6">
      <thead>
        <tr>
          <th>Ime</th><th>Prezime</th><th>Email</th><th>Uloga</th><th>Status</th><th>Akcije</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="u in page.items" :key="u.id">
          <td>{{ u.name }}</td>
          <td>{{ u.last_name }}</td>
          <td>{{ u.email }}</td>
          <td>{{ u.role ? 'Admin' : 'Event creator' }}</td>
          <td>{{ u.active ? 'Aktivan' : 'Neaktivan' }}</td>
          <td>
            <button @click="edit(u)">Izmeni</button>
            <button @click="toggleActive(u)">{{ u.active ? 'Deaktiviraj' : 'Aktiviraj' }}</button>
          </td>
        </tr>
      </tbody>
    </table>

    <Pagination :page="page.page" :total-pages="page.totalPages" @update:page="go" />
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { get, post, put } from '@/lib/api'
import { useRoute, useRouter } from 'vue-router'
import Pagination from '@/components/Pagination.vue'

const route=useRoute(), router=useRouter()
const page = ref({ items: [], page: 1, totalPages: 1 })

const form = ref({
  id: null,
  name: '',
  last_name: '',
  email: '',
  password: '',
  passwordConfirm: '',
  role: false,   // false=creator, true=admin
  active: true
})
function reset(){ form.value = { id:null, name:'', last_name:'', email:'', password:'', passwordConfirm:'', role:false, active:true } }

async function load(p=1){
  // expects PageDto<User>; adjust if your /users is not paginated
  page.value = await get('/users', { params: { page:p, size:10 } })
}
function go(p){ router.push({ query:{ page:p } }) }
function edit(u){ form.value = { ...u, password:'', passwordConfirm:'' } }

async function save(){
  if (!form.value.id) {
    if (form.value.password !== form.value.passwordConfirm) { alert('Lozinke se ne poklapaju'); return }
    const dto = { ...form.value }
    delete dto.passwordConfirm
    await post('/users', dto)         // backend should hash password
  } else {
    const dto = { ...form.value }
    delete dto.password
    delete dto.passwordConfirm
    await put(`/users/${form.value.id}`, dto)
  }
  reset(); load(Number(route.query.page ?? 1))
}

async function toggleActive(u){
  await put(`/users/${u.id}`, { ...u, active: !u.active })
  load(Number(route.query.page ?? 1))
}

watch(() => route.query.page, v => load(Number(v ?? 1)), { immediate:true })
</script>