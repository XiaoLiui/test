<template>
  <div class="products">
    <section class="products-header">
      <div class="container">
        <h1>{{ t('products_center') }}</h1>
        <p>{{ t('products_description') }}</p>
      </div>
    </section>

    <section class="products-list">
      <div class="container">
        <!-- S1 闭环步进一体机 -->
        <div class="product-detail">
          <div class="product-header">
            <div class="product-badge">{{ t('s1_badge') }}</div>
            <h2>S1 闭环步进一体机</h2>
          </div>
          <div class="product-content">
            <div class="product-image">
              <div class="img-placeholder">[S1 闭环步进一体机 产品图]</div>
            </div>
            <div class="product-info">
              <h3>{{ t('product_overview') }}</h3>
              <p>{{ t('s1_overview') }}</p>
              
              <h3>{{ t('core_advantages') }}</h3>
              <ul>
                <li>{{ t('s1_advantage1') }}</li>
                <li>{{ t('s1_advantage2') }}</li>
                <li>{{ t('s1_advantage3') }}</li>
                <li>{{ t('s1_advantage4') }}</li>
                <li>{{ t('s1_advantage5') }}</li>
              </ul>
              
              <h3>{{ t('application_fields') }}</h3>
              <p>{{ t('s1_applications') }}</p>
              
              <router-link to="/tech" class="btn">{{ t('view_tech_specs') }}</router-link>
            </div>
          </div>
        </div>

        <hr class="divider">

        <!-- D1 开环驱动器 -->
        <div class="product-detail">
          <div class="product-header">
            <div class="product-badge">{{ t('d1_badge') }}</div>
            <h2>D1 开环驱动器</h2>
          </div>
          <div class="product-content">
            <div class="product-image">
              <div class="img-placeholder">[D1 开环驱动器 产品图]</div>
            </div>
            <div class="product-info">
              <h3>{{ t('product_overview') }}</h3>
              <p>{{ t('d1_overview') }}</p>
              
              <h3>{{ t('core_advantages') }}</h3>
              <ul>
                <li>{{ t('d1_advantage1') }}</li>
                <li>{{ t('d1_advantage2') }}</li>
                <li>{{ t('d1_advantage3') }}</li>
                <li>{{ t('d1_advantage4') }}</li>
                <li>{{ t('d1_advantage5') }}</li>
              </ul>
              
              <h3>{{ t('application_fields') }}</h3>
              <p>{{ t('d1_applications') }}</p>
              
              <router-link to="/tech" class="btn">{{ t('view_tech_specs') }}</router-link>
            </div>
          </div>
        </div>

        <hr class="divider">

        <!-- E1 步进电机 -->
        <div class="product-detail">
          <div class="product-header">
            <div class="product-badge">{{ t('e1_badge') }}</div>
            <h2>E1 系列步进电机</h2>
          </div>
          <div class="product-content">
            <div class="product-image">
              <div class="img-placeholder">[E1 步进电机 产品图]</div>
            </div>
            <div class="product-info">
              <h3>{{ t('product_overview') }}</h3>
              <p>{{ t('e1_overview') }}</p>
              
              <h3>{{ t('core_advantages') }}</h3>
              <ul>
                <li>{{ t('e1_advantage1') }}</li>
                <li>{{ t('e1_advantage2') }}</li>
                <li>{{ t('e1_advantage3') }}</li>
                <li>{{ t('e1_advantage4') }}</li>
                <li>{{ t('e1_advantage5') }}</li>
              </ul>
              
              <h3>{{ t('application_fields') }}</h3>
              <p>{{ t('e1_applications') }}</p>
              
              <router-link to="/tech" class="btn">{{ t('view_tech_specs') }}</router-link>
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
.products-header {
  padding: 80px 0 40px;
  background-color: #000;
  text-align: center;
}

.products-header h1 {
  margin-bottom: 16px;
}

.products-header p {
  font-size: 18px;
  color: #ccc;
}

.products-list {
  padding: 40px 0 80px;
  background-color: #0a0a0a;
}

.product-detail {
  margin-bottom: 60px;
}

.product-header {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 30px;
}

.product-header h2 {
  margin-bottom: 0;
}

.product-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: start;
}

.product-image {
  background-color: #1a1a1a;
  padding: 20px;
  border-radius: 8px;
}

.product-info h3 {
  margin-top: 30px;
  margin-bottom: 15px;
  color: #fff;
}

.product-info ul {
  margin-bottom: 20px;
}

.product-info li {
  margin-bottom: 10px;
}

.divider {
  border: none;
  border-top: 1px solid #2a2a2a;
  margin: 60px 0;
}

/* 响应式设计 */
@media (max-width: 992px) {
  .product-content {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .product-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  
  .products-header h1 {
    font-size: 36px;
  }
}
</style>