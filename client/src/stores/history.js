import { defineStore } from 'pinia'
import api from '../api/axios.js'

export const useHistoryStore = defineStore('history', {
  state: () => ({
    history: [],
    loading: false,
    error: null,
    filters: {
      startDate: '',
      endDate: '',
      status: '',
      search: ''
    },
    pagination: {
      page: 1,
      limit: 20,
      total: 0,
      totalPages: 0
    }
  }),

  actions: {
    async fetchHistory(filters = {}) {
      this.loading = true
      this.error = null
      try {
        const params = {
          page: this.pagination.page,
          limit: this.pagination.limit
        }
        if (filters.startDate || this.filters.startDate) params.startDate = filters.startDate || this.filters.startDate
        if (filters.endDate || this.filters.endDate) params.endDate = filters.endDate || this.filters.endDate
        if (filters.status || this.filters.status) params.status = filters.status || this.filters.status
        if (filters.search || this.filters.search) params.search = filters.search || this.filters.search

        const { data } = await api.get('/api/history', { params })
        this.history = data.history || data.doses || data || []
        if (data.pagination) {
          this.pagination.total = data.pagination.total || 0
          this.pagination.totalPages = data.pagination.totalPages || 0
          this.pagination.page = data.pagination.page || 1
        }
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to fetch history'
      } finally {
        this.loading = false
      }
    },

    setFilters(filters) {
      this.filters = { ...this.filters, ...filters }
      this.pagination.page = 1
    },

    setPage(page) {
      this.pagination.page = page
    }
  }
})
