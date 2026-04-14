import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '../views/Dashboard.vue'
import About from '../views/About.vue'

const routes = [
  { path: '/', name: 'dashboard', component: Dashboard },
  { path: '/about', name: 'about', component: About }
]

export default createRouter({
  history: createWebHistory(),
  routes
})
