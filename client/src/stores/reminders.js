import { defineStore } from 'pinia'
import api from '../api/axios.js'

export const useRemindersStore = defineStore('reminders', {
  state: () => ({
    reminders: [],
    loading: false,
    error: null,
    notificationPermission: Notification?.permission || 'default'
  }),

  getters: {
    dueReminders: (state) => state.reminders.filter(r => r.status === 'Due' || r.status === 'Pending'),
    upcomingReminders: (state) => state.reminders.filter(r => r.status === 'Upcoming'),
    completedReminders: (state) => state.reminders.filter(r => r.status === 'Taken' || r.status === 'Completed')
  },

  actions: {
    async fetchUpcomingReminders() {
      this.loading = true
      this.error = null
      try {
        const { data } = await api.get('/api/reminders')
        this.reminders = data.reminders || data || []
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to fetch reminders'
      } finally {
        this.loading = false
      }
    },

    async requestNotificationPermission() {
      if (!('Notification' in window)) {
        this.error = 'Browser does not support notifications'
        return false
      }
      try {
        const permission = await Notification.requestPermission()
        this.notificationPermission = permission
        return permission === 'granted'
      } catch {
        this.error = 'Failed to request notification permission'
        return false
      }
    },

    checkAndNotify() {
      if (this.notificationPermission !== 'granted') return
      const now = new Date()
      this.dueReminders.forEach((reminder) => {
        const time = reminder.scheduledTime || reminder.time
        if (time) {
          const reminderTime = new Date(time)
          const diff = Math.abs(now - reminderTime)
          if (diff < 60000) {
            const medicineName = reminder.medicine?.medicineName || reminder.medicineName || 'Medicine'
            new Notification('MediTracker Reminder', {
              body: `Time to take ${medicineName}`,
              icon: '/favicon.svg',
              tag: reminder._id
            })
          }
        }
      })
    }
  }
})
