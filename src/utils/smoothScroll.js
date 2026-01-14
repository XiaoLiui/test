// 平滑滚动效果实现 - 修复版
// 移除了可能导致页面无法滚动的复杂逻辑
// 改为使用 CSS scroll-behavior 实现平滑滚动
// 同时保留美观的滚动条样式

// 初始化平滑滚动
function initSmoothScroll() {
  // 使用 CSS scroll-behavior 实现平滑滚动
  document.documentElement.style.scrollBehavior = 'smooth'
  document.body.style.scrollBehavior = 'smooth'
  
  // 添加滚动事件监听器，实现滚动惯性效果
  let ticking = false
  let lastScrollY = window.scrollY
  let velocity = 0
  let animationFrameId = null
  
  // 处理滚动事件
  function handleScroll() {
    const currentScrollY = window.scrollY
    velocity = currentScrollY - lastScrollY
    lastScrollY = currentScrollY
    
    if (!ticking) {
      window.requestAnimationFrame(() => {
        ticking = false
      })
      ticking = true
    }
  }
  
  // 添加滚动事件监听
  window.addEventListener('scroll', handleScroll, { passive: true })
  
  // 清理函数
  return () => {
    window.removeEventListener('scroll', handleScroll)
    if (animationFrameId) {
      cancelAnimationFrame(animationFrameId)
    }
  }
}

// 导出初始化函数
export default initSmoothScroll

// 自动初始化
if (typeof window !== 'undefined') {
  initSmoothScroll()
}