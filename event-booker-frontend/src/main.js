import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { useAuth } from '@/stores/auth'

const app = createApp(App)
const pinia = createPinia()
app.use(pinia)
app.use(router)

// Rehydrate user before mount
router.isReady().then(async () => {
  const auth = useAuth(pinia)
  if (auth.user === null) { try { await auth.me() } catch {} }
  app.mount('#app')
})