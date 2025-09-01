<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const car = ref({
  name: '',
  category_id: '',
  license_plate: '',
  status: '',
  price_per_day: '',
  image: null
})
const previewImage = ref('')
const categories = ref([])

onMounted(async () => {
  // Load Car Data
  const res = await fetch(`http://127.0.0.1:8000/api/cars/${route.params.id}`)
  const data = await res.json()
  const fetchedCar = data.car || data

  car.value.name = fetchedCar.name
  car.value.category_id = fetchedCar.category_id
  car.value.license_plate = fetchedCar.license_plate
  car.value.status = fetchedCar.status
  car.value.price_per_day = fetchedCar.price_per_day
  previewImage.value = `http://127.0.0.1:8000/car_images/${fetchedCar.image}`

  // Load Categories
  const catRes = await fetch('http://127.0.0.1:8000/api/car-categories')
  const catData = await catRes.json()
  categories.value = catData.car_categories || catData
})

const handleFileChange = (e) => {
  car.value.image = e.target.files[0]
  previewImage.value = URL.createObjectURL(e.target.files[0])
}

const updateCar = async () => {
  const formData = new FormData()
  formData.append('name', car.value.name)
  formData.append('category_id', car.value.category_id)
  formData.append('license_plate', car.value.license_plate)
  formData.append('status', car.value.status)
  formData.append('price_per_day', car.value.price_per_day)

  if (car.value.image instanceof File) {
    formData.append('image', car.value.image)
  }

  const res = await fetch(`http://127.0.0.1:8000/api/cars/${route.params.id}`, {
    method: 'POST',
    headers: { 'X-HTTP-Method-Override': 'PUT' },
    body: formData
  })

  if (res.ok) {
    alert('Car updated successfully.')
    router.push('/cars')
  } else {
    alert('Failed to update car.')
  }
}
</script>

<template>
  <div class="container mt-4">
    <div class="card shadow">
      <div class="card-header text-white" style="background-color: #27548A;">
        <h4 class="mb-0">Edit Car</h4>
      </div>
      <div class="card-body" style="color: #000000;">
        <form @submit.prevent="updateCar" enctype="multipart/form-data">
          <div class="mb-3">
            <label>Name:</label>
            <input v-model="car.name" type="text" class="form-control" required />
          </div>

          <div class="mb-3">
            <label>Category:</label>
            <select v-model="car.category_id" class="form-select" required>
              <option disabled value="">Select Category</option>
              <option v-for="cat in categories" :key="cat.id" :value="cat.id">
                {{ cat.name }}
              </option>
            </select>
          </div>

          <div class="mb-3">
            <label>License Plate:</label>
            <input v-model="car.license_plate" type="text" class="form-control" required />
          </div>

          <div class="mb-3">
            <label>Status:</label>
          <select v-model="car.status" class="form-select">
  <option value="available">Available</option>
  <option value="rented">Rented</option>
  <option value="maintenance">Maintenance</option>
</select>

            </div>


          <div class="mb-3">
            <label>Price/Day:</label>
            <input v-model="car.price_per_day" type="number" class="form-control" required />
          </div>

          <div class="mb-3">
            <label>Image (Leave blank to keep existing):</label>
            <input type="file" @change="handleFileChange" class="form-control" />
            <div v-if="previewImage" class="mt-2">
              <img :src="previewImage" alt="Preview" width="120" />
            </div>
          </div>

          <div class="d-grid gap-2">
            <button class="btn btn-success text-white">Update Car</button>
            <router-link to="/cars" class="btn text-white" style="background-color: #27548A;">
              Back to List
            </router-link>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
