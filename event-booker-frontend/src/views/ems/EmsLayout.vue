<template>
  <div>
    <nav style="display:flex; gap:12px; margin-bottom:12px">
      <RouterLink to="/ems/events">Događaji</RouterLink>
      <RouterLink to="/ems/categories">Kategorije</RouterLink>
      <RouterLink v-if="auth.user?.role" to="/ems/users">Korisnici</RouterLink>
    </nav>
    <RouterView />
  </div>
</template>
<script setup>
import { useAuth } from '@/stores/auth'
const auth = useAuth()
if (auth.user == null) auth.me().catch(()=>{})
</script>