import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '../api/axios'

export const useMedicinesStore = defineStore('medicines', () => {
  const medicines = ref([])
  const loading = ref(false)
  const error = ref(null)

  async function fetchMedicines(search = '') {
    loading.value = true
    error.value = null
    try {
      const params = search ? { search } : {}
      const { data } = await api.get('/api/medicines', { params })
      medicines.value = data.data
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to load medicines'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function createMedicine(payload) {
    const { data } = await api.post('/api/medicines', payload)
    medicines.value.unshift(data.data)
    return data.data
  }

  async function updateMedicine(id, payload) {
    const { data } = await api.put(`/api/medicines/${id}`, payload)
    const idx = medicines.value.findIndex((m) => m._id === id)
    if (idx !== -1) medicines.value[idx] = data.data
    return data.data
  }

  async function deleteMedicine(id) {
    await api.delete(`/api/medicines/${id}`)
    medicines.value = medicines.value.filter((m) => m._id !== id)
  }

  return { medicines, loading, error, fetchMedicines, createMedicine, updateMedicine, deleteMedicine }
})
