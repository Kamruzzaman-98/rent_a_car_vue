<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const drivers = ref([])

onMounted(async () => {
  const res = await fetch('http://127.0.0.1:8000/api/drivers')
  const data = await res.json()
  drivers.value = data
})

const deleteDriver = async (id) => {
  if (!confirm('Delete this driver?')) return

  await fetch(`http://127.0.0.1:8000/api/drivers/${id}`, {
    method: 'DELETE',
    headers: {
      Accept: 'application/json'
    }
  })

  drivers.value = drivers.value.filter(driver => driver.id !== id)
}
</script>

<template>
  <div class="container mt-4">
    <div class="card shadow text-white">
      <div class="card-header" style="background-color: #27548A;">
        <h4 class="mb-0 text-white">Drivers</h4>
      </div>

      <div class="card-body text-dark">
        <!-- Action Button -->
        <div class="d-flex justify-content-between align-items-center mb-3">
          <router-link to="/drivers/create" class="btn" style="background-color: #27548A; color: white;">
            Create New
          </router-link>
        </div>

        <!-- Table -->
        <div class="table-responsive">
          <table class="table table-bordered table-hover align-middle text-dark">
            <thead class="text-dark">
              <tr>
                <th>Driver ID</th>
                <th>Name</th>
                <th>Phone</th>
                <th>License Number</th>
                <th>License File</th>
                <th>Photo</th>
                <th>Available</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="driver in drivers" :key="driver.id">
                <td>{{ driver.id }}</td>
                <td>{{ driver.name }}</td>
                <td>{{ driver.phone }}</td>
                <td>{{ driver.license_number }}</td>
                <td>
                  <a
                    v-if="driver.license_file"
                    :href="`http://127.0.0.1:8000/uploads/licenses/${driver.license_file}`"
                    target="_blank"
                    class="btn btn-sm btn-primary"
                  >View</a>
                  <span v-else class="text-muted">N/A</span>
                </td>
                <td>
                  <img
                    v-if="driver.photo"
                    :src="`http://127.0.0.1:8000/uploads/drivers/${driver.photo}`"
                    alt="Driver Photo"
                    width="80"
                  />
                  <span v-else class="text-muted">N/A</span>
                </td>
                <td>{{ driver.is_available ? 'Yes' : 'No' }}</td>
                <td>
                  <router-link :to="`/drivers/show/${driver.id}`" class="btn btn-sm text-white" style="background-color: #27548A;">Show</router-link>
                  <router-link :to="`/drivers/edit/${driver.id}`" class="btn btn-sm btn-warning text-white m-1">Edit</router-link>
                  <button @click="deleteDriver(driver.id)" class="btn btn-sm btn-danger">Delete</button>
                </td>
              </tr>
              <tr v-if="drivers.length === 0">
                <td colspan="8" class="text-center text-muted">No drivers found.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>
