import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
   {
      path: '/',
      name: 'home',
      component: () => import('../views/HomeView.vue'),
    },
    {
      path: '/drama',
      name: 'drama',
      component: () => import('../components/Drama.vue'),
    },
    {
      path: '/comedy',
      name: 'comedy',
      component: () => import('../components/Comedy.vue'),
    },
    {
      path: '/animation',
      name: 'animation',
      component: () => import('../components/Animation.vue'),
    },
    {
      path: '/action',
      name: 'action',
      component: () => import('../components/Action.vue'),
    },
    {
      path: '/infoPeli/:id',
      name: 'infoPeli',
      component: () => import('../components/InfoPeli.vue'),
      props: true,
    },
  ],
})

export default router
