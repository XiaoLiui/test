<template>
  <div class="docs">
    <section class="docs-header">
      <div class="container">
        <h1>{{ t('tech_docs') }}</h1>
        <p>{{ t('tech_docs_desc') }}</p>
      </div>
    </section>

    <section class="docs-content">
      <div class="container">
        <!-- 文档分类 -->
        <div class="docs-categories">
          <div class="category">
            <h2>{{ t('product_manuals') }}</h2>
            <div class="doc-list">
              <div class="doc-item">
                <div class="doc-info">
                  <h3>S1 闭环步进一体机用户手册</h3>
                  <p>{{ t('s1_manual_desc') }}</p>
                  <span class="doc-meta">PDF · 15.2MB · 2026-01-01</span>
                </div>
                <a href="#" class="btn">{{ t('download') }}</a>
              </div>
              <div class="doc-item">
                <div class="doc-info">
                  <h3>D1 开环驱动器用户手册</h3>
                  <p>{{ t('d1_manual_desc') }}</p>
                  <span class="doc-meta">PDF · 12.8MB · 2026-01-01</span>
                </div>
                <a href="#" class="btn">{{ t('download') }}</a>
              </div>
              <div class="doc-item">
                <div class="doc-info">
                  <h3>E1 步进电机选型指南</h3>
                  <p>{{ t('e1_selection_guide_desc') }}</p>
                  <span class="doc-meta">PDF · 8.5MB · 2026-01-01</span>
                </div>
                <a href="#" class="btn">{{ t('download') }}</a>
              </div>
            </div>
          </div>

          <div class="category">
            <h2>{{ t('programming_guides') }}</h2>
            <div class="doc-list">
              <div class="doc-item">
                <div class="doc-info">
                  <h3>RS485 通信协议手册</h3>
                  <p>{{ t('rs485_protocol_desc') }}</p>
                  <span class="doc-meta">PDF · 5.6MB · 2026-01-01</span>
                </div>
                <a href="#" class="btn">{{ t('download') }}</a>
              </div>
              <div class="doc-item">
                <div class="doc-info">
                  <h3>CAN 总线通信协议手册</h3>
                  <p>{{ t('can_protocol_desc') }}</p>
                  <span class="doc-meta">PDF · 6.3MB · 2026-01-01</span>
                </div>
                <a href="#" class="btn">{{ t('download') }}</a>
              </div>
              <div class="doc-item">
                <div class="doc-info">
                  <h3>SDK 开发指南</h3>
                  <p>{{ t('sdk_guide_desc') }}</p>
                  <span class="doc-meta">ZIP · 25.8MB · 2026-01-01</span>
                </div>
                <a href="#" class="btn">{{ t('download') }}</a>
              </div>
            </div>
          </div>

          <div class="category">
            <h2>{{ t('application_cases') }}</h2>
            <div class="doc-list">
              <div class="doc-item">
                <div class="doc-info">
                  <h3>3D 打印机应用方案</h3>
                  <p>{{ t('3d_printer_solution_desc') }}</p>
                  <span class="doc-meta">PDF · 10.2MB · 2026-01-01</span>
                </div>
                <a href="#" class="btn">{{ t('download') }}</a>
              </div>
              <div class="doc-item">
                <div class="doc-info">
                  <h3>CNC 加工中心应用方案</h3>
                  <p>{{ t('cnc_solution_desc') }}</p>
                  <span class="doc-meta">PDF · 12.5MB · 2026-01-01</span>
                </div>
                <a href="#" class="btn">{{ t('download') }}</a>
              </div>
              <div class="doc-item">
                <div class="doc-info">
                  <h3>自动化生产线应用方案</h3>
                  <p>{{ t('automation_solution_desc') }}</p>
                  <span class="doc-meta">PDF · 15.8MB · 2026-01-01</span>
                </div>
                <a href="#" class="btn">{{ t('download') }}</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { useI18n } from '../utils/i18n'

const { t } = useI18n()
</script>

<style scoped>
.docs-header {
  padding: 80px 0 40px;
  background-color: #000;
  text-align: center;
}

.docs-header h1 {
  margin-bottom: 16px;
}

.docs-header p {
  font-size: 18px;
  color: #ccc;
}

.docs-content {
  padding: 40px 0 80px;
  background-color: #0a0a0a;
}

/* 文档分类样式 */
.docs-categories {
  display: flex;
  flex-direction: column;
  gap: 60px;
}

.category h2 {
  margin-bottom: 30px;
  color: #fff;
  font-size: 28px;
}

/* 文档列表样式 */
.doc-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.doc-item {
  background-color: #1a1a1a;
  padding: 25px;
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  border: 1px solid #2a2a2a;
  transition: all 0.3s ease;
}

.doc-item:hover {
  border-color: #007bff;
  transform: translateX(5px);
}

.doc-info h3 {
  margin-bottom: 8px;
  color: #fff;
  font-size: 18px;
}

.doc-info p {
  margin-bottom: 8px;
  font-size: 14px;
  color: #ccc;
}

.doc-meta {
  display: inline-block;
  font-size: 12px;
  color: #666;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .doc-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }
  
  .doc-info h3 {
    font-size: 16px;
  }
  
  .category h2 {
    font-size: 24px;
  }
}
</style>