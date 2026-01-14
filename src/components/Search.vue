<template>
  <div class="search-container">
    <div class="search-input-wrapper">
      <input
        type="text"
        v-model="searchQuery"
        :placeholder="t('searchPlaceholder')"
        class="search-input"
        @input="handleSearch"
      />
      <button class="search-btn" @click="handleSearch">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
      </button>
    </div>
    
    <!-- 搜索结果面板 -->
    <div v-if="showResults && searchResults.length > 0" class="search-results">
      <div class="results-header">
        <h3>{{ t('searchResults') }} ({{ searchResults.length }})</h3>
        <button class="close-btn" @click="showResults = false">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>
      <div class="results-list">
        <a
          v-for="result in searchResults"
          :key="result.id"
          :href="result.url"
          class="result-item"
          @click="showResults = false"
        >
          <div class="result-title">{{ result.title }}</div>
          <div class="result-type">{{ result.type }}</div>
          <div class="result-desc">{{ result.description }}</div>
        </a>
      </div>
    </div>
    
    <!-- 无结果提示 -->
    <div v-else-if="showResults && searchQuery" class="no-results">
      <div class="results-header">
        <h3>{{ t('searchResults') }}</h3>
        <button class="close-btn" @click="showResults = false">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>
      <div class="no-results-content">
        <p>{{ t('noResults') }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useI18n } from '../utils/i18n'

const { t } = useI18n()

const searchQuery = ref('')
const showResults = ref(false)
const searchResults = ref([])

// 搜索数据
const searchData = [
  // 产品数据
  {
    id: 'product-1',
    title: 'S1 闭环步进一体机',
    type: '产品',
    description: '集成高精度编码器与矢量控制算法，彻底杜绝丢步现象',
    url: '/products'
  },
  {
    id: 'product-2',
    title: 'D1 开环驱动器',
    type: '产品',
    description: '采用先进的微步插补技术，即便是低细分下也能平滑运行',
    url: '/products'
  },
  {
    id: 'product-3',
    title: 'E1 系列步进电机',
    type: '产品',
    description: '采用高品质稀土永磁材料，具有高效率、低发热、高扭矩的特点',
    url: '/products'
  },
  
  // 技术规格数据
  {
    id: 'tech-1',
    title: 'S1 闭环步进一体机技术规格',
    type: '技术规格',
    description: '详细的 S1 闭环步进一体机技术参数',
    url: '/tech'
  },
  {
    id: 'tech-2',
    title: 'D1 开环驱动器技术规格',
    description: '详细的 D1 开环驱动器技术参数',
    type: '技术规格',
    url: '/tech'
  },
  {
    id: 'tech-3',
    title: 'E1 系列步进电机技术规格',
    description: '详细的 E1 系列步进电机技术参数',
    type: '技术规格',
    url: '/tech'
  },
  
  // 文档数据
  {
    id: 'doc-1',
    title: 'S1 闭环步进一体机用户手册',
    description: '详细介绍 S1 闭环步进一体机的安装、接线、参数设置和故障排除',
    type: '技术文档',
    url: '/docs'
  },
  {
    id: 'doc-2',
    title: 'D1 开环驱动器用户手册',
    description: '详细介绍 D1 开环驱动器的功能特点、参数设置和应用示例',
    type: '技术文档',
    url: '/docs'
  },
  {
    id: 'doc-3',
    title: 'RS485 通信协议手册',
    description: '详细介绍产品的 RS485 通信协议和命令集',
    type: '技术文档',
    url: '/docs'
  },
  {
    id: 'doc-4',
    title: 'CAN 总线通信协议手册',
    description: '详细介绍产品的 CAN 总线通信协议和帧格式',
    type: '技术文档',
    url: '/docs'
  },
  
  // 下载数据
  {
    id: 'download-1',
    title: 'S1 闭环步进一体机彩页',
    description: '精美的产品彩页，展示 S1 闭环步进一体机的外观、特点和应用领域',
    type: '客户资料',
    url: '/download'
  },
  {
    id: 'download-2',
    title: 'D1 开环驱动器彩页',
    description: '精美的产品彩页，展示 D1 开环驱动器的外观、特点和应用领域',
    type: '客户资料',
    url: '/download'
  },
  {
    id: 'download-3',
    title: '步进电机选型指南',
    description: '详细介绍如何根据应用需求选择合适的步进电机',
    type: '客户资料',
    url: '/download'
  },
  {
    id: 'download-4',
    title: '电机调试软件',
    description: '用于调试和监控我们的步进电机产品',
    type: '客户资料',
    url: '/download'
  }
]

