import { defineStore } from 'pinia'
import api from '../api/axios.js'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: JSON.parse(localStorage.getItem('meditrack_user') || 'null'),
    token: localStorage.getItem('meditrack_token') || null,
    loading: false,
    error: null
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
    userName: (state) => state.user?.name || ''
  },

  actions: {
    async register(name, email, password) {
      this.loading = true
      this.error = null
      try {
        const { data } = await api.post('/api/auth/register', { name, email, password })
        this.token = data.token
        this.user = data.user || { name, email }
        localStorage.setItem('meditrack_token', this.token)
        localStorage.setItem('meditrack_user', JSON.stringify(this.user))
        return true
      } catch (err) {
        this.error = err.response?.data?.message || err.response?.data?.error || 'Registration failed'
        return false
      } finally {
        this.loading = false
      }
    },

    async login(email, password) {
      this.loading = true
      this.error = null
      try {
        const { data } = await api.post('/api/auth/login', { email, password })
        this.token = data.token
        this.user = data.user || { email }
        localStorage.setItem('meditrack_token', this.token)
        localStorage.setItem('meditrack_user', JSON.stringify(this.user))
        return true
      } catch (err) {
        this.error = err.response?.data?.message || err.response?.data?.error || 'Login failed'
        return false
      } finally {
        this.loading = false
      }
    },

    async demoLogin() {
      return this.login('demo@meditracker.com', 'demo1234')
    },

    async fetchMe() {
      if (!this.token) return
      try {
        const { data } = await api.get('/api/auth/me')
        this.user = data.user || data
        localStorage.setItem('meditrack_user', JSON.stringify(this.user))
      } catch {
        this.logout()
      }
    },

    logout() {
      this.user = null
      this.token = null
      this.error = null
      localStorage.removeItem('meditrack_token')
      localStorage.removeItem('meditrack_user')
    }
  }
})
