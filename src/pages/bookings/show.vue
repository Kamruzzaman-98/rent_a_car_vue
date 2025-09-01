<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const booking = ref(null)

onMounted(async () => {
  try {
    const res = await fetch(`http://127.0.0.1:8000/api/bookings/${route.params.id}`, {
      headers: { Accept: 'application/json' }
    })
    const data = await res.json()
    booking.value = data.booking || data
  } catch (err) {
    console.error('Error fetching booking details:', err)
  }
})
</script>

<template>
  <div class="container mt-4">
    <div class="card shadow text-dark">
      <div class="card-header" style="background-color: #27548A;">
        <h4 class="mb-0 text-white">Booking Details</h4>
      </div>
      <div class="card-body">
        <div v-if="booking" class="table-responsive">
          <table class="table table-bordered">
            <tbody>
              <tr><th>Booking ID</th><td>{{ booking.id }}</td></tr>
              <tr><th>Customer</th><td>{{ booking.customer_name }}</td></tr>
              <tr><th>Car</th><td>{{ booking.car_name }}</td></tr>
              <tr><th>Driver</th><td>{{ booking.driver_name || 'No Driver' }}</td></tr>
              <tr><th>From</th><td>{{ booking.from_location }}</td></tr>
              <tr><th>To</th><td>{{ booking.to_location }}</td></tr>
              <tr><th>Start Date</th><td>{{ booking.start_date }}</td></tr>
              <tr><th>End Date</th><td>{{ booking.end_date }}</td></tr>
              <tr><th>Status</th><td>{{ booking.status }}</td></tr>
              <tr><th>Total Fare</th><td>{{ booking.total_fare }} TK</td></tr>
            </tbody>
          </table>
        </div>
        <router-link to="/bookings" class="btn text-white" style="background-color: #27548A;">Back to List</router-link>
      </div>
    </div>
  </div>
</template>
