<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const driver = ref(null)
const error = ref('')
const loading = ref(true)

onMounted(async () => {
  try {
    const res = await fetch(`http://127.0.0.1:8000/api/drivers/${route.params.id}`, {
      headers: { Accept: 'application/json' }
    })
    if (!res.ok) throw new Error('Failed to load driver details')
    const data = await res.json()
    driver.value = data.driver || data
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="container mt-4">
    <div class="card shadow text-dark">
      <div class="card-header" style="background-color: #27548A;">
        <h4 class="mb-0 text-white">Driver Details</h4>
      </div>

      <div class="card-body">
        <div v-if="loading" class="p-2">Loading driver information...</div>
        <div v-else-if="error" class="text-danger p-2">{{ error }}</div>

        <div v-else-if="driver" class="table-responsive">
          <table class="table table-bordered" style="color: #000000;">
            <tbody>
              <tr><th>Driver ID</th><td>{{ driver.id }}</td></tr>
              <tr><th>Name</th><td>{{ driver.name }}</td></tr>
              <tr><th>Phone</th><td>{{ driver.phone }}</td></tr>
              <tr><th>License Number</th><td>{{ driver.license_number }}</td></tr>
               <tr>
                <th>License File</th>
                <td>
                  <div v-if="driver.license_file">
                    <a
                      :href="`http://127.0.0.1:8000/uploads/licenses/${driver.license_file}`"
                      target="_blank"
                      class="btn btn-sm btn-primary"
                    >
                      View License
                    </a>
                  </div>
                  <div v-else class="text-muted">No license file uploaded</div>
                </td>
              </tr>
              <tr>
                <th>Photo</th>
                <td>
                  <div v-if="driver.photo">
                    <img
                      :src="`http://127.0.0.1:8000/uploads/drivers/${driver.photo}`"
                      alt="Driver Photo"
                      class="rounded shadow"
                      width="120"
                    />
                  </div>
                  <div v-else class="text-muted">No photo uploaded</div>
                </td>
              </tr>

              <tr>
                <th>Available</th>
                <td>
                  <span :class="driver.is_available ? 'text-success fw-bold' : 'text-danger fw-bold'">
                    {{ driver.is_available ? 'Yes' : 'No' }}
                  </span>
                </td>
              </tr>
             
              
            </tbody>
          </table>
        </div>

        <router-link to="/drivers" class="btn text-white mt-3" style="background-color: #27548A;">
          Back to Driver List
        </router-link>
      </div>
    </div>
  </div>
</template>
