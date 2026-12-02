import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '../api/axios'

export const useHistoryStore = defineStore('history', () => {
  const history = ref([])
  const loading = ref(false)
  const error = ref(null)
  const filters = ref({
    startDate: '',
    endDate: '',
    status: '',
    search: '',
  })
  const pagination = ref({
    total: 0,
    page: 1,
    limit: 20,
    totalPages: 1,
  })

  async function fetchHistory(page = 1) {
    loading.value = true
    error.value = null
    try {
      const params = { page, limit: pagination.value.limit }
      if (filters.value.startDate) params.startDate = filters.value.startDate
      if (filters.value.endDate) params.endDate = filters.value.endDate
      if (filters.value.status) params.status = filters.value.status
      if (filters.value.search) params.search = filters.value.search

      const { data } = await api.get('/api/history', { params })
      history.value = data.data
      pagination.value = data.pagination
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to load history'
      throw err
    } finally {
      loading.value = false
    }
  }

  return { history, loading, error, filters, pagination, fetchHistory }
})
