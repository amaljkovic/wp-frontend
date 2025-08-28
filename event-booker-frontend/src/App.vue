<template>
  <div class="app">
    <HeaderNav />
    <div class="shell">
      <RouterView />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import HeaderNav from '@/components/HeaderNav.vue'
const router = useRouter()
const q = ref('')
function go() {
  if (!q.value.trim()) return
  router.push({ path: '/search', query: { q: q.value.trim(), page: 1 } })
}
</script>

<style>
.shell{
  max-width: 1100px;
  margin: 0 auto;
  padding: 16px;
}
</style>