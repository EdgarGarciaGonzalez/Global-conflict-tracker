import { defineStore } from 'pinia'
import { MOCK_CONFLICTS } from '@/data/conflicts'

export const useConflictStore = defineStore('conflicts', {
  state: () => ({
    conflicts: [...MOCK_CONFLICTS],
    lang: 'ca'
  }),

  getters: {
    activeConflicts: (s) => s.conflicts.filter(c => c.status === 'active'),
    resolvedConflicts: (s) => s.conflicts.filter(c => c.status === 'resolved'),
    frozenConflicts: (s) => s.conflicts.filter(c => c.status === 'frozen'),
    totalCasualties: (s) => s.conflicts.reduce((acc, c) => acc + (c.casualties || 0), 0),
    highIntensity: (s) => s.conflicts.filter(c => c.intensity === 'high'),

    byRegion: (s) => {
      const result = {}
      s.conflicts.forEach(c => {
        result[c.region] = (result[c.region] || 0) + 1
      })
      return result
    },

    conflictById: (s) => (id) => s.conflicts.find(c => c.id === parseInt(id))
  },

  actions: {
    addConflict(data) {
      const id = Math.max(...this.conflicts.map(c => c.id)) + 1
      this.conflicts.push({
        ...data,
        id,
        timeline: [],
        parties: []
      })
      return id
    },

    deleteConflict(id) {
      this.conflicts = this.conflicts.filter(c => c.id !== id)
    },

    markResolved(id) {
      const conflict = this.conflicts.find(c => c.id === id)
      if (conflict) {
        conflict.status = 'resolved'
        conflict.endDate = new Date().toISOString().split('T')[0]
      }
    },

    setLang(lang) {
      this.lang = lang
    }
  }
})
