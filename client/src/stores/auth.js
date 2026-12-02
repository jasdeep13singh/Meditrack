import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '../api/axios'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(JSON.parse(localStorage.getItem('meditrack_user') || 'null'))
  const token = ref(localStorage.getItem('meditrack_token') || null)
  const loading = ref(false)
  const error = ref(null)

  const isAuthenticated = computed(() => !!token.value)

  function setSession(newToken, newUser) {
    token.value = newToken
    user.value = newUser
    localStorage.setItem('meditrack_token', newToken)
    localStorage.setItem('meditrack_user', JSON.stringify(newUser))
  }

  function logout() {
    token.value = null
    user.value = null
    localStorage.removeItem('meditrack_token')
    localStorage.removeItem('meditrack_user')
  }

  async function register(payload) {
    loading.value = true
    error.value = null
    try {
      const { data } = await api.post('/api/auth/register', payload)
      setSession(data.token, data.user)
      return data
    } catch (err) {
      error.value = err.response?.data?.message || 'Registration failed'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function login(payload) {
    loading.value = true
    error.value = null
    try {
      const { data } = await api.post('/api/auth/login', payload)
      setSession(data.token, data.user)
      return data
    } catch (err) {
      error.value = err.response?.data?.message || 'Login failed'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function demoLogin() {
    loading.value = true
    error.value = null
    try {
      const { data } = await api.post('/api/auth/demo-login')
      setSession(data.token, data.user)
      return data
    } catch (err) {
      error.value = err.response?.data?.message || 'Demo login failed'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function fetchMe() {
    if (!token.value) return null
    try {
      const { data } = await api.get('/api/auth/me')
      user.value = data.user
      localStorage.setItem('meditrack_user', JSON.stringify(data.user))
      return data.user
    } catch {
      logout()
      return null
    }
  }

  return { user, token, loading, error, isAuthenticated, register, login, demoLogin, fetchMe, logout }
})
