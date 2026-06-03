<template>
  <div class="container" v-if="conflict">
    <router-link to="/conflicts" class="detail-back">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:14px;height:14px">
        <polyline points="15 18 9 12 15 6"/>
      </svg>
      {{ t('detail.back') }}
    </router-link>

    <!-- HERO -->
    <div class="detail-hero">
      <div class="detail-title-row">
        <div class="detail-flag">{{ flagEmoji(conflict.countryCode) }}</div>
        <div class="detail-title-block">
          <h1 class="detail-name">{{ conflict.name }}</h1>
          <div class="detail-region">{{ conflict.region }} · {{ conflict.country }}</div>
          <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
            <div class="status-badge" :class="conflict.status">
              <span class="dot"></span>
              {{ t('status.' + conflict.status) }}
            </div>
            <div
              class="intensity-pill"
              :style="{ color: intensityColor(conflict.intensity), borderColor: intensityColor(conflict.intensity) + '44', background: intensityColor(conflict.intensity) + '15' }"
            >
              {{ t('intensity.' + conflict.intensity) }}
            </div>
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-shrink:0;flex-wrap:wrap">
          <button
            v-if="conflict.status === 'active'"
            class="action-btn"
            style="padding:8px 16px;font-size:13px;background:rgba(58,224,154,0.08);border-color:rgba(58,224,154,0.3);color:var(--green)"
            @click="handleResolve"
          >
            ✓ {{ t('detail.markResolved') }}
          </button>
          <button class="action-btn danger" style="padding:8px 16px;font-size:13px" @click="handleDelete">
            {{ t('detail.delete') }}
          </button>
        </div>
      </div>

      <div class="detail-grid">
        <div class="detail-field">
          <div class="detail-field-key">{{ t('detail.startDate') }}</div>
          <div class="detail-field-val">{{ formatDate(conflict.startDate) }}</div>
        </div>
        <div class="detail-field">
          <div class="detail-field-key">{{ t('detail.endDate') }}</div>
          <div class="detail-field-val">{{ conflict.endDate ? formatDate(conflict.endDate) : t('detail.unknown') }}</div>
        </div>
        <div class="detail-field">
          <div class="detail-field-key">{{ t('detail.type') }}</div>
          <div class="detail-field-val">{{ t('types.' + conflict.type) }}</div>
        </div>
        <div class="detail-field">
          <div class="detail-field-key">{{ t('detail.casualties') }}</div>
          <div class="detail-field-val" style="color:var(--red)">{{ formatNum(conflict.casualties) }}</div>
        </div>
      </div>
    </div>

    <!-- SECTIONS GRID -->
    <div class="detail-sections">
      <!-- Description -->
      <BaseCard :title="t('detail.description')">
        <p class="detail-desc">{{ conflict.description }}</p>
      </BaseCard>

      <!-- Parties -->
      <BaseCard :title="t('detail.parties')">
        <ul class="parties-list" v-if="conflict.parties && conflict.parties.length">
          <li v-for="(p, i) in conflict.parties" :key="i" class="party-item">
            <span class="party-role">{{ p.role }}</span>
            <span class="party-name">{{ p.name }}</span>
          </li>
        </ul>
        <p v-else style="color:var(--text3);font-size:13px">—</p>
      </BaseCard>

      <!-- Timeline -->
      <BaseCard :title="t('detail.timeline')">
        <div v-if="conflict.timeline && conflict.timeline.length" class="timeline-wrap">
          <div v-for="(ev, i) in conflict.timeline" :key="i" class="timeline-event">
            <div class="timeline-event-date">{{ ev.date }}</div>
            <div class="timeline-event-text">{{ ev.event }}</div>
          </div>
        </div>
        <p v-else style="color:var(--text3);font-size:13px">Sense dades cronològiques.</p>
      </BaseCard>

      <!-- Casualties bar -->
      <BaseCard :title="t('detail.casualties')">
        <div class="casualties-display">
          <div>
            <div class="casualties-num">{{ formatNum(conflict.casualties) }}</div>
            <div class="casualties-label">morts estimades</div>
          </div>
        </div>
        <div style="margin-top:14px;background:var(--bg2);border-radius:8px;overflow:hidden;height:8px">
          <div :style="{
            width: Math.min((conflict.casualties / 500000) * 100, 100) + '%',
            height: '100%',
            background: intensityColor(conflict.intensity),
            transition: 'width 1s ease'
          }"></div>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--text3);margin-top:5px">
          <span>0</span><span>500K+</span>
        </div>
      </BaseCard>
    </div>
  </div>

  <div v-else class="container">
    <div class="empty-state">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
        <circle cx="12" cy="12" r="10"/>
        <line x1="12" y1="8" x2="12" y2="12"/>
        <line x1="12" y1="16" x2="12.01" y2="16"/>
      </svg>
      <p>Conflicte no trobat.</p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useConflictStore } from '@/stores/conflicts'
import { useTranslations } from '@/composables/useTranslations'
import { flagEmoji, formatDate, formatNum, intensityColor } from '@/data/conflicts'
import BaseCard from '@/components/BaseCard.vue'

const route = useRoute()
const router = useRouter()
const store = useConflictStore()
const { t } = useTranslations()

// Ruta dinàmica per ID
const conflict = computed(() => store.conflictById(route.params.id))

function handleDelete() {
  if (confirm('Segur que vols eliminar aquest conflicte?')) {
    store.deleteConflict(conflict.value.id)
    router.push('/conflicts')
  }
}
function handleResolve() {
  store.markResolved(conflict.value.id)
}
</script>

<style scoped>
.intensity-pill {
  display: inline-flex; align-items: center;
  padding: 4px 10px; border-radius: 20px;
  font-size: 11px; font-weight: 600; letter-spacing: 0.05em; border: 1px solid;
}
.casualties-display { display: flex; align-items: center; gap: 12px; background: var(--bg2); border: 1px solid rgba(224,58,58,0.2); border-radius: 8px; padding: 14px 16px; }
.casualties-num { font-family: 'Syne', sans-serif; font-size: 28px; font-weight: 800; color: var(--red); }
.casualties-label { font-size: 12px; color: var(--text3); }
</style>
