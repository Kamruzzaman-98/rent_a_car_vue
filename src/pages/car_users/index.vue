<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const carUsers = ref([])
const router = useRouter()
const apiUrl = 'http://127.0.0.1:8000/api/car-users'

onMounted(async () => {
  try {
    const response = await fetch(apiUrl, {
      headers: { Accept: 'application/json' }
    })
    const data = await response.json()

    if (Array.isArray(data)) {
      carUsers.value = data
    } else if (data.car_users) {
      carUsers.value = data.car_users
    } else {
      carUsers.value = []
    }
  } catch (error) {
    console.error('Fetch Error:', error)
  }
})

const goToShow = (id) => router.push(`/car-users/show/${id}`)
const goToEdit = (id) => router.push(`/car-users/edit/${id}`)
const deleteUser = async (id) => {
  if (!confirm('Are you sure to delete this user?')) return
  try {
    const res = await fetch(`${apiUrl}/${id}`, {
      method: 'DELETE',
      headers: { Accept: 'application/json' }
    })
    if (res.ok) {
      carUsers.value = carUsers.value.filter(user => user.id !== id)
      alert('User deleted successfully.')
    } else {
      alert('Failed to delete user.')
    }
  } catch (err) {
    alert('Error: ' + err.message)
  }
}
</script>

<template>
  <div class="container mt-4">
    <div class="card shadow text-white">
      <div class="card-header" style="background-color: #27548A;">
        <h4 class="mb-0" style="color: white;">Car Users List</h4>
      </div>

      <div class="card-body" style="color: #000000;">
        <div class="mb-3">
          <router-link to="/car-users/create" class="btn" style="background-color: #27548A; color: white;">
            Create New User
          </router-link>
        </div>

        <div class="table-responsive">
          <table class="table table-bordered table-hover align-middle" style="color: #222831;">
            <thead style="color: #000000;">
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="user in carUsers" :key="user.id">
                <td>{{ user.id }}</td>
                <td>{{ user.name }}</td>
                <td>{{ user.email }}</td>
                <td>{{ user.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : '' }}</td>
                <td>
                  <button class="btn btn-sm" style="background-color: #27548A; color: white;" @click="goToShow(user.id)">Show</button>
                  <button class="btn btn-sm btn-warning text-white m-1" @click="goToEdit(user.id)">Edit</button>
                  <button class="btn btn-sm btn-danger" @click="deleteUser(user.id)">Delete</button>
                </td>
              </tr>
              <tr v-if="carUsers.length === 0">
                <td colspan="5" class="text-center text-muted">No users found.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>
