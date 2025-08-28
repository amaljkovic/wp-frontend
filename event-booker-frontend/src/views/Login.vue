<template>
  <form @submit.prevent="submit">
    <input v-model="email" type="email" placeholder="Email" required />
    <input v-model="password" type="password" placeholder="Lozinka" required />
    <button :disabled="auth.loading">Prijava</button>
    <p v-if="error" style="color:red">Neispravan email ili lozinka</p>
  </form>
</template>

<script setup>
import { ref } from 'vue'
import { useAuth } from '@/stores/auth'
import { useRouter } from 'vue-router'
const auth = useAuth(), router = useRouter()
const email = ref('admin@gmail.com'), password = ref('test')
const error = ref(false)
async function submit(){
  error.value = !(await auth.login(email.value, password.value))
  if (!error.value) router.push('/')
}
</script>