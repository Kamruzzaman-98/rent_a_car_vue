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

const handleDelete = async () => {
  try {
    const res = await fetch(`http://127.0.0.1:8000/api/customers/${route.params.id}`, {
      method: 'DELETE',
      headers: {
        Accept: 'application/json'
      }
    })
    if (res.ok) {
      alert('Customer deleted successfully.')
      router.push('/customers')
    } else {
      alert('Failed to delete.')
    }
  } catch (err) {
    alert('Error: ' + err.message)
  }
}
</script>

<template>
  <div class="container mt-4">
    <div class="card shadow text-dark">
      <div class="card-header bg-danger text-white">
        <h4 class="mb-0">Confirm Delete</h4>
      </div>
      <div class="card-body">
        <div v-if="customer" class="table-responsive mb-3">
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

        <div class="text-center">
          <p class="text-danger fw-bold fs-5">Are you sure you want to delete this customer?</p>
          <button @click="handleDelete" class="btn btn-danger me-2">Yes, Delete</button>
          <router-link to="/customers" class="btn text-white" style="background-color: #27548A;">Cancel</router-link>
        </div>
      </div>
    </div>
  </div>
</template>
