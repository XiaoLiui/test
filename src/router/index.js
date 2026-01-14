import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Products from '../views/Products.vue'
import Tech from '../views/Tech.vue'
import Docs from '../views/Docs.vue'
import Download from '../views/Download.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/products',
    name: 'Products',
    component: Products
  },
  {
    path: '/tech',
    name: 'Tech',
    component: Tech
  },
  {
    path: '/docs',
    name: 'Docs',
    component: Docs
  },
  {
    path: '/download',
    name: 'Download',
    component: Download
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  // 控制导航时的滚动行为，每次切换页面时滚动到顶部
  scrollBehavior(to, from, savedPosition) {
    // 始终滚动到顶部，使用更严格的配置
    return {
      top: 0,
      left: 0,
      behavior: 'auto'
    }
  }
})

// 添加全局导航守卫，确保页面切换时滚动到顶部
router.afterEach(() => {
  // 多种方式确保滚动到顶部
  try {
    window.scrollTo(0, 0)
    document.documentElement.scrollTop = 0
    document.body.scrollTop = 0
    
    // 确保在DOM更新后执行滚动
    setTimeout(() => {
      window.scrollTo(0, 0)
      document.documentElement.scrollTop = 0
      document.body.scrollTop = 0
    }, 100)
  } catch (error) {
    console.error('Error scrolling to top after navigation:', error)
  }
})

export default router