<template>
  <header style="display:flex; gap:16px; align-items:center; padding:12px 0">
    <RouterLink to="/">Početna</RouterLink>
    <RouterLink to="/most-viewed">Najposećeniji</RouterLink>
    <RouterLink to="/categories">Kategorije</RouterLink>

    <form @submit.prevent="go" style="margin-left:16px">
      <input v-model="q" placeholder="Traži događaje…" />
    </form>

    <div style="margin-left:auto; display:flex; gap:12px; align-items:center">
      <RouterLink v-if="auth.user" to="/ems/events">EMS</RouterLink>
      <span v-if="auth.user">Zdravo, {{ auth.user.name }}</span>
      <RouterLink v-if="auth.user" @click="auth.logout()" to="/">Logout</RouterLink>
      <RouterLink v-else to="/login">Prijava</RouterLink>
    </div>
  </header>
</template>
<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuth } from '@/stores/auth'
const router = useRouter(), route = useRoute()
const auth = useAuth()
if (auth.user == null) auth.me().catch(()=>{})
const q = ref(route.query.q?.toString() ?? '')
function go(){ router.push({ path:'/search', query:{ q: q.value, page:1 } }) }
</script>