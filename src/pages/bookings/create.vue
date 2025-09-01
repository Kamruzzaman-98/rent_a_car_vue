<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const form = ref({
  car_id: route.query.car_id || '',
  customer_id: '',
  driver_id: '',
  from_location: '',
  to_location: '',
  start_date: route.query.start_date || '',
  end_date: route.query.end_date || '',
  status: 'pending',
  total_price: 0
})

const customers = ref([])
const drivers = ref([])
const selectedCar = ref(null)

// Fetch all required data
onMounted(async () => {
  // Fetch customers
  const resCus = await fetch('http://127.0.0.1:8000/api/customers')
  const dataCus = await resCus.json()
  customers.value = dataCus.customers || dataCus

  // Fetch drivers
  const resDriver = await fetch('http://127.0.0.1:8000/api/drivers')
  const dataDriver = await resDriver.json()
  drivers.value = dataDriver.drivers || dataDriver

  // Fetch selected car
  const carRes = await fetch(`http://127.0.0.1:8000/api/cars/${form.value.car_id}`)
  const carData = await carRes.json()
  selectedCar.value = carData.car || carData

  calculateTotalPrice()
})

function calculateTotalPrice() {
  if (!form.value.start_date || !form.value.end_date || !selectedCar.value) return

  const start = new Date(form.value.start_date)
  const end = new Date(form.value.end_date)

  const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1

  if (days > 0 && selectedCar.value.price_per_day) {
    form.value.total_price = days * selectedCar.value.price_per_day
  } else {
    form.value.total_price = 0
  }
}

async function submitBooking() {
  const res = await fetch('http://127.0.0.1:8000/api/bookings', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json'
    },
    body: JSON.stringify(form.value)
  })

  if (res.ok) {
    alert('Booking created successfully!')
    router.push('/bookings')
  } else {
    alert('Failed to create booking.')
  }
}
</script>

<template>
  <div class="container mt-4">
    <div class="card shadow">
      <div class="card-header text-white" style="background-color: #27548A;">
        <h4 class="mb-0">Create New Booking</h4>
      </div>
      <div class="card-body text-dark">
        <form @submit.prevent="submitBooking">

          <!-- Car (unchangeable) -->
          <div class="mb-3">
            <label>Car</label>
            <input type="text" class="form-control" :value="selectedCar?.name" disabled />
          </div>

          <!-- Customer -->
          <div class="mb-3">
            <label>Customer</label>
            <select v-model="form.customer_id" class="form-select" required>
              <option disabled value="">Select Customer</option>
              <option v-for="c in customers" :key="c.id" :value="c.id">
                {{ c.user?.name || 'No Name' }}
              </option>
            </select>
          </div>

          <!-- Driver -->
          <div class="mb-3">
            <label>Driver (optional)</label>
            <select v-model="form.driver_id" class="form-select">
              <option value="">No Driver</option>
              <option v-for="d in drivers" :key="d.id" :value="d.id">{{ d.name }}</option>
            </select>
          </div>

          <!-- From/To Location -->
          <div class="row mb-3">
            <div class="col">
              <label>From</label>
              <input v-model="form.from_location" type="text" class="form-control" required />
            </div>
            <div class="col">
              <label>To</label>
              <input v-model="form.to_location" type="text" class="form-control" required />
            </div>
          </div>

          <!-- Date Range -->
          <div class="row mb-3">
            <div class="col">
              <label>Start Date</label>
              <input v-model="form.start_date" type="date" class="form-control" @change="calculateTotalPrice" required />
            </div>
            <div class="col">
              <label>End Date</label>
              <input v-model="form.end_date" type="date" class="form-control" @change="calculateTotalPrice" required />
            </div>
          </div>

          <!-- Total Fare -->
          <div class="mb-3">
            <label>Total Fare (TK)</label>
            <input :value="form.total_price" type="number" class="form-control" readonly />
          </div>

          <!-- Status -->
          <div class="mb-3">
            <label>Status</label>
            <select v-model="form.status" class="form-select" required>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="cancelled">Cancelled</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div class="d-grid gap-2">
            <button class="btn btn-success">Save Booking</button>
            <router-link to="/available-cars" class="btn text-white" style="background-color: #27548A;">Back</router-link>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

