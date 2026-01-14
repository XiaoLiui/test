// 多语言管理工具类
class I18n {
  constructor() {
    // 默认语言
    this.defaultLang = 'zh'
    // 当前语言
    this.currentLang = localStorage.getItem('lang') || this.defaultLang
    // 语言包
    this.messages = {}
    // 监听语言变化的回调函数列表
    this.listeners = []
  }

  // 添加语言包
  addMessages(lang, messages) {
    this.messages[lang] = {
      ...this.messages[lang],
      ...messages
    }
  }

  // 获取当前语言
  getLang() {
    return this.currentLang
  }

  // 设置语言
  setLang(lang) {
    if (this.currentLang !== lang && this.messages[lang]) {
      this.currentLang = lang
      localStorage.setItem('lang', lang)
      // 通知所有监听器语言已变化
      this.notifyListeners()
    }
  }

  // 切换语言
  toggleLang() {
    const lang = this.currentLang === 'zh' ? 'en' : 'zh'
    this.setLang(lang)
  }

  // 翻译文本
  t(key, params = {}) {
    const messages = this.messages[this.currentLang] || this.messages[this.defaultLang] || {}
    let text = messages[key] || key
    
    // 替换参数
    Object.keys(params).forEach(param => {
      text = text.replace(new RegExp(`{${param}}`, 'g'), params[param])
    })
    
    return text
  }

  // 添加语言变化监听器
  onLangChange(callback) {
    this.listeners.push(callback)
    // 返回移除监听器的函数
    return () => {
      this.listeners = this.listeners.filter(listener => listener !== callback)
    }
  }

  // 通知所有监听器语言已变化
  notifyListeners() {
    this.listeners.forEach(callback => callback(this.currentLang))
  }
}

// 创建单例实例
const i18n = new I18n()

// 导出Vue组合式函数
export function useI18n() {
  return {
    t: (key, params) => i18n.t(key, params),
    getLang: () => i18n.getLang(),
    setLang: (lang) => i18n.setLang(lang),
    toggleLang: () => i18n.toggleLang()
  }
}

export default i18n