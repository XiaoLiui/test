<template>
  <div class="home">
    <!-- 英雄区域 -->
    <section class="hero">
      <div class="container">
        <div class="hero-content">
          <h1>{{ t('hero_title') }}</h1>
          <p>{{ t('hero_subtitle') }}</p>
          <router-link to="/products" class="btn">{{ t('hero_btn') }}</router-link>
        </div>
      </div>
    </section>

    <!-- 产品展示区域 -->
    <section class="products-preview">
      <div class="container">
        <h2>{{ t('products_title') }}</h2>
        <div class="products-grid">
          <div class="product-card">
            <div class="product-badge">{{ t('s1_badge') }}</div>
            <h3>{{ t('s1_title') }}</h3>
            <p>{{ t('s1_desc') }}</p>
            <div class="img-placeholder">{{ t('s1_placeholder') }}</div>
            <ul>
              <li>{{ t('s1_advantage1') }}</li>
              <li>{{ t('s1_advantage2') }}</li>
            </ul>
            <router-link to="/products" class="btn">{{ t('hero_btn') }}</router-link>
          </div>

          <div class="product-card">
            <div class="product-badge">{{ t('d1_badge') }}</div>
            <h3>{{ t('d1_title') }}</h3>
            <p>{{ t('d1_desc') }}</p>
            <div class="img-placeholder">{{ t('d1_placeholder') }}</div>
            <ul>
              <li>{{ t('d1_advantage1') }}</li>
              <li>{{ t('d1_advantage2') }}</li>
            </ul>
            <router-link to="/products" class="btn">{{ t('hero_btn') }}</router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- 关于我们区域 -->
    <section class="about">
      <div class="container">
        <div class="about-content">
          <div class="about-text">
            <h2>{{ t('about_title') }}</h2>
            <p>{{ t('about_subtitle') }}</p>
            <p>{{ t('about_content') }}</p>
          </div>
          <div class="about-image">
            <div class="img-placeholder with-play">
              <div class="play-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="white" stroke="#007bff" stroke-width="3">
                  <circle cx="12" cy="12" r="10" fill="#007bff"></circle>
                  <polygon points="9.5,8 15.5,12 9.5,16" fill="white"></polygon>
                </svg>
              </div>
              [高创公司大楼图片]
            </div>
          </div>
        </div>
        
        <!-- 公司数据统计 -->
        <div class="company-stats">
          <div class="stat-item">
            <div class="stat-number">38年</div>
            <div class="stat-label">{{ t('stat_exp') }}</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">140人</div>
            <div class="stat-label">{{ t('stat_team') }}</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">10000家</div>
            <div class="stat-label">{{ t('stat_clients') }}</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">200+项</div>
            <div class="stat-label">{{ t('stat_patents') }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- 解决方案区域 -->
    <section class="solutions">
      <div class="container">
        <div class="solutions-header">
          <h2>{{ t('solutions_title') }}</h2>
          <button class="view-more-btn">{{ t('solutions_view_more') }}</button>
        </div>
        
        <!-- 解决方案网格 -->
        <div class="solutions-grid">
          <!-- 半导体行业应用 -->
          <div class="solution-card">
            <div class="solution-image">
              [半导体行业应用图片]
            </div>
            <div class="solution-info">
              <h3>{{ t('solution_semiconductor') }}</h3>
              <p>{{ t('solution_semiconductor_desc') }}</p>
              <a href="#" class="view-detail">{{ t('solution_view_detail') }}</a>
            </div>
          </div>
          
          <!-- 锂电行业应用 -->
          <div class="solution-card">
            <div class="solution-image">
              [锂电行业应用图片]
            </div>
            <div class="solution-info">
              <h3>{{ t('solution_lithium') }}</h3>
              <p>{{ t('solution_lithium_desc') }}</p>
            </div>
          </div>
          
          <!-- 光伏行业应用 -->
          <div class="solution-card">
            <div class="solution-image">
              [光伏行业应用图片]
            </div>
            <div class="solution-info">
              <h3>{{ t('solution_pv') }}</h3>
              <p>{{ t('solution_pv_desc') }}</p>
            </div>
          </div>
          
          <!-- 激光行业应用 -->
          <div class="solution-card">
            <div class="solution-image">
              [激光行业应用图片]
            </div>
            <div class="solution-info">
              <h3>{{ t('solution_laser') }}</h3>
              <p>{{ t('solution_laser_desc') }}</p>
            </div>
          </div>
          
          <!-- 其他行业应用 -->
          <div class="solution-card">
            <div class="solution-image">
              [其他行业应用图片1]
            </div>
            <div class="solution-info">
              <h3>{{ t('solution_robot') }}</h3>
              <p>{{ t('solution_robot_desc') }}</p>
            </div>
          </div>
          
          <div class="solution-card">
            <div class="solution-image">
              [其他行业应用图片2]
            </div>
            <div class="solution-info">
              <h3>{{ t('solution_cnc') }}</h3>
              <p>{{ t('solution_cnc_desc') }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import i18n from '../locales'

// 当前语言 - 用于触发响应式更新
const currentLang = ref(i18n.getLang())

// 翻译函数 - 直接在函数中使用currentLang确保响应式
const t = (key, params) => {
  // 通过访问currentLang.value确保函数依赖于响应式变量
  // 这样当currentLang变化时，Vue会重新渲染使用t函数的组件
  const lang = currentLang.value
  return i18n.t(key, params)
}

// 监听语言变化 - 更新响应式变量触发重新渲染
onMounted(() => {
  i18n.onLangChange((lang) => {
    currentLang.value = lang
  })
})
</script>

<style scoped>
/* 英雄区域样式 */
.hero {
  background-color: #000;
  padding: 120px 0;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.hero::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: radial-gradient(circle at center, rgba(0, 123, 255, 0.1) 0%, transparent 70%);
  z-index: 0;
}

.hero-content {
  position: relative;
  z-index: 1;
  max-width: 800px;
  margin: 0 auto;
}

.hero h1 {
  font-size: 56px;
  margin-bottom: 20px;
  color: #fff;
}

.hero p {
  font-size: 18px;
  margin-bottom: 30px;
  color: #ccc;
}

/* 产品预览区域 */
.products-preview {
  padding: 80px 0;
  background-color: #0a0a0a;
}

.products-preview h2 {
  text-align: center;
  margin-bottom: 40px;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 30px;
}

.product-badge {
  display: inline-block;
  background-color: #007bff;
  color: #fff;
  padding: 5px 15px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  margin-bottom: 15px;
}

/* 关于我们区域 */
.about {
  padding: 80px 0;
  background-color: #000;
  color: #fff;
}

.about h2 {
  text-align: left;
  margin-bottom: 20px;
  color: #fff;
  font-size: 32px;
}

.about-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
  margin-bottom: 60px;
}

.about-text p {
  margin-bottom: 20px;
  font-size: 16px;
  color: #ccc;
  line-height: 1.8;
}

/* 图片占位符样式 */
.img-placeholder {
  width: 100%;
  height: 300px;
  background-color: #1a1a1a;
  border-radius: 8px;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #666;
  font-size: 14px;
  margin: 20px 0;
  border: 1px solid #2a2a2a;
}

/* 带有播放按钮的图片 */
.img-placeholder.with-play {
  position: relative;
  overflow: hidden;
}

.play-icon {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  cursor: pointer;
  transition: transform 0.3s ease;
}

.play-icon:hover {
  transform: translate(-50%, -50%) scale(1.1);
}

/* 公司数据统计 */
.company-stats {
  display: flex;
  justify-content: space-between;
  gap: 30px;
  margin-top: 60px;
  padding-top: 40px;
  border-top: 1px solid #2a2a2a;
}

.stat-item {
  text-align: center;
  flex: 1;
  background: none;
  border: none;
  padding: 0;
}

.stat-number {
  font-size: 48px;
  font-weight: bold;
  color: #00a859;
  margin-bottom: 10px;
}

.stat-label {
  font-size: 16px;
  color: #999;
}

/* 解决方案区域 */
.solutions {
  padding: 80px 0;
  background-color: #0a0a0a;
  color: #fff;
}

.solutions-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 50px;
}

