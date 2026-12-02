import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '../api/axios'

export const useSchedulesStore = defineStore('schedules', () => {
  const schedules = ref([])
  const loading = ref(false)
  const error = ref(null)

  async function fetchSchedules() {
    loading.value = true
    error.value = null
    try {
      const { data } = await api.get('/api/schedules')
      schedules.value = data.data
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to load schedules'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function createSchedule(payload) {
    const { data } = await api.post('/api/schedules', payload)
    schedules.value.push(data.data)
    schedules.value.sort((a, b) => a.time.localeCompare(b.time))
    return data.data
  }

  async function updateSchedule(id, payload) {
    const { data } = await api.put(`/api/schedules/${id}`, payload)
    const idx = schedules.value.findIndex((s) => s._id === id)
    if (idx !== -1) schedules.value[idx] = data.data
    return data.data
  }

  async function deleteSchedule(id) {
    await api.delete(`/api/schedules/${id}`)
    schedules.value = schedules.value.filter((s) => s._id !== id)
  }

  async function generateDoses() {
    const { data } = await api.post('/api/schedules/generate-doses')
    return data
  }

  return { schedules, loading, error, fetchSchedules, createSchedule, updateSchedule, deleteSchedule, generateDoses }
})
