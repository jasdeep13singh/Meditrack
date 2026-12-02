<template>
  <div>
    <div class="section-header">
      <div class="flex items-center gap-3">
        <div class="page-med-badge" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
            <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
          </svg>
        </div>
        <div>
          <h2>Reminders</h2>
          <p class="text-secondary">View due, upcoming, and completed schedule reminders for today</p>
        </div>
      </div>
      <div class="flex gap-2 items-center flex-wrap">
        <button
          v-if="remindersStore.permissionState !== 'granted' && remindersStore.permissionState !== 'unsupported'"
          class="btn btn-secondary btn-sm"
          @click="handleEnableNotifications"
        >
          Enable Browser Notifications
        </button>
        <span v-else-if="remindersStore.permissionState === 'granted'" class="badge badge-success">
          Notifications Enabled
        </span>
        <button class="btn btn-outline-primary btn-sm" @click="remindersStore.fetchUpcomingReminders">
          Refresh
        </button>
      </div>
    </div>

    <div v-if="remindersStore.loading" class="card text-secondary">Loading reminders...</div>

    <div v-else class="flex flex-col gap-6">
      <!-- Due Reminders -->
      <div class="card">
        <div class="card-header">
          <h3 class="card-title text-danger">Due Now ({{ dueReminders.length }})</h3>
        </div>
        <div v-if="dueReminders.length === 0" class="text-secondary">No due reminders right now.</div>
        <div v-else class="flex flex-col gap-3">
          <div v-for="r in dueReminders" :key="r._id" class="rem-row rem-due">
            <div>
              <strong>{{ r.medicine?.medicineName || 'Medicine' }}</strong>
              <span class="text-secondary tabular-nums"> · {{ r.scheduledTime }}</span>
            </div>
            <StatusBadge status="Due" />
          </div>
        </div>
      </div>

      <!-- Upcoming Reminders -->
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Upcoming ({{ upcomingReminders.length }})</h3>
        </div>
        <div v-if="upcomingReminders.length === 0" class="text-secondary">No upcoming reminders for today.</div>
        <div v-else class="flex flex-col gap-3">
          <div v-for="r in upcomingReminders" :key="r._id" class="rem-row rem-upcoming">
            <div>
              <strong>{{ r.medicine?.medicineName || 'Medicine' }}</strong>
              <span class="text-secondary tabular-nums"> · {{ r.scheduledTime }}</span>
            </div>
            <StatusBadge status="Upcoming" />
          </div>
        </div>
      </div>

      <!-- Completed / Skipped -->
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Completed / Skipped ({{ completedReminders.length }})</h3>
        </div>
        <div v-if="completedReminders.length === 0" class="text-secondary">No completed items yet today.</div>
        <div v-else class="flex flex-col gap-3">
          <div v-for="r in completedReminders" :key="r._id" class="rem-row">
            <div>
              <strong>{{ r.medicine?.medicineName || 'Medicine' }}</strong>
              <span class="text-secondary tabular-nums"> · {{ r.scheduledTime }}</span>
            </div>
            <StatusBadge :status="r.reminderStatus" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted } from 'vue'
import { useRemindersStore } from '../stores/reminders'
import { useToastStore } from '../stores/toast'
import StatusBadge from '../components/StatusBadge.vue'

const remindersStore = useRemindersStore()
const toast = useToastStore()

let intervalId = null

const dueReminders = computed(() =>
  remindersStore.reminders.filter((r) => r.reminderStatus === 'Due')
)
const upcomingReminders = computed(() =>
  remindersStore.reminders.filter((r) => r.reminderStatus === 'Upcoming')
)
const completedReminders = computed(() =>
  remindersStore.reminders.filter((r) => ['Completed', 'Skipped'].includes(r.reminderStatus))
)

onMounted(async () => {
  await remindersStore.fetchUpcomingReminders()
  remindersStore.checkAndNotify()
  intervalId = setInterval(() => {
    remindersStore.fetchUpcomingReminders().then(() => {
      remindersStore.checkAndNotify()
    })
  }, 60000)
})

onUnmounted(() => {
  if (intervalId) clearInterval(intervalId)
})

async function handleEnableNotifications() {
  const res = await remindersStore.requestNotificationPermission()
  if (res === 'granted') {
    toast.success('Browser notifications enabled!')
    remindersStore.checkAndNotify()
  } else {
    toast.info(`Notification permission: ${res}`)
  }
}
</script>

<style scoped>
.rem-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--clr-border);
  background: var(--clr-bg);
}
.rem-due {
  border-left: 4px solid var(--clr-danger);
}
.rem-upcoming {
  border-left: 4px solid var(--clr-warning);
}
.text-danger {
  color: var(--clr-danger);
}
</style>