.solutions-header h2 {
  color: #fff;
  font-size: 32px;
  margin-bottom: 0;
}

.view-more-btn {
  padding: 12px 24px;
  background: linear-gradient(135deg, #007bff 0%, #6610f2 100%);
  border: none;
  color: #fff;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  z-index: 1;
}

.view-more-btn::before {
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

.view-more-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 123, 255, 0.4);
}

.view-more-btn:hover::before {
  opacity: 1;
}

.view-more-btn:active {
  transform: translateY(0);
  box-shadow: 0 4px 12px rgba(0, 123, 255, 0.3);
}

/* 解决方案网格 */
.solutions-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(380px, 1fr));
  gap: 30px;
}

/* 解决方案卡片 */
.solution-card {
  background-color: #1a1a1a;
  border: 1px solid #2a2a2a;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.solution-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 24px rgba(0, 123, 255, 0.3);
  border-color: #007bff;
}

/* 解决方案图片 */
.solution-image {
  width: 100%;
  height: 200px;
  background-color: #2a2a2a;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #666;
  font-size: 14px;
}

/* 解决方案信息 */
.solution-info {
  padding: 25px;
}

.solution-info h3 {
  color: #fff;
  font-size: 20px;
  margin-bottom: 15px;
}

.solution-info p {
  color: #ccc;
  font-size: 14px;
  line-height: 1.6;
  margin-bottom: 20px;
}

/* 查看详情链接 */
.view-detail {
  color: #007bff;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  transition: color 0.3s ease;
}

.view-detail:hover {
  color: #6610f2;
  text-decoration: underline;
}

/* 响应式设计 */
@media (max-width: 992px) {
  .products-grid {
    grid-template-columns: 1fr;
  }
  
  .about-content {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  
  .solutions-grid {
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  }
}

@media (max-width: 768px) {
  .hero h1 {
    font-size: 36px;
  }
  
  .hero p {
    font-size: 16px;
  }
  
  .company-stats {
    flex-direction: column;
    gap: 40px;
  }
  
  .solutions-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 20px;
  }
  
  .solutions-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 576px) {
  .about h2,
  .solutions-header h2 {
    font-size: 24px;
  }
  
  .stat-number {
    font-size: 36px;
  }
  
  .img-placeholder {
    height: 200px;
  }
  
  .solution-image {
    height: 150px;
  }
}
</style>