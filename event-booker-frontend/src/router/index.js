import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'
import MostViewed from '@/views/MostViewed.vue'
import EventDetails from '@/views/EventDetails.vue'
import Search from '@/views/Search.vue'
import CategoryList from '@/views/CategoryList.vue'
import CategoryEvents from '@/views/CategoryEvents.vue'
import TagEvents from '@/views/TagEvents.vue'
import Login from '@/views/Login.vue'
import EmsLayout from '@/views/ems/EmsLayout.vue'
import EmsEvents from '@/views/ems/EmsEvents.vue'
import EmsCategories from '@/views/ems/EmsCategories.vue'
import EmsUsers from '@/views/ems/EmsUsers.vue'
import { useAuth } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path:'/', component: Home },
    { path:'/most-viewed', component: MostViewed },
    { path:'/events/:id', component: EventDetails },
    { path:'/search', component: Search },
    { path:'/categories', component: CategoryList },
    { path:'/categories/:id', component: CategoryEvents },
    { path:'/tags/:id', component: TagEvents },
    { path:'/login', component: Login },
    {
      path:'/ems', component: EmsLayout, meta:{ requiresAuth:true },
      children:[
        { path:'events', component: EmsEvents },
        { path:'categories', component: EmsCategories },
        { path:'users', component: EmsUsers, meta:{ adminOnly:true } }
      ]
    }
  ]
})

router.beforeEach(async (to) => {
  const auth = useAuth()
  const needsAuth = to.matched.some(r => r.meta?.requiresAuth)
  const adminOnly = to.matched.some(r => r.meta?.adminOnly)

  if (auth.user === null && to.meta?.requiresAuth) {
    await auth.me().catch(()=>{})
    if (!auth.user) return '/login'
  }
  if (needsAuth && !auth.user)
    return { path:'/login', query:{ redirect: to.fullPath } }

  if (adminOnly && !auth.user?.role)
    return '/ems/events'
})
export default router