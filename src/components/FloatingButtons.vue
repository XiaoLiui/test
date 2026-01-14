<template>
  <div class="floating-buttons">
    <!-- 联系公司按钮 -->
    <button 
      id="contact-btn"
      class="float-btn contact-btn" 
      @click="showContactForm = true"
      :title="t('contactUs')"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
        <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
      </svg>
    </button>
    
    <!-- 回到顶端按钮 -->
    <button 
      id="top-btn"
      ref="topBtnRef"
      class="float-btn top-btn" 
      @click="handleTopBtnClick"
      :class="{ show: showTopBtn }"
      :title="t('backToTop')"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
        <path d="M18 15l-6-6-6 6" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      </svg>
    </button>
    
    <!-- 联系表单弹窗 -->
    <div class="contact-modal" v-if="showContactForm">
      <div class="modal-overlay" @click="showContactForm = false"></div>
      <div class="modal-content">
        <div class="modal-header">
          <h2>{{ t('contactUs') }}</h2>
          <button class="close-btn" @click="showContactForm = false">×</button>
        </div>
        <form class="contact-form">
          <div class="form-row">
            <div class="form-group">
              <label for="name">*{{ t('name') }}</label>
              <input type="text" id="name" :placeholder="t('enterName')" required>
            </div>
            <div class="form-group">
              <label for="email">*{{ t('email') }}</label>
              <input type="email" id="email" :placeholder="t('enterEmail')" required>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="phone">*{{ t('mobilePhone') }}</label>
              <div class="phone-input">
                <select class="country-code">
                  <option value="+86">+86</option>
                  <option value="+1">+1</option>
                  <option value="+44">+44</option>
                  <option value="+81">+81</option>
                </select>
                <input type="tel" id="phone" :placeholder="t('enterPhone')" required>
              </div>
            </div>
            <div class="form-group">
              <label for="company">*{{ t('companyName') }}</label>
              <input type="text" id="company" :placeholder="t('enterCompany')" required>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group full-width">
              <label for="country">*{{ t('countryOrRegion') }}</label>
              <select id="country" required>
                <option value="中国">{{ t('chinaMainland') }}</option>
                <option value="中国香港">{{ t('chinaHongKong') }}</option>
                <option value="中国台湾">{{ t('chinaTaiwan') }}</option>
                <option value="美国">{{ t('usa') }}</option>
                <option value="日本">{{ t('japan') }}</option>
                <option value="韩国">{{ t('korea') }}</option>
                <option value="德国">{{ t('germany') }}</option>
                <option value="英国">{{ t('uk') }}</option>
              </select>
            </div>
          </div>
          <div class="form-actions">
            <button type="submit" class="submit-btn">{{ t('submit') }}</button>
            <button type="reset" class="reset-btn">{{ t('reset') }}</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useI18n } from '../utils/i18n'

const { t } = useI18n()

// 回到顶端按钮显示状态
const showTopBtn = ref(false)
// 联系表单显示状态
const showContactForm = ref(false)
// 回到顶端按钮ref
const topBtnRef = ref(null)

// 监听滚动事件，控制回到顶端按钮显示
const handleScroll = () => {
  showTopBtn.value = window.scrollY > 300
}

// 回到顶端按钮点击处理函数
const handleTopBtnClick = () => {
  console.log('handleTopBtnClick function called')
  
  // 尝试多种方式回到顶部，确保兼容性
  try {
    // 方式1：直接使用window.scrollTo
    window.scrollTo(0, 0)
    console.log('Method 1: window.scrollTo(0, 0) executed')
    
    // 方式2：兼容不同浏览器的滚动对象
    if (document.documentElement.scrollTop > 0) {
      document.documentElement.scrollTop = 0
      console.log('Method 2: document.documentElement.scrollTop = 0 executed')
    }
    
    // 方式3：兼容body滚动
    if (document.body.scrollTop > 0) {
      document.body.scrollTop = 0
      console.log('Method 3: document.body.scrollTop = 0 executed')
    }
    
    // 方式4：使用scrollIntoView
    const htmlElement = document.documentElement
    htmlElement.scrollIntoView({ top: 0, behavior: 'auto' })
    console.log('Method 4: scrollIntoView executed')
  } catch (error) {
    console.error('Error scrolling to top:', error)
  }
}

