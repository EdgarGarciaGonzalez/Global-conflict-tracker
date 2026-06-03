<template>
  <div class="container">
    <div class="page-header">
      <div class="section-label">Live Monitor</div>
      <h1 class="page-title">{{ t('dashboard.title') }}</h1>
      <p class="page-subtitle">{{ t('dashboard.subtitle') }}</p>
    </div>

    <!-- STAT CARDS -->
    <div class="stats-grid">
      <div class="stat-card red">
        <div class="stat-label">{{ t('dashboard.activeConflicts') }}</div>
        <div class="stat-value">{{ activeConflicts.length }}</div>
        <div class="stat-sub">de {{ conflicts.length }} total</div>
      </div>
      <div class="stat-card amber">
        <div class="stat-label">{{ t('dashboard.totalCasualties') }}</div>
        <div class="stat-value">{{ formatNum(totalCasualties) }}</div>
        <div class="stat-sub">morts estimades</div>
      </div>
      <div class="stat-card green">
        <div class="stat-label">{{ t('dashboard.resolvedConflicts') }}</div>
        <div class="stat-value">{{ resolvedConflicts.length }}</div>
        <div class="stat-sub">finalitzats</div>
      </div>
      <div class="stat-card blue">
        <div class="stat-label">{{ t('dashboard.highIntensity') }}</div>
        <div class="stat-value">{{ highIntensity.length }}</div>
        <div class="stat-sub">alta intensitat</div>
      </div>
    </div>

    <!-- CHARTS -->
    <div class="charts-grid">
      <!-- Doughnut -->
      <div class="chart-card">
        <h3>{{ t('dashboard.statusBreakdown') }}</h3>
        <div class="chart-wrap">
          <canvas ref="doughnutRef"></canvas>
        </div>
      </div>

      <!-- Region bars -->
      <div class="chart-card">
        <h3>{{ t('dashboard.regionBreakdown') }}</h3>
        <div class="region-bar-list">
          <div v-for="([region, count], i) in regionData" :key="region" class="region-bar-item">
            <div class="region-bar-header">
              <span class="region-bar-name">{{ region }}</span>
              <span class="region-bar-count">{{ count }}</span>
            </div>
            <div class="region-bar-track">
              <div
                class="region-bar-fill"
                :style="{ width: (count / maxRegion * 100) + '%', background: regionColor(i) }"
              ></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Recent conflicts -->
      <div class="chart-card" style="grid-column: span 2">
        <h3>Conflictes Recents</h3>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px;margin-top:4px">
          <div
            v-for="c in conflicts.slice(0, 4)"
            :key="c.id"
            class="recent-conflict-item"
            @click="router.push('/conflicts/' + c.id)"
          >
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">
              <span style="font-size:20px">{{ flagEmoji(c.countryCode) }}</span>
              <div class="status-badge" :class="c.status" style="font-size:10px;padding:3px 8px">
                {{ t('status.' + c.status) }}
              </div>
            </div>
            <div class="recent-conflict-name">{{ c.name }}</div>
            <div style="font-size:11px;color:var(--text3)">{{ formatNum(c.casualties) }} baixes</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { Chart } from 'chart.js/auto'
import { useConflictStore } from '@/stores/conflicts'
import { useTranslations } from '@/composables/useTranslations'
import { formatNum, flagEmoji, regionColor } from '@/data/conflicts'

const store = useConflictStore()
const { conflicts, activeConflicts, resolvedConflicts, totalCasualties, highIntensity, byRegion } = storeToRefs(store)
const { t } = useTranslations()
const router = useRouter()
const doughnutRef = ref(null)
let chartInstance = null

const regionData = computed(() =>
  Object.entries(byRegion.value).sort((a, b) => b[1] - a[1])
)
const maxRegion = computed(() => Math.max(...regionData.value.map(r => r[1]), 1))

onMounted(() => {
  if (doughnutRef.value) {
    chartInstance = new Chart(doughnutRef.value, {
      type: 'doughnut',
      data: {
        labels: [t('status.active'), t('status.resolved'), t('status.frozen')],
        datasets: [{
          data: [activeConflicts.value.length, resolvedConflicts.value.length, store.frozenConflicts.length],
          backgroundColor: ['rgba(224,58,58,0.85)', 'rgba(58,224,154,0.85)', 'rgba(58,143,224,0.85)'],
          borderWidth: 0,
          hoverOffset: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            position: 'bottom',
            labels: { color: '#8b90a0', font: { family: 'DM Sans', size: 12 }, padding: 12, boxWidth: 10 }
          }
        }
      }
    })
  }
})

onUnmounted(() => { if (chartInstance) chartInstance.destroy() })
</script>

<style scoped>
.recent-conflict-item {
  background: var(--bg2); border: 1px solid var(--border);
  border-radius: 8px; padding: 12px; cursor: pointer; transition: border-color .2s;
}
.recent-conflict-item:hover { border-color: var(--accent); }
.recent-conflict-name {
  font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 700;
  color: var(--text); margin-bottom: 4px;
}
</style>
