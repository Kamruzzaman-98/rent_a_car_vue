<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const car = ref(null)
const carId = route.params.id

onMounted(async () => {
  try {
    const res = await fetch(`http://127.0.0.1:8000/api/cars/${carId}`, {
      headers: { Accept: 'application/json' }
    })
    const data = await res.json()
    car.value = data.car || data
  } catch (err) {
    console.error('Error fetching car details:', err)
  }
})

const handleDelete = async () => {
  if (!confirm('Are you sure you want to delete this car?')) return
  try {
    const res = await fetch(`http://127.0.0.1:8000/api/cars/${carId}`, {
      method: 'DELETE',
      headers: { Accept: 'application/json' }
    })

    if (res.ok) {
      alert('Car deleted successfully.')
      router.push('/cars')
    } else {
      alert('Failed to delete.')
    }
  } catch (err) {
    alert('Error: ' + err.message)
  }
}
</script>

<template>
  <div class="container mt-4">
    <div class="card shadow text-dark">
      <div class="card-header bg-danger text-white">
        <h4 class="mb-0">Confirm Car Delete</h4>
      </div>
      <div class="card-body">
        <div v-if="car" class="table-responsive">
          <p class="text-danger mb-3"><strong>Are you sure you want to delete this car?</strong></p>

          <table class="table table-bordered" style="color: #000000;">
            <tbody>
              <tr><th>Car ID</th><td>{{ car.id }}</td></tr>
              <tr><th>Name</th><td>{{ car.name }}</td></tr>
              <tr><th>Category</th><td>{{ car.category_name || 'N/A' }}</td></tr>
              <tr><th>License Plate</th><td>{{ car.license_plate }}</td></tr>
              <tr><th>Status</th><td>{{ car.status }}</td></tr>
              <tr><th>Price/Day</th><td>{{ car.price_per_day }}</td></tr>
              <tr><th>Image</th>
                <td>
                  <img v-if="car.image" :src="`http://127.0.0.1:8000/car_images/${car.image}`" alt="Car Image" width="100">
                  <span v-else>N/A</span>
                </td>
              </tr>
            </tbody>
          </table>

           <div class="text-center">
          <p class="text-danger fw-bold fs-5">Are you sure you want to delete this customer?</p>
          <button @click="handleDelete" class="btn btn-danger me-2">Yes, Delete</button>
          <router-link to="/cars" class="btn text-white" style="background-color: #27548A;">Cancel</router-link>
        </div>
        </div>

        <div v-else>
          <p>Loading car information...</p>
        </div>
      </div>
    </div>
  </div>
</template>