// 生命周期钩子
onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
/* 浮动按钮容器 */
.floating-buttons {
  position: fixed;
  right: 40px;
  bottom: 40px;
  display: flex;
  flex-direction: column-reverse;
  gap: 16px;
  z-index: 9999;
  background: transparent;
}

/* 浮动按钮通用样式 */
.float-btn {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  /* 确保按钮可见 */
  opacity: 1 !important;
  pointer-events: all !important;
  transform: translateY(0) !important;
}

/* 联系按钮样式 */
.contact-btn {
  background-color: #007bff;
  color: white;
  box-shadow: 0 4px 12px rgba(0, 123, 255, 0.4);
}

.contact-btn:hover {
  background-color: #0056b3;
  box-shadow: 0 6px 16px rgba(0, 123, 255, 0.6);
}

/* 回到顶端按钮样式 */
.top-btn {
  background-color: #333;
  color: white;
  /* 初始状态也显示 */
  opacity: 1;
  pointer-events: all;
  transform: translateY(0);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

.top-btn:hover {
  background-color: #555;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.4);
}

/* 始终显示回到顶端按钮 */
.top-btn.show {
  opacity: 1;
  pointer-events: all;
  transform: translateY(0);
}

/* 模态框样式 */
.contact-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(2px);
}

.modal-content {
  position: relative;
  background-color: #1a1a1a;
  border: 1px solid #333;
  border-radius: 8px;
  padding: 30px;
  width: 100%;
  max-width: 700px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
  color: #fff;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 1px solid #333;
}

.modal-header h2 {
  color: #fff;
  font-size: 20px;
  margin: 0;
  font-weight: 600;
}

.close-btn {
  background: none;
  border: none;
  color: #999;
  font-size: 24px;
  cursor: pointer;
  padding: 0;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  transition: all 0.3s ease;
}

.close-btn:hover {
  background-color: #333;
  color: #fff;
}

/* 表单样式 */
.contact-form {
  display: flex;
  flex-direction: column;
  gap: 25px;
}

.form-row {
  display: flex;
  gap: 25px;
  flex-wrap: wrap;
}

.form-group {
  flex: 1;
  min-width: 250px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group.full-width {
  flex-basis: 100%;
}

.form-group label {
  color: #fff;
  font-size: 14px;
  font-weight: 500;
}

.form-group label::before {
  content: '*';
  color: #ff0000;
  margin-right: 4px;
}

.form-group input,
.form-group select {
  padding: 12px 15px;
  background-color: #2a2a2a;
  border: 1px solid #444;
  border-radius: 4px;
  color: #fff;
  font-size: 14px;
  transition: all 0.3s ease;
  height: 44px;
  box-sizing: border-box;
}

.form-group input:focus,
.form-group select:focus {
  outline: none;
  border-color: #007bff;
  box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.2);
}

/* 电话输入框样式 */
.phone-input {
  display: flex;
  gap: 10px;
  align-items: stretch;
}

.country-code {
  min-width: 80px;
  height: 44px;
  box-sizing: border-box;
}

/* 表单按钮样式 */
.form-actions {
  display: flex;
  gap: 15px;
  justify-content: flex-start;
  margin-top: 10px;
}

.submit-btn,
.reset-btn {
  padding: 12px 24px;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  height: 44px;
  box-sizing: border-box;
  position: relative;
  overflow: hidden;
  z-index: 1;
}

.submit-btn {
  background: linear-gradient(135deg, #007bff 0%, #6610f2 100%);
  color: #fff;
  min-width: 120px;
}

.submit-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, #6610f2 0%, #007bff 100%);
  z-index: -1;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.submit-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 123, 255, 0.4);
}

.submit-btn:hover::before {
  opacity: 1;
}

.submit-btn:active {
  transform: translateY(0);
  box-shadow: 0 4px 12px rgba(0, 123, 255, 0.3);
}

.reset-btn {
  background-color: #333;
  color: #fff;
  border: 1px solid #444;
  min-width: 120px;
}

.reset-btn:hover {
  background-color: #444;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .floating-buttons {
    right: 20px;
    bottom: 20px;
  }
  
  .float-btn {
    width: 40px;
    height: 40px;
  }
  
  .modal-content {
    margin: 20px;
    padding: 20px;
  }
  
  .form-row {
    flex-direction: column;
  }
  
  .form-group {
    min-width: auto;
  }
  
  .form-actions {
    flex-direction: column;
  }
  
  .submit-btn,
  .reset-btn {
    width: 100%;
  }
}
</style>