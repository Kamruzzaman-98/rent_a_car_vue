<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const carUser = ref({})
const route = useRoute()
const router = useRouter()

const apiUrl = `http://127.0.0.1:8000/api/car-users/${route.params.id}`

onMounted(async () => {
  try {
    const response = await fetch(apiUrl, {
      headers: { 'Accept': 'application/json' }
    })
    const data = await response.json()
    carUser.value = data.car_user || data
  } catch (error) {
    console.error('Fetch error:', error)
  }
})

const goBack = () => {
  router.push('/car-users')
}
</script>

<template>
  <div class="container mt-4">
    <div class="card shadow text-dark">
      <div class="card-header" style="background-color: #27548A;">
        <h4 class="mb-0" style="color: white;">User Details</h4>
      </div>
      <div class="card-body">
        <div class="table-responsive">
          <table class="table table-bordered" style="color: #000000;">
            <tbody>
              <tr>
                <th style="width: 30%;">ID</th>
                <td>{{ carUser.id }}</td>
              </tr>
              <tr>
                <th>Name</th>
                <td>{{ carUser.name }}</td>
              </tr>
              <tr>
                <th>Email</th>
                <td>{{ carUser.email }}</td>
              </tr>
              <tr>
                <th>Role</th>
                <td>{{ carUser.role ? carUser.role.charAt(0).toUpperCase() + carUser.role.slice(1) : '' }}</td>
              </tr>
              <tr>
                <th>Created At</th>
                <td>{{ new Date(carUser.created_at).toLocaleString() }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <button class="btn" style="background-color: #27548A; color: white;" @click="goBack">
          Back to User List
        </button>
      </div>
    </div>
  </div>
</template>