// 监听搜索输入
watch(searchQuery, (newVal) => {
  if (newVal.trim()) {
    showResults.value = true
    performSearch(newVal)
  } else {
    showResults.value = false
    searchResults.value = []
  }
})

// 执行搜索
const performSearch = (query) => {
  const lowercaseQuery = query.toLowerCase()
  searchResults.value = searchData.filter(item => {
    return (
      item.title.toLowerCase().includes(lowercaseQuery) ||
      item.description.toLowerCase().includes(lowercaseQuery) ||
      item.type.toLowerCase().includes(lowercaseQuery)
    )
  })
}

// 处理搜索
const handleSearch = () => {
  if (searchQuery.value.trim()) {
    showResults.value = true
    performSearch(searchQuery.value)
  }
}
</script>

<style scoped>
/* 搜索容器 */
.search-container {
  position: relative;
  width: 300px;
}

/* 搜索输入框 */
.search-input-wrapper {
  display: flex;
  align-items: center;
  background-color: #1a1a1a;
  border: 1px solid #2a2a2a;
  border-radius: 6px;
  padding: 0 12px;
  transition: all 0.3s ease;
}

.search-input-wrapper:focus-within {
  border-color: #007bff;
  box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.2);
}

.search-input {
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  color: #fff;
  padding: 10px 0;
  font-size: 14px;
}

.search-input::placeholder {
  color: #666;
}

.search-btn {
  background: transparent;
  border: none;
  color: #666;
  cursor: pointer;
  padding: 8px;
  transition: color 0.3s ease;
}

.search-btn:hover {
  color: #007bff;
}

/* 搜索结果面板 */
.search-results, .no-results {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background-color: #1a1a1a;
  border: 1px solid #2a2a2a;
  border-radius: 6px;
  margin-top: 8px;
  z-index: 1000;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  max-height: 400px;
  overflow-y: auto;
}

/* 结果头部 */
.results-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  border-bottom: 1px solid #2a2a2a;
}

.results-header h3 {
  margin: 0;
  font-size: 16px;
  color: #fff;
}

.close-btn {
  background: transparent;
  border: none;
  color: #666;
  cursor: pointer;
  padding: 5px;
  transition: color 0.3s ease;
}

.close-btn:hover {
  color: #fff;
}

/* 结果列表 */
.results-list {
  padding: 10px 0;
}

.result-item {
  display: block;
  padding: 15px 20px;
  color: #ccc;
  text-decoration: none;
  transition: all 0.3s ease;
  border-bottom: 1px solid #2a2a2a;
}

.result-item:last-child {
  border-bottom: none;
}

.result-item:hover {
  background-color: #2a2a2a;
  color: #fff;
}

.result-title {
  font-weight: 600;
  color: #fff;
  margin-bottom: 5px;
}

.result-type {
  display: inline-block;
  background-color: #007bff;
  color: #fff;
  font-size: 10px;
  padding: 3px 8px;
  border-radius: 12px;
  margin-bottom: 8px;
}

.result-desc {
  font-size: 13px;
  color: #999;
  line-height: 1.4;
}

/* 无结果提示 */
.no-results-content {
  padding: 40px 20px;
  text-align: center;
  color: #666;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .search-container {
    width: 100%;
  }
}
</style>