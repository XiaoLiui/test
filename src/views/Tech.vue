<template>
  <div class="tech">
    <section class="tech-header">
      <div class="container">
        <h1>{{ t('tech_specs') }}</h1>
        <p>{{ t('tech_specs_desc') }}</p>
      </div>
    </section>

    <section class="tech-content">
      <div class="container">
        <!-- 技术规格导航 -->
        <div class="tech-tabs">
          <button 
            v-for="tab in tabs" 
            :key="tab.id"
            :class="['tab-btn', { active: activeTab === tab.id }]"
            @click="activeTab = tab.id"
          >
            {{ tab.name }}
          </button>
        </div>

        <!-- 技术规格内容 -->
        <div class="tech-details">
          <!-- S1 闭环步进一体机规格 -->
          <div v-if="activeTab === 's1'" class="spec-section">
            <h2>S1 闭环步进一体机</h2>
            <table class="spec-table">
              <thead>
                <tr>
                  <th>{{ t('parameter') }}</th>
                  <th>{{ t('specification') }}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{{ t('motor_type') }}</td>
                  <td>{{ t('hybrid_stepper_motor') }}</td>
                </tr>
                <tr>
                  <td>{{ t('encoder_resolution') }}</td>
                  <td>2500 线 (10000 脉冲/转)</td>
                </tr>
                <tr>
                  <td>{{ t('supply_voltage') }}</td>
                  <td>DC24-80V</td>
                </tr>
                <tr>
                  <td>{{ t('motor_phase_current') }}</td>
                  <td>1.0-5.0A 可调</td>
                </tr>
                <tr>
                  <td>{{ t('holding_torque') }}</td>
                  <td>1.2N·m (NEMA23)</td>
                </tr>
                <tr>
                  <td>{{ t('motor_step_angle') }}</td>
                  <td>1.8°</td>
                </tr>
                <tr>
                  <td>{{ t('microstepping_setting') }}</td>
                  <td>1-256 微步</td>
                </tr>
                <tr>
                  <td>{{ t('communication_interface') }}</td>
                  <td>RS485, CAN</td>
                </tr>
                <tr>
                  <td>{{ t('protection_grade') }}</td>
                  <td>IP54</td>
                </tr>
                <tr>
                  <td>{{ t('operating_temperature') }}</td>
                  <td>-10℃ ~ 50℃</td>
                </tr>
                <tr>
                  <td>{{ t('storage_temperature') }}</td>
                  <td>-20℃ ~ 70℃</td>
                </tr>
                <tr>
                  <td>{{ t('dimensions') }}</td>
                  <td>101×101×110mm</td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- D1 开环驱动器规格 -->
          <div v-if="activeTab === 'd1'" class="spec-section">
            <h2>D1 开环驱动器</h2>
            <table class="spec-table">
              <thead>
                <tr>
                  <th>{{ t('parameter') }}</th>
                  <th>{{ t('specification') }}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{{ t('drive_type') }}</td>
                  <td>{{ t('two_phase_hybrid_stepper_driver') }}</td>
                </tr>
                <tr>
                  <td>{{ t('supply_voltage') }}</td>
                  <td>DC24-80V</td>
                </tr>
                <tr>
                  <td>{{ t('output_current') }}</td>
                  <td>1.0-4.0A 可调</td>
                </tr>
                <tr>
                  <td>{{ t('microstepping_setting') }}</td>
                  <td>1, 2, 4, 8, 16, 32, 64, 128, 256</td>
                </tr>
                <tr>
                  <td>{{ t('control_signal') }}</td>
                  <td>PUL, DIR, ENA</td>
                </tr>
                <tr>
                  <td>{{ t('signal_level') }}</td>
                  <td>5V/24V 兼容</td>
                </tr>
                <tr>
                  <td>{{ t('protection_functions') }}</td>
                  <td>{{ t('overcurrent_overheat_overvoltage_undervoltage') }}</td>
                </tr>
                <tr>
                  <td>{{ t('power_dissipation') }}</td>
                  <td>≤25W</td>
                </tr>
                <tr>
                  <td>{{ t('operating_temperature') }}</td>
                  <td>-10℃ ~ 45℃</td>
                </tr>
                <tr>
                  <td>{{ t('storage_temperature') }}</td>
                  <td>-20℃ ~ 70℃</td>
                </tr>
                <tr>
                  <td>{{ t('dimensions') }}</td>
                  <td>80×56×26mm</td>
                </tr>
                <tr>
                  <td>{{ t('installation_method') }}</td>
                  <td>{{ t('din_rail_or_screw_mounting') }}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- E1 步进电机规格 -->
          <div v-if="activeTab === 'e1'" class="spec-section">
            <h2>E1 系列步进电机</h2>
            <table class="spec-table">
              <thead>
                <tr>
                  <th>{{ t('parameter') }}</th>
                  <th>NEMA17</th>
                  <th>NEMA23</th>
                  <th>NEMA34</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{{ t('motor_type') }}</td>
                  <td>{{ t('hybrid_stepper_motor') }}</td>
                  <td>{{ t('hybrid_stepper_motor') }}</td>
                  <td>{{ t('hybrid_stepper_motor') }}</td>
                </tr>
                <tr>
                  <td>{{ t('step_angle') }}</td>
                  <td>1.8°</td>
                  <td>1.8°</td>
                  <td>1.8°</td>
                </tr>
                <tr>
                  <td>{{ t('phase_resistance') }}</td>
                  <td>1.6Ω</td>
                  <td>0.8Ω</td>
                  <td>0.4Ω</td>
                </tr>
                <tr>
                  <td>{{ t('phase_inductance') }}</td>
                  <td>3.5mH</td>
                  <td>2.5mH</td>
                  <td>1.5mH</td>
                </tr>
                <tr>
                  <td>{{ t('holding_torque') }}</td>
                  <td>0.5N·m</td>
                  <td>1.2N·m</td>
                  <td>3.0N·m</td>
                </tr>
                <tr>
                  <td>{{ t('rated_current') }}</td>
                  <td>1.5A</td>
                  <td>3.0A</td>
                  <td>5.0A</td>
                </tr>
                <tr>
                  <td>{{ t('rotor_inertia') }}</td>
                  <td>40g·cm²</td>
                  <td>180g·cm²</td>
                  <td>800g·cm²</td>
                </tr>
                <tr>
                  <td>{{ t('protection_grade') }}</td>
                  <td>IP54</td>
                  <td>IP54</td>
                  <td>IP54</td>
                </tr>
                <tr>
                  <td>{{ t('shaft_diameter') }}</td>
                  <td>5mm</td>
                  <td>8mm</td>
                  <td>14mm</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useI18n } from '../utils/i18n'

