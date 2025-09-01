<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const car = ref(null)

onMounted(async () => {
  try {
    const res = await fetch(`http://127.0.0.1:8000/api/cars/${route.params.id}`, {
      headers: { Accept: 'application/json' }
    })
    const data = await res.json()
    car.value = data.car || data
  } catch (err) {
    console.error('Error fetching car details:', err)
  }
})
</script>

<template>
  <div class="container mt-4">
    <div class="card shadow text-dark">
      <div class="card-header" style="background-color: #27548A;">
        <h4 class="mb-0 text-white">Car Details</h4>
      </div>
      <div class="card-body">
        <div v-if="car" class="table-responsive">
          <table class="table table-bordered" style="color: #000000;">
            <tbody>
              <tr><th>Car ID</th><td>{{ car.id }}</td></tr>
              <tr><th>Name</th><td>{{ car.name }}</td></tr>
              <tr><th>Category</th><td>{{ car.category_name || 'N/A' }}</td></tr>
              <tr><th>License Plate</th><td>{{ car.license_plate }}</td></tr>
              <tr><th>Status</th><td>{{ car.status }}</td></tr>
              <tr><th>Price/Day</th><td>{{ car.price_per_day }}</td></tr>
              <tr><th>Image</th>
                <img :src="`http://127.0.0.1:8000/car_images/${car.image}`" alt="Car Image" width="100">
              </tr>
            </tbody>
          </table>
        </div>
        <router-link to="/cars" class="btn text-white" style="background-color: #27548A;">Back to List</router-link>
      </div>
    </div>
  </div>
</template>
