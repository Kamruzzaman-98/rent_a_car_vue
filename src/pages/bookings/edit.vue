<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const booking = ref({})

onMounted(async () => {
  const res = await fetch(`http://127.0.0.1:8000/api/bookings/${route.params.id}`, {
    headers: { Accept: 'application/json' }
  })
  const data = await res.json()
  booking.value = data.booking || data
})

const updateBooking = async () => {
  const res = await fetch(`http://127.0.0.1:8000/api/bookings/${route.params.id}`, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'X-HTTP-Method-Override': 'PUT'
    },
    body: JSON.stringify(booking.value)
  })

  if (res.ok) {
    alert('Booking updated successfully.')
    router.push('/bookings')
  } else {
    alert('Failed to update booking.')
  }
}
</script>

<template>
  <div class="container mt-4">
    <div class="card shadow text-dark">
      <div class="card-header text-white" style="background-color: #27548A;">
        <h4 class="mb-0">Edit Booking</h4>
      </div>
      <div class="card-body">
        <form @submit.prevent="updateBooking">
          <div class="mb-3">
            <label>From:</label>
            <input v-model="booking.from_location" type="text" class="form-control" required>
          </div>
          <div class="mb-3">
            <label>To:</label>
            <input v-model="booking.to_location" type="text" class="form-control" required>
          </div>
          <div class="mb-3">
            <label>Start Date:</label>
            <input v-model="booking.start_date" type="date" class="form-control" required>
          </div>
          <div class="mb-3">
            <label>End Date:</label>
            <input v-model="booking.end_date" type="date" class="form-control" required>
          </div>
          <div class="mb-3">
            <label>Status:</label>
            <select v-model="booking.status" class="form-select" required>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
          <div class="mb-3">
            <label>Total Fare:</label>
            <input v-model="booking.total_fare" type="number" class="form-control" required>
          </div>

          <div class="d-grid gap-2">
            <button class="btn btn-warning text-white">Update Booking</button>
            <router-link to="/bookings" class="btn text-white" style="background-color: #27548A;">Back to List</router-link>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
