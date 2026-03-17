import { createRouter, createWebHistory } from 'vue-router'
import Home from './views/Home.vue'
import Timeline from './views/Timeline.vue'
import Gallery from './views/Gallery.vue'
import Diary from './views/Diary.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/timeline', name: 'Timeline', component: Timeline },
  { path: '/gallery', name: 'Gallery', component: Gallery },
  { path: '/diary', name: 'Diary', component: Diary },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
