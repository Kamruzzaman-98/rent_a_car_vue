
<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const car = ref({
  name: '',
  category_id: '',
  license_plate: '',
  status: 'Available',
  price_per_day: '',
  image: null
})

const categories = ref([])

onMounted(async () => {
  try {
    const res = await fetch('http://127.0.0.1:8000/api/car-categories')
    const data = await res.json()
    categories.value = data.car_categories || data
  } catch (err) {
    console.error('Category fetch error:', err)
  }
})

// Image File Change Handler
const handleFileChange = (e) => {
  car.value.image = e.target.files[0]
}

const submit = async () => {
  const formData = new FormData()
  formData.append('name', car.value.name)
  formData.append('category_id', car.value.category_id)
  formData.append('license_plate', car.value.license_plate)
  formData.append('status', car.value.status)
  formData.append('price_per_day', car.value.price_per_day)
  if (car.value.image) {
    formData.append('image', car.value.image)
  }

  try {
    const res = await fetch('http://127.0.0.1:8000/api/cars', {
      method: 'POST',
      body: formData
    })

    if (res.ok) {
      alert('Car created successfully.')
      router.push('/cars')
    } else {
      const err = await res.json()
      console.error('Validation failed:', err)
      alert('Failed to create car.')
    }
  } catch (error) {
    console.error('Submission error:', error)
    alert('Error: ' + error.message)
  }
}
</script>

<template>
  <div class="container mt-4">
    <div class="card shadow">
      <div class="card-header text-white" style="background-color: #27548A;">
        <h4 class="mb-0">Create New Car</h4>
      </div>
      <div class="card-body" style="color: #000000;">
        <form @submit.prevent="submit" enctype="multipart/form-data">
          <div class="mb-3">
            <label>Name:</label>
            <input v-model="car.name" type="text" class="form-control" required />
          </div>

          <div class="mb-3">
            <label>Category:</label>
            <select v-model="car.category_id" class="form-select" required>
              <option disabled value="">Select Category</option>
              <option v-for="cat in categories" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
            </select>
          </div>

          <div class="mb-3">
            <label>License Plate:</label>
            <input v-model="car.license_plate" type="text" class="form-control" required />
          </div>

          <div class="mb-3">
            <label>Status:</label>
            <select v-model="car.status" class="form-select">
              <option value="Available">Available</option>
              <option value="Unavailable">Rented</option>
              <option value="Unavailable">Maintenance</option>
            </select>
          </div>

          <div class="mb-3">
            <label>Price/Day:</label>
            <input v-model="car.price_per_day" type="number" class="form-control" required />
          </div>

          <div class="mb-3">
            <label>Image:</label>
            <input type="file" class="form-control" @change="handleFileChange" />
          </div>

          <div class="d-grid gap-2">
            <button class="btn btn-success">Save Car</button>
            <router-link to="/cars" class="btn text-white" style="background-color: #27548A;">
              Back to Car List
            </router-link>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
