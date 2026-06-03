<template>
  <div class="container">
    <div class="page-header">
      <div class="section-label">Database</div>
      <h1 class="page-title">{{ t('conflicts.title') }}</h1>
      <p class="page-subtitle">{{ t('conflicts.subtitle') }}</p>
    </div>

    <!-- FILTERS BAR -->
    <div class="filters-bar">
      <div class="search-wrap">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <input
          v-model="searchQuery"
          class="search-input"
          :placeholder="t('conflicts.search')"
        />
      </div>

      <select v-model="statusFilter" class="filter-select">
        <option value="">{{ t('conflicts.filterStatus') }}</option>
        <option value="active">{{ t('status.active') }}</option>
        <option value="resolved">{{ t('status.resolved') }}</option>
        <option value="frozen">{{ t('status.frozen') }}</option>
      </select>

      <select v-model="regionFilter" class="filter-select">
        <option value="">{{ t('conflicts.filterRegion') }}</option>
        <option v-for="r in regions" :key="r" :value="r">{{ r }}</option>
      </select>

      <select v-model="intensityFilter" class="filter-select">
        <option value="">{{ t('conflicts.filterIntensity') }}</option>
        <option value="high">{{ t('intensity.high') }}</option>
        <option value="medium">{{ t('intensity.medium') }}</option>
        <option value="low">{{ t('intensity.low') }}</option>
      </select>

      <span class="filter-count">{{ filteredConflicts.length }} {{ t('conflicts.showing') }}</span>
    </div>

    <!-- LIST -->
    <transition name="fade" mode="out-in">
      <div v-if="filteredConflicts.length > 0" key="list" class="conflicts-grid">
        <ConflictCard
          v-for="c in filteredConflicts"
          :key="c.id"
          :conflict="c"
          @delete="handleDelete"
          @resolve="handleResolve"
          @view="handleView"
        />
      </div>
      <div v-else key="empty" class="empty-state">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <circle cx="12" cy="12" r="10"/>
          <line x1="8" y1="15" x2="16" y2="15"/>
          <line x1="9" y1="9" x2="9.01" y2="9"/>
          <line x1="15" y1="9" x2="15.01" y2="9"/>
        </svg>
        <p>{{ t('conflicts.noResults') }}</p>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useConflictStore } from '@/stores/conflicts'
import { useTranslations } from '@/composables/useTranslations'
import ConflictCard from '@/components/ConflictCard.vue'

const store = useConflictStore()
const { conflicts } = storeToRefs(store)
const { t } = useTranslations()
const router = useRouter()

const searchQuery = ref('')
const statusFilter = ref('')
const regionFilter = ref('')
const intensityFilter = ref('')

// Computed: unique regions
const regions = computed(() =>
  [...new Set(conflicts.value.map(c => c.region))].sort()
)

// Computed: real-time filtered conflicts
const filteredConflicts = computed(() => {
  const q = searchQuery.value.toLowerCase().trim()
  return conflicts.value.filter(c => {
    const matchSearch = !q ||
      c.name.toLowerCase().includes(q) ||
      c.region.toLowerCase().includes(q) ||
      c.country.toLowerCase().includes(q) ||
      (c.summary && c.summary.toLowerCase().includes(q))
    const matchStatus = !statusFilter.value || c.status === statusFilter.value
    const matchRegion = !regionFilter.value || c.region === regionFilter.value
    const matchIntensity = !intensityFilter.value || c.intensity === intensityFilter.value
    return matchSearch && matchStatus && matchRegion && matchIntensity
  })
})

function handleDelete(id) {
  if (confirm('Segur que vols eliminar aquest conflicte?')) store.deleteConflict(id)
}
function handleResolve(id) { store.markResolved(id) }
function handleView(id) { router.push('/conflicts/' + id) }
</script>
