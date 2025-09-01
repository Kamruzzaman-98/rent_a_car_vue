<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const assignment = ref(null)
const drivers = ref([])
const bookings = ref([])

const driver_id = ref('')
const booking_id = ref('')
const error = ref(null)

onMounted(async () => {
  try {
    // API থেকে ডাটা পেতে সবকিছু প্যারালেলে লোড করবো
    const [assignmentRes, driversRes, bookingsRes] = await Promise.all([
      fetch(`http://127.0.0.1:8000/api/driver-assignments/${route.params.id}`, {
        headers: { Accept: 'application/json' }
      }),
      fetch('http://127.0.0.1:8000/api/drivers'),
      fetch('http://127.0.0.1:8000/api/bookings?all=1')  // এখানে all=1 যোগ করা হলো
    ])

    // রেসপন্স থেকে JSON পার্স করবো
    const assignmentData = await assignmentRes.json()
    const driversData = await driversRes.json()
    const bookingsData = await bookingsRes.json()

    // ডাটা অ্যাসাইন করবো, API রেসপন্সের ধরন অনুযায়ী
    assignment.value = assignmentData.assignment || assignmentData
    drivers.value = driversData.drivers || driversData
    bookings.value = bookingsData.bookings || bookingsData

    // ফর্মের ইনিশিয়াল ভ্যালু সেট করবো
    driver_id.value = assignment.value.driver_id
    booking_id.value = assignment.value.booking_id
  } catch (err) {
    console.error('Error loading data:', err)
    error.value = 'Failed to load assignment or related data.'
  }
})

const submitForm = async () => {
  error.value = null
  try {
    const response = await fetch(`http://127.0.0.1:8000/api/driver-assignments/${route.params.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({
        driver_id: driver_id.value,
        booking_id: booking_id.value
      })
    })

    if (!response.ok) {
      const errorData = await response.json()
      error.value = errorData.message || 'Failed to update assignment.'
    } else {
      router.push('/driver-assignments')
    }
  } catch (err) {
    console.error('Submit error:', err)
    error.value = 'Something went wrong while updating.'
  }
}

const goBack = () => {
  router.push('/driver-assignments')
}
</script>

<template>
  <div class="container mt-4">
    <div class="card shadow text-white">
      <div class="card-header" style="background-color: #27548A;">
        <h4 class="mb-0">Edit Driver Assignment</h4>
      </div>

      <div class="card-body" style="color: #000000;">
        <div v-if="error" class="alert alert-danger">{{ error }}</div>

        <form @submit.prevent="submitForm">
          <div class="mb-3">
            <label for="driver_id" class="form-label" style="color:#222831;">Driver:</label>
            <select v-model="driver_id" id="driver_id" class="form-select" required>
              <option value="">Select Driver</option>
              <option v-for="driver in drivers" :key="driver.id" :value="driver.id">
                {{ driver.name }}
              </option>
            </select>
          </div>

          <div class="mb-3">
            <label for="booking_id" class="form-label" style="color:#222831;">Booking ID:</label>
            <select v-model="booking_id" id="booking_id" class="form-select" required>
              <option value="">Select Booking</option>
              <option v-for="booking in bookings" :key="booking.id" :value="booking.id">
                Booking #{{ booking.id }}
              </option>
            </select>
          </div>

          <div class="d-grid gap-2">
            <button type="submit" class="btn btn-success">Update</button>
            <button type="button" class="btn text-white" style="background-color: #27548A;" @click="goBack">
              Back to List
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
