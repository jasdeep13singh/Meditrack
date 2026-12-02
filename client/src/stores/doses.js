import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '../api/axios'

export const useDosesStore = defineStore('doses', () => {
  const todayDoses = ref([])
  const loading = ref(false)
  const error = ref(null)

  async function fetchTodayDoses() {
    loading.value = true
    error.value = null
    try {
      const { data } = await api.get('/api/doses/today')
      todayDoses.value = data.data
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to load today doses'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function updateDoseStatus(id, status) {
    const { data } = await api.patch(`/api/doses/${id}/status`, { status })
    const idx = todayDoses.value.findIndex((d) => d._id === id)
    if (idx !== -1) todayDoses.value[idx] = data.data
    return data.data
  }

  return { todayDoses, loading, error, fetchTodayDoses, updateDoseStatus }
})
