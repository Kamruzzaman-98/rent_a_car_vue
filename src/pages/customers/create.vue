<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const carUsers = ref([])
const customer = ref({
  car_user_id: '',
  phone: '',
  address: '',
  has_license: false,
  license_number: '',
  license_file: null
})

onMounted(async () => {
  const res = await fetch('http://127.0.0.1:8000/api/car-users')
  const data = await res.json()
  carUsers.value = data.car_users || data
})

const handleFileChange = (e) => {
  customer.value.license_file = e.target.files[0]
}

const submit = async () => {
  const formData = new FormData()
  formData.append('car_user_id', customer.value.car_user_id)
  formData.append('phone', customer.value.phone)
  formData.append('address', customer.value.address)

  if (customer.value.has_license) {
    formData.append('license_number', customer.value.license_number)
    if (customer.value.license_file) {
      formData.append('license_file', customer.value.license_file)
    }
  }

  const res = await fetch('http://127.0.0.1:8000/api/customers', {
    method: 'POST',
    body: formData
  })

  if (res.ok) {
    alert('Customer saved successfully.')
    router.push('/customers')
  } else {
    alert('Failed to save customer.')
  }
}
</script>

<template>
  <div class="container mt-4">
    <div class="card shadow">
      <div class="card-header text-white" style="background-color: #27548A;">
        <h4 class="mb-0">Create New Customer</h4>
      </div>
      <div class="card-body" style="color: #000000;">
        <form @submit.prevent="submit" enctype="multipart/form-data">

          <div class="mb-3">
            <label>Customer Name:</label>
            <select v-model="customer.car_user_id" class="form-select" required>
              <option value="" disabled>Select Customer</option>
              <option v-for="user in carUsers" :key="user.id" :value="user.id">{{ user.name }}</option>
            </select>
          </div>

          <div class="mb-3">
            <label>Phone:</label>
            <input v-model="customer.phone" type="text" class="form-control" required />
          </div>

          <div class="mb-3">
            <label>Address:</label>
            <textarea v-model="customer.address" class="form-control" rows="3" required></textarea>
          </div>

          
          <label class="form-check-label" for="has_license">Driving License (If any)</label>
          <div class="form-check form-switch mb-3">
            <input class="form-check-input" type="checkbox" v-model="customer.has_license" id="has_license">
          </div>

          <div v-if="customer.has_license">
            <div class="mb-3">
              <label>License Number:</label>
              <input v-model="customer.license_number" type="text" class="form-control" required />
            </div>

            <div class="mb-3">
              <label>License File:</label>
              <input type="file" class="form-control" @change="handleFileChange" />
            </div>
          </div>

          <div class="d-grid gap-2">
            <button class="btn btn-success">Save Customer</button>
            <router-link to="/customers" class="btn text-white" style="background-color: #27548A;">Back to List</router-link>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
