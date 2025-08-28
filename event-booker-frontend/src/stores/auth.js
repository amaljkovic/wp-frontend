import { defineStore } from 'pinia'
import { get, post } from '@/lib/api'

export const useAuth = defineStore('auth', {
  state: () => ({ user: null, loading: false }),
  actions: {
    async me() { try { this.user = await get('/me') } catch { this.user = null } },
    async login(email, password) {
      this.loading = true
      try { this.user = await post('/login', { email, password }); return true }
      catch { this.user = null; return false }
      finally { this.loading = false }
    },
    async logout() { try { await post('/logout') } finally { this.user = null } }
  }
})