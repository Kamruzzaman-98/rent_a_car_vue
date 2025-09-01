<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const drivers = ref([])
const bookings = ref([])

const driver_id = ref('')
const booking_id = ref('')
const amount = ref('')

onMounted(async () => {
  try {
    const [driversRes, bookingsRes] = await Promise.all([
      fetch('http://127.0.0.1:8000/api/drivers'),
      fetch('http://127.0.0.1:8000/api/bookings?all=1') 
    ])

    const driversData = await driversRes.json()
    const bookingsData = await bookingsRes.json()

    drivers.value = driversData


    bookings.value = bookingsData

   

  } catch (error) {
    console.error('Failed to load driver or booking data.', error)
  }
})

const submit = async () => {
  const form = new FormData()
  form.append('driver_id', driver_id.value)
  form.append('booking_id', booking_id.value)
  form.append('amount', amount.value)

  const res = await fetch('http://127.0.0.1:8000/api/driver-assignments', {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body: form
  })

  if (res.ok) {
    router.push('/driver-assignments')
  } else {
    console.error('Failed to assign driver.')
  }
}
</script>

<template>
  <div class="container mt-4">
    <div class="card shadow">
      <div class="card-header text-white" style="background-color: #27548A;">
        <h4 class="mb-0">Assign a Driver</h4>
      </div>
      <div class="card-body text-dark">
        <form @submit.prevent="submit">
          <div class="mb-3">
            <label for="driver_id" class="form-label">Driver</label>
            <select id="driver_id" class="form-select" v-model="driver_id" required>
              <option value="">Select Driver</option>
              <option v-for="driver in drivers" :key="driver.id" :value="driver.id">
                {{ driver.name }}
              </option>
            </select>
          </div>

          <div class="mb-3">
            <label for="booking_id" class="form-label">Booking</label>
            <select id="booking_id" class="form-select" v-model="booking_id" required>
              <option value="">Select Booking</option>
              <option v-for="booking in bookings" :key="booking.id" :value="booking.id">
                Booking #{{ booking.id }}
              </option>
            </select>
          </div>

          <div class="mb-3">
            <label for="amount" class="form-label">Driver Payment Amount (TK):</label>
            <input type="number" class="form-control" v-model="amount" required />
          </div>

          <div class="d-grid gap-2">
            <button type="submit" class="btn btn-success">Assign Driver</button>
            <router-link to="/driver-assignments" class="btn text-white" style="background-color: #27548A;">
              Back to List
            </router-link>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
