import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'
// 引入阻尼滚动效果
import './utils/smoothScroll'

const app = createApp(App)
app.use(router)
app.mount('#app')