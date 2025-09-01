<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const cars = ref([])
const router = useRouter()
const apiUrl = 'http://127.0.0.1:8000/api/cars' // তোমার Laravel API URL

onMounted(async () => {
  try {
    const response = await fetch(apiUrl, {
      headers: { Accept: 'application/json' }
    })
    const data = await response.json()

    if (Array.isArray(data)) {
      cars.value = data
    } else if (data.cars) {
      cars.value = data.cars
    } else {
      cars.value = []
    }
  } catch (err) {
    console.error('Fetch error:', err)
  }
})

const goToShow = (id) => router.push(`/cars/show/${id}`)
const goToEdit = (id) => router.push(`/cars/edit/${id}`)


const goToDelete = (id) => router.push(`/cars/delete/${id}`)
</script>

<template>
  <div class="container mt-4">
    <div class="card shadow text-white">
      <div class="card-header" style="background-color: #27548A;">
        <h4 class="mb-0" style="color: white;">Car List</h4>
      </div>

      <div class="card-body" style="color: #000000;">
        <div class="mb-3">
          <router-link to="/cars/create" class="btn" style="background-color: #27548A; color: white;">
            Create New Car
          </router-link>
        </div>

        <div class="table-responsive">
          <table class="table table-bordered table-hover align-middle" style="color: #222831;">
            <thead style="color: #000000;">
              <tr>
                <th>Car ID</th>
                <th>Name</th>
                <th>Category</th>
                <th>License Plate</th>
                <th>Image</th>
                <th>Status</th>
                <th>Price/Day</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="car in cars" :key="car.id">
                <td>{{ car.id }}</td>
                <td>{{ car.name }}</td>
                <td>{{ car.category_name || 'N/A' }}</td>
                <td>{{ car.license_plate }}</td>
                <td>
                 <img :src="`http://127.0.0.1:8000/car_images/${car.image}`" alt="Car Image" width="100">
                </td>
                <td>
                  <span class="badge"
                        :class="{
                          'bg-success': car.status === 'available',
                          'bg-danger': car.status === 'rented'
                        }">
                    {{ car.status.toUpperCase() }}
                  </span>
                </td>

                <td>{{ car.price_per_day }}</td>
                <td>
                  <div class="d-flex gap-1">
                    <button class="btn btn-sm" style="background-color: #27548A; color: white;" @click="goToShow(car.id)">Show</button>
                    <button class="btn btn-sm btn-warning text-white" @click="goToEdit(car.id)">Edit</button>
                   <button class="btn btn-sm btn-danger" @click="goToDelete(car.id)"> Delete</button>
                  </div>
                </td>
              </tr>
              <tr v-if="cars.length === 0">
                <td colspan="8" class="text-center text-muted">No cars found.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>
