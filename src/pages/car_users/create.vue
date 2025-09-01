<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const name = ref('')
const email = ref('')
const password = ref('')
const role = ref('')
const errors = ref([])

const router = useRouter()

const submitForm = async () => {
  errors.value = []

  try {
    const response = await fetch('http://127.0.0.1:8000/api/car-users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({
        name: name.value,
        email: email.value,
        password: password.value,
        role: role.value
      })
    })

    const data = await response.json()

    if (response.ok) {
      alert('User created successfully!')
      router.push('/car-users')
    } else if (data.errors) {
      errors.value = Object.values(data.errors).flat()
    } else {
      alert('Something went wrong.')
    }
  } catch (err) {
    console.error('Error:', err)
    alert('Failed to connect to server.')
  }
}
</script>

<template>
  <div class="container mt-4">
    <div class="card shadow">
      <div class="card-header text-white" style="background-color: #27548A;">
        <h4 class="mb-0">Create New User</h4>
      </div>
      <div class="card-body" style="color: #000000;">

        <!-- Validation Errors -->
        <div v-if="errors.length" class="alert alert-danger">
          <ul class="mb-0">
            <li v-for="(err, index) in errors" :key="index">{{ err }}</li>
          </ul>
        </div>

        <form @submit.prevent="submitForm">
          <div class="mb-3">
            <label for="name" class="form-label">Name:</label>
            <input v-model="name" type="text" id="name" class="form-control" required />
          </div>

          <div class="mb-3">
            <label for="email" class="form-label">Email:</label>
            <input v-model="email" type="email" id="email" class="form-control" required />
          </div>

          <div class="mb-3">
            <label for="password" class="form-label">Password:</label>
            <input v-model="password" type="password" id="password" class="form-control" required />
          </div>

          <div class="mb-3">
            <label for="role" class="form-label">Role:</label>
            <select v-model="role" id="role" class="form-select" required>
              <option disabled value="">Select Role</option>
              <option value="admin">Admin</option>
              <option value="staff">Staff</option>
              <option value="customer">Customer</option>
            </select>
          </div>

          <div class="d-grid gap-2">
            <button type="submit" class="btn btn-success">Create User</button>
            <button @click="router.push('/car-users')" type="button" class="btn text-white" style="background-color: #27548A;">Back to User List</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
