import { createRouter, createWebHistory } from 'vue-router'
import Catalogo from '../views/Catalogo.vue'
import Detalle from '../views/Detalle.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'catalogo', component: Catalogo },
    { path: '/producto/:id', name: 'detalle', component: Detalle }
  ]
})

export default router