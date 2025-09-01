<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const startDate = ref('')
const endDate = ref('')
const availableCars = ref([])
const searched = ref(false) // <-- Add this

const fetchAvailableCars = async () => {
  searched.value = false

  // Simple validation
  if (!startDate.value || !endDate.value) {
    alert('Please select both start and end dates.')
    return
  }

  const res = await fetch('http://127.0.0.1:8000/api/available-cars', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json'
    },
    body: JSON.stringify({
      start_date: startDate.value,
      end_date: endDate.value
    })
  })

  const data = await res.json()
  availableCars.value = data
  searched.value = true // <-- Set searched to true after fetch
}

const bookNow = (carId) => {
  router.push({
    name: 'BookingCreate',
    query: {
      car_id: carId,
      start_date: startDate.value,
      end_date: endDate.value
    }
  })
}
</script>

<template>
  <div class="container mt-4">
    <div class="card shadow">
      <div class="card-header text-white" style="background-color: #27548A;">
        <h4 class="mb-0">Search Available Cars</h4>
      </div>
      <div class="card-body" style="color: #000;">
        <!-- Search Form -->
        <form @submit.prevent="fetchAvailableCars" class="row g-3 mb-4">
          <div class="col-md-5">
            <label>Start Date</label>
            <input v-model="startDate" type="date" class="form-control" required />
          </div>
          <div class="col-md-5">
            <label>End Date</label>
            <input v-model="endDate" type="date" class="form-control" required />
          </div>
          <div class="col-md-2 d-flex align-items-end">
            <button type="submit" class="btn btn-primary w-100">Search Car</button>
          </div>
        </form>

        <!-- If Cars Found -->
        <div v-if="availableCars.length">
          <h5 class="mb-3 text-success">
            Available Cars from {{ startDate }} to {{ endDate }}
          </h5>
          <div class="table-responsive">
            <table class="table table-bordered align-middle text-dark">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Image</th>
                  <th>License Plate</th>
                  <th>Price/Day</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="car in availableCars" :key="car.id">
                  <td><h5>{{ car.name }}</h5></td>
                  <td>
                    <img :src="`http://127.0.0.1:8000/car_images/${car.image}`" 
                         alt="Car Image" width="100" class="rounded shadow-sm" />
                  </td>
                  <td>{{ car.license_plate }}</td>
                  <td>{{ car.price_per_day }} TK</td>
                  <td>{{ car.status }}</td>
                  <td>
                    <button class="btn btn-success btn-sm" @click="bookNow(car.id)">Book Now</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- If No Cars Found -->
        <div v-else-if="searched">
          <p class="text-danger fw-bold">No cars available in this date range.</p>
        </div>

        <router-link to="/bookings" class="btn text-white mt-3" style="background-color: #27548A;">Back to List</router-link>
      </div>
    </div>
  </div>
</template>