const { t } = useI18n()

const activeTab = ref('s1')

const tabs = [
  { id: 's1', name: 'S1 闭环步进一体机' },
  { id: 'd1', name: 'D1 开环驱动器' },
  { id: 'e1', name: 'E1 系列步进电机' }
]
</script>

<style scoped>
.tech-header {
  padding: 80px 0 40px;
  background-color: #000;
  text-align: center;
}

.tech-header h1 {
  margin-bottom: 16px;
}

.tech-header p {
  font-size: 18px;
  color: #ccc;
}

.tech-content {
  padding: 40px 0 80px;
  background-color: #0a0a0a;
}

/* 标签页样式 */
.tech-tabs {
  display: flex;
  gap: 10px;
  margin-bottom: 40px;
  flex-wrap: wrap;
}

.tab-btn {
  padding: 12px 24px;
  background-color: #1a1a1a;
  color: #ccc;
  border: 1px solid #2a2a2a;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s ease;
}

.tab-btn:hover {
  background-color: #2a2a2a;
  color: #fff;
}

.tab-btn.active {
  background-color: #007bff;
  color: #fff;
  border-color: #007bff;
}

/* 规格详情样式 */
.tech-details {
  background-color: #1a1a1a;
  padding: 30px;
  border-radius: 8px;
  border: 1px solid #2a2a2a;
}

.spec-section h2 {
  margin-bottom: 30px;
  color: #fff;
}

.spec-table {
  width: 100%;
  border-collapse: collapse;
}

.spec-table th,
.spec-table td {
  padding: 15px;
  text-align: left;
  border-bottom: 1px solid #2a2a2a;
}

.spec-table th {
  background-color: #0a0a0a;
  font-weight: 600;
  color: #fff;
}

.spec-table td {
  color: #ccc;
}

.spec-table tr:last-child th,
.spec-table tr:last-child td {
  border-bottom: none;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .tech-tabs {
    flex-direction: column;
  }
  
  .tab-btn {
    width: 100%;
  }
  
  .spec-table {
    font-size: 14px;
  }
  
  .spec-table th,
  .spec-table td {
    padding: 10px;
  }
}
</style>