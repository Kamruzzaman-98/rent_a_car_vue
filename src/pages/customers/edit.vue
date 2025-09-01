<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const carUsers = ref([])
const customer = ref({
  car_user_id: '',
  phone: '',
  address: '',
  has_license: false,
  license_number: '',
  license_file: null,
  existing_license_file: ''
})

// API Base URL
const apiUrl = 'http://127.0.0.1:8000'

onMounted(async () => {
  try {
    // Fetch all car users
    const usersRes = await fetch(`${apiUrl}/api/car-users`)
    const usersData = await usersRes.json()
    carUsers.value = usersData.car_users || usersData

    // Fetch existing customer data
    const custRes = await fetch(`${apiUrl}/api/customers/${route.params.id}`)
    const custData = await custRes.json()

    // Fill customer form
    Object.assign(customer.value, custData.customer || custData)
    customer.value.has_license = !!customer.value.license_number
    customer.value.existing_license_file = customer.value.license_file || ''
  } catch (err) {
    console.error('Error:', err)
    alert('Failed to load customer data.')
  }
})

const handleFileChange = (e) => {
  customer.value.license_file = e.target.files[0]
}

const update = async () => {
  const formData = new FormData()
  formData.append('car_user_id', customer.value.car_user_id)
  formData.append('phone', customer.value.phone)
  formData.append('address', customer.value.address)

  if (customer.value.has_license) {
    formData.append('license_number', customer.value.license_number)
    if (customer.value.license_file instanceof File) {
      formData.append('license_file', customer.value.license_file)
    }
  }

  const res = await fetch(`${apiUrl}/api/customers/${route.params.id}`, {
    method: 'POST',
    headers: { 'X-HTTP-Method-Override': 'PUT' },
    body: formData
  })

  if (res.ok) {
    alert('Customer updated successfully.')
    router.push('/customers')
  } else {
    alert('Failed to update customer.')
  }
}
</script>

<template>
  <div class="container mt-4">
    <div class="card shadow">
      <div class="card-header text-white" style="background-color: #27548A;">
        <h4 class="mb-0">Edit Customer</h4>
      </div>
      <div class="card-body" style="color: #000000;">
        <form @submit.prevent="update" enctype="multipart/form-data">
          <!-- Car User Dropdown -->
          <div class="mb-3">
            <label>Customer Name:</label>
            <select v-model="customer.car_user_id" class="form-select" required>
              <option disabled value="">Select Customer</option>
              <option v-for="user in carUsers" :key="user.id" :value="user.id">{{ user.name }}</option>
            </select>
          </div>

          <!-- Phone -->
          <div class="mb-3">
            <label>Phone:</label>
            <input v-model="customer.phone" type="text" class="form-control" required />
          </div>

          <!-- Address -->
          <div class="mb-3">
            <label>Address:</label>
            <textarea v-model="customer.address" class="form-control" rows="3" required></textarea>
          </div>

          <!-- Has License Switch -->
          <div class="form-check form-switch mb-3">
            <input class="form-check-input" type="checkbox" v-model="customer.has_license" id="has_license" />
            <label class="form-check-label" for="has_license">Driving License (If any)</label>
          </div>

          <!-- License Info (If checked) -->
          <div v-if="customer.has_license">
            <div class="mb-3">
              <label>License Number:</label>
              <input v-model="customer.license_number" type="text" class="form-control" required />
            </div>

            <div class="mb-3">
              <label>License File:</label>
              <input type="file" class="form-control" @change="handleFileChange" />
              <div v-if="customer.existing_license_file" class="mt-2">
                <small>
                  Existing File:
                  <a :href="`${apiUrl}/licenses/${customer.existing_license_file}`" target="_blank" class="btn btn-sm btn-primary">
                    View
                  </a>
                </small>
              </div>
            </div>
          </div>

          <!-- Buttons -->
          <div class="d-grid gap-2">
            <button class="btn btn-success text-white">Update Customer</button>
            <router-link to="/customers" class="btn text-white" style="background-color: #27548A;">Back to List</router-link>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
