import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '../api/axios'

export const usePrescriptionsStore = defineStore('prescriptions', () => {
  const prescriptions = ref([])
  const loading = ref(false)
  const error = ref(null)

  async function fetchPrescriptions() {
    loading.value = true
    error.value = null
    try {
      const { data } = await api.get('/api/prescriptions')
      prescriptions.value = data.data
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to load prescriptions'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function createPrescription(formData) {
    const { data } = await api.post('/api/prescriptions', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    prescriptions.value.unshift(data.data)
    return data.data
  }

  async function updatePrescription(id, formData) {
    const { data } = await api.put(`/api/prescriptions/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    const idx = prescriptions.value.findIndex((p) => p._id === id)
    if (idx !== -1) prescriptions.value[idx] = data.data
    return data.data
  }

  async function deletePrescription(id) {
    await api.delete(`/api/prescriptions/${id}`)
    prescriptions.value = prescriptions.value.filter((p) => p._id !== id)
  }

  return { prescriptions, loading, error, fetchPrescriptions, createPrescription, updatePrescription, deletePrescription }
})
