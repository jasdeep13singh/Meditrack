<template>
  <div>
    <div class="section-header">
      <div class="flex items-center gap-3">
        <div class="page-med-badge" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
            <path d="M12 7v5l3 2" />
          </svg>
        </div>
        <div>
          <h2>History</h2>
          <p class="text-secondary">Review and filter past dose logs and records</p>
        </div>
      </div>
    </div>

    <!-- Filters -->
    <div class="card mb-6">
      <div class="filter-grid">
        <div class="form-group">
          <label class="form-label">Search Medicine</label>
          <input
            v-model="historyStore.filters.search"
            type="text"
            class="form-input"
            placeholder="Medicine name..."
          />
        </div>
        <div class="form-group">
          <label class="form-label">Status</label>
          <select v-model="historyStore.filters.status" class="form-select">
            <option value="">All Statuses</option>
            <option value="Taken">Taken</option>
            <option value="Skipped">Skipped</option>
            <option value="Pending">Pending</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Start Date</label>
          <input v-model="historyStore.filters.startDate" type="date" class="form-input tabular-nums" />
        </div>
        <div class="form-group">
          <label class="form-label">End Date</label>
          <input v-model="historyStore.filters.endDate" type="date" class="form-input tabular-nums" />
        </div>
      </div>
      <div class="flex gap-2">
        <button class="btn btn-primary btn-sm" @click="applyFilters">Apply Filters</button>
        <button class="btn btn-ghost btn-sm" @click="resetFilters">Reset</button>
      </div>
    </div>

    <!-- Table -->
    <div class="card">
      <div v-if="historyStore.loading" class="text-secondary">Loading history...</div>
      <div v-else-if="historyStore.history.length === 0" class="empty-state">
        <h3>No history records found</h3>
        <p>Try adjusting your filters or logging doses from the Dashboard or Schedule view.</p>
      </div>
      <div v-else class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Time</th>
              <th>Medicine</th>
              <th>Status</th>
              <th>Recorded At</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in historyStore.history" :key="item._id">
              <td class="tabular-nums">{{ formatDate(item.scheduledDate) }}</td>
              <td class="tabular-nums">{{ item.scheduledTime }}</td>
              <td>
                <strong>{{ item.medicineId?.medicineName || 'Unknown' }}</strong>
                <span v-if="item.medicineId?.strength" class="text-secondary">
                  ({{ item.medicineId.strength }})
                </span>
              </td>
              <td><StatusBadge :status="item.status" /></td>
              <td class="tabular-nums text-secondary">
                {{ item.takenAt ? formatDateTime(item.takenAt) : '—' }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination -->
      <div v-if="historyStore.pagination.totalPages > 1" class="pagination">
        <button
          class="btn btn-outline-primary btn-xs"
          :disabled="historyStore.pagination.page <= 1"
          @click="changePage(historyStore.pagination.page - 1)"
        >
          Previous
        </button>
        <span class="page-info">
          Page {{ historyStore.pagination.page }} of {{ historyStore.pagination.totalPages }}
        </span>
        <button
          class="btn btn-outline-primary btn-xs"
          :disabled="historyStore.pagination.page >= historyStore.pagination.totalPages"
          @click="changePage(historyStore.pagination.page + 1)"
        >
          Next
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useHistoryStore } from '../stores/history'
import StatusBadge from '../components/StatusBadge.vue'

const historyStore = useHistoryStore()

onMounted(() => {
  historyStore.fetchHistory(1)
})

function applyFilters() {
  historyStore.fetchHistory(1)
}

function resetFilters() {
  historyStore.filters = { startDate: '', endDate: '', status: '', search: '' }
  historyStore.fetchHistory(1)
}

function changePage(page) {
  historyStore.fetchHistory(page)
}

function formatDate(d) {
  return new Date(d).toLocaleDateString()
}

function formatDateTime(d) {
  return new Date(d).toLocaleString([], {
    dateStyle: 'short',
    timeStyle: 'short',
  })
}
</script>

<style scoped>
.filter-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 12px;
}
</style>
