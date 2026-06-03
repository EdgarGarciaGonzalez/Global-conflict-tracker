import { createRouter, createWebHistory } from 'vue-router'
import DashboardView from '@/views/DashboardView.vue'
import ConflictsView from '@/views/ConflictsView.vue'
import ConflictDetailView from '@/views/ConflictDetailView.vue'
import CreateConflictView from '@/views/CreateConflictView.vue'

const routes = [
  {
    path: '/',
    name: 'dashboard',
    component: DashboardView
  },
  {
    path: '/conflicts',
    name: 'conflicts',
    component: ConflictsView
  },
  {
    path: '/conflicts/:id',
    name: 'conflict-detail',
    component: ConflictDetailView
  },
  {
    path: '/new',
    name: 'create-conflict',
    component: CreateConflictView
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
