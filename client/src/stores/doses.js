import { defineStore } from 'pinia'
import api from '../api/axios.js'

export const useDosesStore = defineStore('doses', {
  state: () => ({
    todayDoses: [],
    loading: false,
    error: null
  }),

  getters: {
    pendingDoses: (state) => state.todayDoses.filter(d => d.status === 'Pending'),
    takenDoses: (state) => state.todayDoses.filter(d => d.status === 'Taken'),
    skippedDoses: (state) => state.todayDoses.filter(d => d.status === 'Skipped')
  },

  actions: {
    async fetchTodayDoses() {
      this.loading = true
      this.error = null
      try {
        const { data } = await api.get('/api/doses/today')
        this.todayDoses = data.doses || data || []
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to fetch today\'s doses'
      } finally {
        this.loading = false
      }
    },

    async updateDoseStatus(id, status) {
      this.error = null
      try {
        const { data } = await api.put(`/api/doses/${id}`, { status })
        const updated = data.dose || data
        const idx = this.todayDoses.findIndex(d => d._id === id)
        if (idx !== -1) this.todayDoses[idx] = updated
        return updated
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to update dose'
        throw err
      }
    }
  }
})
