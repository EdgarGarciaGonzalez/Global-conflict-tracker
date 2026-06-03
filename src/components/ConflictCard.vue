<template>
  <div class="conflict-card" @click="$emit('view', conflict.id)">
    <div class="card-header">
      <div class="card-flag">{{ flagEmoji(conflict.countryCode) }}</div>
      <div class="card-title-block">
        <div class="card-title" :title="conflict.name">{{ conflict.name }}</div>
        <div class="card-location">{{ conflict.region }} · {{ conflict.country }}</div>
      </div>
      <div class="status-badge" :class="conflict.status">
        <span class="dot"></span>
        {{ t('status.' + conflict.status) }}
      </div>
    </div>

    <div class="card-body">
      <div class="card-meta">
        <div class="meta-item">
          <div class="meta-key">{{ t('detail.startDate') }}</div>
          <div class="meta-val">{{ formatDate(conflict.startDate) }}</div>
        </div>
        <div class="meta-item">
          <div class="meta-key">{{ t('detail.intensity') }}</div>
          <div class="meta-val" :style="{ color: intensityColor(conflict.intensity) }">
            {{ t('intensity.' + conflict.intensity) }}
          </div>
        </div>
        <div class="meta-item">
          <div class="meta-key">{{ t('detail.casualties') }}</div>
          <div class="meta-val">{{ formatNum(conflict.casualties) }}</div>
        </div>
        <div class="meta-item">
          <div class="meta-key">{{ t('detail.type') }}</div>
          <div class="meta-val">{{ t('types.' + conflict.type) }}</div>
        </div>
      </div>
      <div class="card-summary">{{ conflict.summary }}</div>
    </div>

    <div class="card-footer">
      <div class="card-actions" @click.stop>
        <button
          v-if="conflict.status === 'active'"
          class="action-btn"
          @click="$emit('resolve', conflict.id)"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
          {{ t('detail.markResolved') }}
        </button>
        <button class="action-btn danger" @click="$emit('delete', conflict.id)">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="3 6 5 6 21 6"/>
            <path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/>
          </svg>
          {{ t('detail.delete') }}
        </button>
      </div>
      <div class="card-date">{{ formatDate(conflict.startDate) }}</div>
    </div>
  </div>
</template>

<script setup>
import { useTranslations } from '@/composables/useTranslations'
import { flagEmoji, formatDate, formatNum, intensityColor } from '@/data/conflicts'

const props = defineProps({
  conflict: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['delete', 'resolve', 'view'])

const { t } = useTranslations()
</script>
