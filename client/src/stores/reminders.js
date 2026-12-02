import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '../api/axios'

export const useRemindersStore = defineStore('reminders', () => {
  const reminders = ref([])
  const loading = ref(false)
  const error = ref(null)
  const permissionState = ref(typeof Notification !== 'undefined' ? Notification.permission : 'unsupported')
  const notifiedIds = ref(new Set())

  async function fetchUpcomingReminders() {
    loading.value = true
    error.value = null
    try {
      const { data } = await api.get('/api/reminders/upcoming')
      reminders.value = data.data
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to load reminders'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function requestNotificationPermission() {
    if (typeof Notification === 'undefined') {
      permissionState.value = 'unsupported'
      return 'unsupported'
    }
    const result = await Notification.requestPermission()
    permissionState.value = result
    return result
  }

  function checkAndNotify() {
    if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return
    const now = new Date()
    const currentHHMM = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`

    for (const rem of reminders.value) {
      if (
        rem.doseStatus === 'Pending' &&
        rem.scheduledTime <= currentHHMM &&
        !notifiedIds.value.has(rem._id)
      ) {
        notifiedIds.value.add(rem._id)
        const name = rem.medicine?.medicineName || 'Medicine'
        new Notification('MediTracker Reminder', {
          body: `${name} is due at ${rem.scheduledTime}`,
          icon: '/favicon.svg',
        })
      }
    }
  }

  return {
    reminders,
    loading,
    error,
    permissionState,
    fetchUpcomingReminders,
    requestNotificationPermission,
    checkAndNotify,
  }
})
