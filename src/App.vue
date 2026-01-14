<template>
  <div class="app">
    <!-- 导航栏 -->
    <header class="header">
      <div class="container">
        <div class="logo">MOTION-PRO</div>
        <div class="header-right">
          <Search />
          <nav class="nav">
            <router-link to="/">{{ t('nav_home') }}</router-link>
            <router-link to="/products">{{ t('nav_products') }}</router-link>
            <router-link to="/tech">{{ t('nav_tech') }}</router-link>
            <router-link to="/docs">{{ t('nav_docs') }}</router-link>
            <router-link to="/download">{{ t('nav_download') }}</router-link>
          </nav>
          <!-- 语言切换下拉菜单 -->
          <div class="lang-dropdown">
            <button 
              class="lang-toggle"
              @click="isDropdownOpen = !isDropdownOpen"
            >
              {{ currentLang === 'zh' ? 'CN' : 'EN' }}
              <span class="dropdown-arrow">▼</span>
            </button>
            <div 
              class="dropdown-menu"
              v-if="isDropdownOpen"
            >
              <button 
                class="dropdown-item"
                @click="setLang('zh')"
              >
                CN
              </button>
              <button 
                class="dropdown-item"
                @click="setLang('en')"
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>

    <!-- 主内容区域 -->
    <main class="main">
      <router-view />
    </main>

    <!-- 页脚 -->
    <footer class="footer">
      <div class="container">
        <p>&copy; 2026 MOTION-PRO. {{ t('footer_copyright') }}</p>
      </div>
    </footer>

    <!-- 浮动按钮组件 -->
    <FloatingButtons />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import Search from './components/Search.vue'
import FloatingButtons from './components/FloatingButtons.vue'
import i18n from './locales'

// 当前语言 - 用于触发响应式更新
const currentLang = ref(i18n.getLang())

// 下拉菜单状态
const isDropdownOpen = ref(false)

// 翻译函数 - 每次调用都直接使用最新语言
const t = (key, params) => {
  return i18n.t(key, params)
}

// 设置语言
const setLang = (lang) => {
  i18n.setLang(lang)
  currentLang.value = lang
  isDropdownOpen.value = false // 选择语言后关闭下拉菜单
}

// 点击外部关闭下拉菜单
const handleClickOutside = (event) => {
  const dropdown = document.querySelector('.lang-dropdown')
  if (dropdown && !dropdown.contains(event.target)) {
    isDropdownOpen.value = false
  }
}

// 监听语言变化 - 更新响应式变量触发重新渲染
onMounted(() => {
  i18n.onLangChange((lang) => {
    currentLang.value = lang
  })
  // 添加点击外部关闭下拉菜单的事件监听
  document.addEventListener('click', handleClickOutside)
})

// 移除事件监听
onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

<style>
/* 全局样式 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  background-color: #000;
  color: #fff;
  line-height: 1.6;
}

.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* 导航栏样式 */
.header {
  background-color: #000;
  border-bottom: 1px solid #1a1a1a;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
}

.header .container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
}

.logo {
  font-size: 24px;
  font-weight: bold;
  color: #fff;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 30px;
}

.nav {
  display: flex;
  gap: 30px;
}

.nav a {
  color: #fff;
  text-decoration: none;
  font-size: 14px;
  transition: color 0.3s;
}

.nav a:hover {
  color: #007bff;
}

/* 语言下拉菜单样式 */
.lang-dropdown {
  position: relative;
  display: inline-block;
}

.lang-toggle {
  padding: 8px 12px;
  background-color: #1a1a1a;
  color: #fff;
  border: 1px solid #2a2a2a;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
  font-weight: 600;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 4px;
  min-width: 50px;
  justify-content: center;
}

.lang-toggle:hover {
  background-color: #2a2a2a;
}

.dropdown-arrow {
  font-size: 8px;
  transition: transform 0.3s ease;
}

.lang-dropdown:hover .dropdown-arrow {
  transform: translateY(2px);
}

.dropdown-menu {
  position: absolute;
  top: 100%;
  right: 0;
  background-color: #1a1a1a;
  border: 1px solid #2a2a2a;
  border-radius: 4px;
  margin-top: 4px;
  min-width: 50px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  z-index: 1000;
}

.dropdown-item {
  width: 100%;
  padding: 10px 12px;
  background: none;
  border: none;
  color: #ccc;
  text-align: center;
  cursor: pointer;
  font-size: 12px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.dropdown-item:hover {
  background-color: #007bff;
  color: #fff;
}

/* 主内容区域 */
.main {
  margin-top: 70px;
  min-height: calc(100vh - 140px);
}

/* 页脚样式 */
.footer {
  background-color: #000;
  border-top: 1px solid #1a1a1a;
  padding: 20px 0;
  text-align: center;
  font-size: 14px;
  color: #666;
}
</style>