<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const customer = ref(null)

onMounted(async () => {
  try {
    const res = await fetch(`http://127.0.0.1:8000/api/customers/${route.params.id}`, {
      headers: { Accept: 'application/json' }
    })
    const data = await res.json()
    customer.value = data.customer || data
  } catch (err) {
    console.error('Error fetching customer details:', err)
  }
})
</script>

<template>
  <div class="container mt-4">
    <div class="card shadow text-dark">
      <div class="card-header" style="background-color: #27548A;">
        <h4 class="mb-0 text-white">Customer Details</h4>
      </div>
      <div class="card-body">
        <div v-if="customer" class="table-responsive">
          <table class="table table-bordered" style="color: #000000;">
            <tbody>
              <tr><th>ID</th><td>{{ customer.id }}</td></tr>
              <tr><th>Name</th><td>{{ customer.user?.name || 'N/A' }}</td></tr>
              <tr><th>Phone</th><td>{{ customer.phone }}</td></tr>
              <tr><th>Address</th><td>{{ customer.address }}</td></tr>
              <tr><th>License Number</th><td>{{ customer.license_number || 'N/A' }}</td></tr>
              <tr>
                <th>License File</th>
              <td>
            <span v-if="customer.license_file">
              <a :href="`http://127.0.0.1:8000/licenses/${customer.license_file}`" target="_blank" class="btn btn-sm btn-primary">
                View File
              </a>
            </span>
            <span v-else class="text-muted">N/A</span>
          </td>

              </tr>
            </tbody>
          </table>
        </div>
        <router-link to="/customers" class="btn text-white" style="background-color: #27548A;">Back to List</router-link>
      </div>
    </div>
  </div>
</template>
