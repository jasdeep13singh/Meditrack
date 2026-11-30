import { defineStore } from 'pinia'
import api from '../api/axios.js'

export const useMedicinesStore = defineStore('medicines', {
  state: () => ({
    medicines: [],
    loading: false,
    error: null
  }),

  actions: {
    async fetchMedicines(search = '') {
      this.loading = true
      this.error = null
      try {
        const params = search ? { search } : {}
        const { data } = await api.get('/api/medicines', { params })
        this.medicines = data.medicines || data || []
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to fetch medicines'
      } finally {
        this.loading = false
      }
    },

    async createMedicine(payload) {
      this.error = null
      try {
        const { data } = await api.post('/api/medicines', payload)
        const med = data.medicine || data
        this.medicines.unshift(med)
        return med
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to create medicine'
        throw err
      }
    },

    async updateMedicine(id, payload) {
      this.error = null
      try {
        const { data } = await api.put(`/api/medicines/${id}`, payload)
        const updated = data.medicine || data
        const idx = this.medicines.findIndex(m => m._id === id)
        if (idx !== -1) this.medicines[idx] = updated
        return updated
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to update medicine'
        throw err
      }
    },

    async deleteMedicine(id) {
      this.error = null
      try {
        await api.delete(`/api/medicines/${id}`)
        this.medicines = this.medicines.filter(m => m._id !== id)
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to delete medicine'
        throw err
      }
    }
  }
})
