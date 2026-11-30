import { defineStore } from 'pinia'
import api from '../api/axios.js'

export const usePrescriptionsStore = defineStore('prescriptions', {
  state: () => ({
    prescriptions: [],
    loading: false,
    error: null
  }),

  actions: {
    async fetchPrescriptions() {
      this.loading = true
      this.error = null
      try {
        const { data } = await api.get('/api/prescriptions')
        this.prescriptions = data.prescriptions || data || []
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to fetch prescriptions'
      } finally {
        this.loading = false
      }
    },

    async createPrescription(formData) {
      this.error = null
      try {
        const { data } = await api.post('/api/prescriptions', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        })
        const presc = data.prescription || data
        this.prescriptions.unshift(presc)
        return presc
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to create prescription'
        throw err
      }
    },

    async updatePrescription(id, formData) {
      this.error = null
      try {
        const { data } = await api.put(`/api/prescriptions/${id}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        })
        const updated = data.prescription || data
        const idx = this.prescriptions.findIndex(p => p._id === id)
        if (idx !== -1) this.prescriptions[idx] = updated
        return updated
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to update prescription'
        throw err
      }
    },

    async deletePrescription(id) {
      this.error = null
      try {
        await api.delete(`/api/prescriptions/${id}`)
        this.prescriptions = this.prescriptions.filter(p => p._id !== id)
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to delete prescription'
        throw err
      }
    }
  }
})
