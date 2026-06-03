import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useConflictStore } from '@/stores/conflicts'
import { TRANSLATIONS } from '@/data/conflicts'

export function useTranslations() {
  const store = useConflictStore()
  const { lang } = storeToRefs(store)

  const t = (key) => {
    const keys = key.split('.')
    let value = TRANSLATIONS[lang.value]
    for (const k of keys) value = value?.[k]
    return value || key
  }

  return { t, lang }
}
