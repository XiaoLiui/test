<template>
  <div class="download">
    <section class="download-header">
      <div class="container">
        <h1>{{ t('customer_materials') }}</h1>
        <p>{{ t('customer_materials_desc') }}</p>
      </div>
    </section>

    <section class="download-content">
      <div class="container">
        <!-- 下载分类 -->
        <div class="download-categories">
          <div class="category">
            <h2>{{ t('product_brochures') }}</h2>
            <div class="download-list">
              <div class="download-item">
                <div class="download-info">
                  <h3>S1 闭环步进一体机彩页</h3>
                  <p>{{ t('s1_brochure_desc') }}</p>
                  <span class="download-meta">PDF · 2.5MB · 2026-01-01</span>
                </div>
                <a href="#" class="btn">{{ t('download') }}</a>
              </div>
              <div class="download-item">
                <div class="download-info">
                  <h3>D1 开环驱动器彩页</h3>
                  <p>{{ t('d1_brochure_desc') }}</p>
                  <span class="download-meta">PDF · 2.2MB · 2026-01-01</span>
                </div>
                <a href="#" class="btn">{{ t('download') }}</a>
              </div>
              <div class="download-item">
                <div class="download-info">
                  <h3>E1 步进电机彩页</h3>
                  <p>{{ t('e1_brochure_desc') }}</p>
                  <span class="download-meta">PDF · 1.8MB · 2026-01-01</span>
                </div>
                <a href="#" class="btn">{{ t('download') }}</a>
              </div>
            </div>
          </div>

          <div class="category">
            <h2>{{ t('selection_guides') }}</h2>
            <div class="download-list">
              <div class="download-item">
                <div class="download-info">
                  <h3>{{ t('stepper_motor_selection_guide') }}</h3>
                  <p>{{ t('stepper_motor_selection_guide_desc') }}</p>
                  <span class="download-meta">PDF · 5.8MB · 2026-01-01</span>
                </div>
                <a href="#" class="btn">{{ t('download') }}</a>
              </div>
              <div class="download-item">
                <div class="download-info">
                  <h3>{{ t('driver_selection_guide') }}</h3>
                  <p>{{ t('driver_selection_guide_desc') }}</p>
                  <span class="download-meta">PDF · 4.5MB · 2026-01-01</span>
                </div>
                <a href="#" class="btn">{{ t('download') }}</a>
              </div>
            </div>
          </div>

          <div class="category">
            <h2>{{ t('case_studies') }}</h2>
            <div class="download-list">
              <div class="download-item">
                <div class="download-info">
                  <h3>3D 打印机应用案例</h3>
                  <p>{{ t('3d_printer_case_desc') }}</p>
                  <span class="download-meta">PDF · 8.2MB · 2026-01-01</span>
                </div>
                <a href="#" class="btn">{{ t('download') }}</a>
              </div>
              <div class="download-item">
                <div class="download-info">
                  <h3>CNC 加工中心应用案例</h3>
                  <p>{{ t('cnc_case_desc') }}</p>
                  <span class="download-meta">PDF · 9.5MB · 2026-01-01</span>
                </div>
                <a href="#" class="btn">{{ t('download') }}</a>
              </div>
              <div class="download-item">
                <div class="download-info">
                  <h3>自动化生产线应用案例</h3>
                  <p>{{ t('automation_case_desc') }}</p>
                  <span class="download-meta">PDF · 10.8MB · 2026-01-01</span>
                </div>
                <a href="#" class="btn">{{ t('download') }}</a>
              </div>
            </div>
          </div>

          <div class="category">
            <h2>{{ t('software_tools') }}</h2>
            <div class="download-list">
              <div class="download-item">
                <div class="download-info">
                  <h3>电机调试软件</h3>
                  <p>{{ t('motor_debug_software_desc') }}</p>
                  <span class="download-meta">EXE · 35.2MB · 2026-01-01</span>
                </div>
                <a href="#" class="btn">{{ t('download') }}</a>
              </div>
              <div class="download-item">
                <div class="download-info">
                  <h3>CAD 模型库</h3>
                  <p>{{ t('cad_models_desc') }}</p>
                  <span class="download-meta">ZIP · 58.5MB · 2026-01-01</span>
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
.download-header {
  padding: 80px 0 40px;
  background-color: #000;
  text-align: center;
}

.download-header h1 {
  margin-bottom: 16px;
}

.download-header p {
  font-size: 18px;
  color: #ccc;
}

.download-content {
  padding: 40px 0 80px;
  background-color: #0a0a0a;
}

/* 下载分类样式 */
.download-categories {
  display: flex;
  flex-direction: column;
  gap: 60px;
}

.category h2 {
  margin-bottom: 30px;
  color: #fff;
  font-size: 28px;
}

/* 下载列表样式 */
.download-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.download-item {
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

.download-item:hover {
  border-color: #007bff;
  transform: translateX(5px);
}

.download-info h3 {
  margin-bottom: 8px;
  color: #fff;
  font-size: 18px;
}

.download-info p {
  margin-bottom: 8px;
  font-size: 14px;
  color: #ccc;
}

.download-meta {
  display: inline-block;
  font-size: 12px;
  color: #666;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .download-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }
  
  .download-info h3 {
    font-size: 16px;
  }
  
  .category h2 {
    font-size: 24px;
  }
}
</style>