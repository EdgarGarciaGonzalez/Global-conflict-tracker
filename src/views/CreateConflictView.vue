<template>
  <div class="container" style="max-width:760px">
    <div class="page-header">
      <div class="section-label">New Entry</div>
      <h1 class="page-title">{{ t('form.title') }}</h1>
      <p class="page-subtitle">{{ t('form.subtitle') }}</p>
    </div>

    <transition name="fade">
      <div v-if="success" class="success-banner">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:18px;height:18px;flex-shrink:0">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
        {{ t('form.success') }}
      </div>
    </transition>

    <div class="form-section">
      <h2>{{ t('form.title') }}</h2>
      <p class="form-subtitle">{{ t('form.subtitle') }}</p>

      <div class="form-grid">
        <!-- Nom -->
        <div class="form-group" style="grid-column: span 2">
          <label class="form-label">{{ t('form.name') }} *</label>
          <input
            v-model="form.name"
            class="form-input"
            :class="{ error: errors.name }"
            :placeholder="t('form.name')"
          />
          <span v-if="errors.name" class="form-error">{{ errors.name }}</span>
        </div>

        <!-- Regió -->
        <div class="form-group">
          <label class="form-label">{{ t('form.region') }} *</label>
          <input
            v-model="form.region"
            class="form-input"
            :class="{ error: errors.region }"
            placeholder="ex: Orient Mitjà"
          />
          <span v-if="errors.region" class="form-error">{{ errors.region }}</span>
        </div>

        <!-- País -->
        <div class="form-group">
          <label class="form-label">{{ t('form.country') }} *</label>
          <input
            v-model="form.country"
            class="form-input"
            :class="{ error: errors.country }"
            placeholder="ex: UA, IL, SY"
            maxlength="2"
          />
          <span v-if="errors.country" class="form-error">{{ errors.country }}</span>
        </div>

        <!-- Estat -->
        <div class="form-group">
          <label class="form-label">{{ t('form.status') }}</label>
          <select v-model="form.status" class="form-select">
            <option value="active">{{ t('status.active') }}</option>
            <option value="resolved">{{ t('status.resolved') }}</option>
            <option value="frozen">{{ t('status.frozen') }}</option>
          </select>
        </div>

        <!-- Tipus -->
        <div class="form-group">
          <label class="form-label">{{ t('form.type') }}</label>
          <select v-model="form.type" class="form-select">
            <option value="interstate">{{ t('types.interstate') }}</option>
            <option value="intrastate">{{ t('types.intrastate') }}</option>
            <option value="asymmetric">{{ t('types.asymmetric') }}</option>
            <option value="territorial">{{ t('types.territorial') }}</option>
          </select>
        </div>

        <!-- Intensitat -->
        <div class="form-group">
          <label class="form-label">{{ t('form.intensity') }}</label>
          <select v-model="form.intensity" class="form-select">
            <option value="high">{{ t('intensity.high') }}</option>
            <option value="medium">{{ t('intensity.medium') }}</option>
            <option value="low">{{ t('intensity.low') }}</option>
          </select>
        </div>

        <!-- Data inici -->
        <div class="form-group">
          <label class="form-label">{{ t('form.startDate') }} *</label>
          <input
            type="date"
            v-model="form.startDate"
            class="form-input"
            :class="{ error: errors.startDate }"
          />
          <span v-if="errors.startDate" class="form-error">{{ errors.startDate }}</span>
        </div>

        <!-- Baixes -->
        <div class="form-group">
          <label class="form-label">{{ t('form.casualties') }}</label>
          <input
            type="number"
            v-model="form.casualties"
            class="form-input"
            placeholder="ex: 10000"
            min="0"
          />
        </div>

        <!-- Resum -->
        <div class="form-group" style="grid-column: span 2">
          <label class="form-label">{{ t('form.summary') }}</label>
          <textarea
            v-model="form.summary"
            class="form-textarea"
            :placeholder="t('form.summary')"
            rows="2"
          ></textarea>
        </div>

        <!-- Descripció -->
        <div class="form-group" style="grid-column: span 2">
          <label class="form-label">{{ t('form.description') }}</label>
          <textarea
            v-model="form.description"
            class="form-textarea"
            :placeholder="t('form.description')"
            rows="4"
          ></textarea>
        </div>
      </div>

      <div class="form-actions">
        <button class="btn-secondary" @click="resetForm">{{ t('form.reset') }}</button>
        <button class="btn-primary" @click="submitForm">{{ t('form.submit') }}</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useConflictStore } from '@/stores/conflicts'
import { useTranslations } from '@/composables/useTranslations'

const store = useConflictStore()
const router = useRouter()
const { t } = useTranslations()

const form = reactive({
  name: '',
  region: '',
  country: '',
  status: 'active',
  type: 'intrastate',
  intensity: 'medium',
  startDate: '',
  casualties: '',
  summary: '',
  description: ''
})

const errors = reactive({})
const success = ref(false)

function validate() {
  Object.keys(errors).forEach(k => delete errors[k])
  if (!form.name) errors.name = t('form.required')
  if (!form.region) errors.region = t('form.required')
  if (!form.country) errors.country = t('form.required')
  if (!form.startDate) errors.startDate = t('form.required')
  return Object.keys(errors).length === 0
}

function submitForm() {
  if (!validate()) return
  store.addConflict({
    ...form,
    casualties: parseInt(form.casualties) || 0,
    countryCode: form.country.toUpperCase(),
    endDate: null,
    parties: [],
    timeline: []
  })
  success.value = true
  setTimeout(() => {
    success.value = false
    router.push('/conflicts')
  }, 2000)
}

function resetForm() {
  Object.assign(form, {
    name: '', region: '', country: '', status: 'active',
    type: 'intrastate', intensity: 'medium', startDate: '',
    casualties: '', summary: '', description: ''
  })
  Object.keys(errors).forEach(k => delete errors[k])
}
</script>
