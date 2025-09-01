<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const customers = ref([])
const router = useRouter()

const fetchCustomers = async () => {
  try {
    const res = await fetch('http://127.0.0.1:8000/api/customers', {
      headers: { Accept: 'application/json' }
    })
    const data = await res.json()
    customers.value = data.customers || data
  } catch (err) {
    console.error('Fetch error:', err)
  }
}

onMounted(fetchCustomers)

const goToShow = (id) => router.push(`/customers/show/${id}`)
const goToEdit = (id) => router.push(`/customers/edit/${id}`)
const goToDelete = (id) => {
  router.push(`/customers/delete/${id}`)
}

const goToCreate = () => router.push('/customers/create')
</script>

<template>
  <div class="container mt-4">
    <div class="card shadow text-white">
      <div class="card-header" style="background-color: #27548A;">
        <h4 class="mb-0" style="color: white;">Customers</h4>
      </div>

      <div class="card-body" style="color: #000000;">
        <div class="d-flex justify-content-between align-items-center mb-3">
          <button @click="goToCreate" class="btn" style="background-color: #27548A; color: white;">Create New</button>
        </div>

        <div class="table-responsive">
          <table class="table table-bordered table-hover align-middle" style="color: #222831;">
            <thead style="color: #000000;">
              <tr>
                <th>Customer ID</th>
                <th>Name</th>
                <th>Phone</th>
                <th>Address</th>
                <th>License Number</th>
                <th>License File</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="cus in customers" :key="cus.id">
                <td>{{ cus.id }}</td>
                <td>{{ cus.user?.name || 'N/A' }}</td>
                <td>{{ cus.phone }}</td>
                <td>{{ cus.address }}</td>
                <td>{{ cus.license_number || 'N/A' }}</td>
                <td>
                  <a v-if="cus.license_file" :href="`http://127.0.0.1:8000/licenses/${cus.license_file}`" target="_blank" class="btn btn-sm btn-primary">View</a>
                  <span v-else class="text-muted">N/A</span>
                </td>
                <td>
                  <button class="btn btn-sm" style="background-color: #27548A; color: white;" @click="goToShow(cus.id)">Show</button>
                  <button class="btn btn-sm btn-warning text-white ms-1" @click="goToEdit(cus.id)">Edit</button>
                  <button class="btn btn-sm btn-danger ms-1" @click="goToDelete(cus.id)">Delete</button>
                </td>
              </tr>
              <tr v-if="customers.length === 0">
                <td colspan="7" class="text-center text-muted">No customers found.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>
