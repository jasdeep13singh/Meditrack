import { defineStore } from 'pinia'
import api from '../api/axios.js'

export const useSchedulesStore = defineStore('schedules', {
  state: () => ({
    schedules: [],
    loading: false,
    error: null
  }),

  actions: {
    async fetchSchedules() {
      this.loading = true
      this.error = null
      try {
        const { data } = await api.get('/api/schedules')
        this.schedules = data.schedules || data || []
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to fetch schedules'
      } finally {
        this.loading = false
      }
    },

    async createSchedule(payload) {
      this.error = null
      try {
        const { data } = await api.post('/api/schedules', payload)
        const sched = data.schedule || data
        this.schedules.unshift(sched)
        return sched
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to create schedule'
        throw err
      }
    },

    async updateSchedule(id, payload) {
      this.error = null
      try {
        const { data } = await api.put(`/api/schedules/${id}`, payload)
        const updated = data.schedule || data
        const idx = this.schedules.findIndex(s => s._id === id)
        if (idx !== -1) this.schedules[idx] = updated
        return updated
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to update schedule'
        throw err
      }
    },

    async deleteSchedule(id) {
      this.error = null
      try {
        await api.delete(`/api/schedules/${id}`)
        this.schedules = this.schedules.filter(s => s._id !== id)
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to delete schedule'
        throw err
      }
    },

    async generateDoses() {
      this.error = null
      try {
        const { data } = await api.post('/api/schedules/generate-doses')
        return data
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to generate doses'
        throw err
      }
    }
  }
})
