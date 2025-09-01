<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const stats = ref({})
const loading = ref(true)

onMounted(async () => {
  try {
    const res = await axios.get('http://127.0.0.1:8000/api/dashboard')
    stats.value = res.data
  } catch (err) {
    console.error('Failed to load dashboard data', err)
  } finally {
    loading.value = false
  }
})

const cards = {
  'Total Bookings': { val: () => stats.value.total_bookings, bg: 'bg-gradient-primary', icon: 'bi-calendar-check-fill' },
  'Total Cars': { val: () => stats.value.total_cars, bg: 'bg-gradient-success', icon: 'bi-car-front-fill' },
  'Available Cars': { val: () => stats.value.available_cars, bg: 'bg-gradient-info', icon: 'bi-speedometer2' },
  'Rented Cars': { val: () => stats.value.rented_cars, bg: 'bg-gradient-danger', icon: 'bi-car-front' },
  'Customers': { val: () => stats.value.total_customers, bg: 'bg-gradient-warning', icon: 'bi-people-fill' },
  'Drivers': { val: () => stats.value.total_drivers, bg: 'bg-gradient-secondary', icon: 'bi-person-badge-fill' },
  'Available Drivers': { val: () => stats.value.available_drivers, bg: 'bg-gradient-dark', icon: 'bi-person-check-fill' },
  'Total Payments': { val: () => (stats.value.total_payments ? stats.value.total_payments + ' TK' : ''), bg: 'bg-gradient-purple', icon: 'bi-currency-dollar' },
}
</script>

<template>
  <div class="container mt-4">
    <h2 class="mb-4 text-primary fw-bold">Dashboard</h2>

    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>

    <div v-else class="row g-4">
      <div
        v-for="(card, key) in cards"
        :key="key"
        class="col-md-3 col-sm-6"
      >
        <div
          :class="['card text-white shadow-sm h-100', card.bg]"
          style="border-radius: 12px; cursor: default;"
        >
          <div class="card-body d-flex align-items-center">
            <div class="me-3">
              <i :class="['bi', card.icon]" style="font-size: 3rem; opacity: 0.85;"></i>
            </div>
            <div>
              <h6 class="card-title mb-1 text-uppercase fw-semibold opacity-75">{{ key }}</h6>
              <h3 class="fw-bold">{{ card.val() }}</h3>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- <h4 class="mt-5 mb-3 text-secondary fw-semibold">Recent Bookings</h4>
    <div v-if="stats.latest_bookings?.length" class="table-responsive shadow-sm rounded">
      <table class="table table-hover align-middle" style="min-width: 700px;">
        <thead class="table-light text-secondary">
          <tr>
            <th>ID</th>
            <th>Customer</th>
            <th>Car</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="b in stats.latest_bookings" :key="b.id" class="align-middle">
            <td>{{ b.id }}</td>
            <td>{{ b.customer?.name || 'N/A' }}</td>
            <td>{{ b.car?.name || 'N/A' }}</td>
            <td>{{ new Date(b.start_date).toLocaleDateString() }}</td>
            <td>{{ new Date(b.end_date).toLocaleDateString() }}</td>
            <td>
              <span
                class="badge"
                :class="{
                  'bg-success': b.status === 'confirmed',
                  'bg-warning': b.status === 'pending',
                  'bg-danger': b.status === 'cancelled'
                }"
                style="text-transform: capitalize;"
              >
                {{ b.status }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-else class="text-center text-muted fst-italic py-4">
      No recent bookings available.
    </div> -->
  </div>
</template>

<style scoped>
.bg-gradient-primary {
  background: linear-gradient(45deg, #1e3c72, #2a5298);
}
.bg-gradient-success {
  background: linear-gradient(45deg, #28a745, #1e7e34);
}
.bg-gradient-info {
  background: linear-gradient(45deg, #17a2b8, #117a8b);
}
.bg-gradient-danger {
  background: linear-gradient(45deg, #dc3545, #a71d2a);
}
.bg-gradient-warning {
  background: linear-gradient(45deg, #ffc107, #e0a800);
  color: #212529 !important;
}
.bg-gradient-secondary {
  background: linear-gradient(45deg, #6c757d, #494f54);
}
.bg-gradient-dark {
  background: linear-gradient(45deg, #343a40, #1d2124);
}
.bg-gradient-purple {
  background: linear-gradient(45deg, #6f42c1, #593196);
}
.table-hover tbody tr:hover {
  background-color: #e9f5ff;
  cursor: pointer;
}
</style>
