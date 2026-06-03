<template>
  <div>
    <nav id="app-nav">
      <div class="nav-logo">
        <div class="dot"></div>
        <span>Global</span>
        <span style="color:var(--accent)">Conflict</span>
        <span>Monitor</span>
      </div>

      <div class="nav-links">
        <router-link to="/" class="nav-link">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
            <rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
          </svg>
          {{ t('nav.dashboard') }}
        </router-link>
        <router-link to="/conflicts" class="nav-link">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
          </svg>
          {{ t('nav.conflicts') }}
        </router-link>
        <router-link to="/new" class="nav-link">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>
          </svg>
          {{ t('nav.add') }}
        </router-link>
      </div>

      <div class="nav-lang">
        <button class="lang-btn" :class="{ active: lang === 'ca' }" @click="store.setLang('ca')">CA</button>
        <button class="lang-btn" :class="{ active: lang === 'en' }" @click="store.setLang('en')">EN</button>
      </div>
    </nav>

    <div id="main-content">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </div>
  </div>
</template>

<script setup>
import { useConflictStore } from '@/stores/conflicts'
import { useTranslations } from '@/composables/useTranslations'

const store = useConflictStore()
const { t, lang } = useTranslations()
</script>
