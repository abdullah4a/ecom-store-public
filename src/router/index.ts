import { createWebHistory, createRouter } from 'vue-router'
import { type RouteRecordRaw } from 'vue-router'

import defaultRoutes from './defaultRoutes'
import authRoutes from './authRoutes'
import productsRoutes from './productsRoutes'

const routes: Array<RouteRecordRaw> = [
  ...defaultRoutes,
  ...authRoutes,
  ...productsRoutes
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
