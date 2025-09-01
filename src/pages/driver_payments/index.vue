<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const payments = ref([])
const router = useRouter()

const fetchPayments = async () => {
  try {
    const res = await fetch('http://127.0.0.1:8000/api/driver-payments')
    const data = await res.json()
    payments.value = data
  } catch (error) {
    console.error('Failed to load payments:', error)
  }
}

const destroy = async (id) => {
  if (confirm('Are you sure to delete this payment?')) {
    await fetch(`http://127.0.0.1:8000/api/driver-payments/${id}`, {
      method: 'DELETE'
    })
    fetchPayments()
  }
}

onMounted(() => {
  fetchPayments()
})
</script>

<template>
  <div class="container mt-4">
    <div class="card shadow text-white">
      <div class="card-header" style="background-color: #27548A;">
        <h4 class="mb-0 text-white">Driver Payments</h4>
      </div>

      <div class="card-body text-dark">
        <div class="d-flex justify-content-between align-items-center mb-3">
         
        </div>

        <div class="table-responsive">
          <table class="table table-bordered table-hover align-middle">
            <thead>
              <tr style="color: #000000;">
                <th>ID</th>
                <th>Driver Name</th>
                <th>Assignment ID</th>
                <th>Booking ID</th>
                <th>Amount (Tk)</th>
                <th>Payment Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="payment in payments" :key="payment.id">
                <td>{{ payment.id }}</td>
                <td>{{ payment.driver_name || 'N/A' }}</td>
                <td>{{ payment.assignment_id }}</td>
                <td>{{ payment.booking_id }}</td>
                <td>{{ payment.amount }} Tk</td>
                <td>{{ new Date(payment.payment_date).toLocaleString() }}</td>
                <td>
                  <router-link :to="`/driver-payments/show/${payment.id}`" class="btn btn-sm text-white" style="background-color: #27548A;">
                    Show
                  </router-link>
                  <router-link :to="`/driver-payments/edit/${payment.id}`" class="btn btn-sm btn-warning text-white mx-1">
                    Edit
                  </router-link>
                  <button @click="destroy(payment.id)" class="btn btn-sm btn-danger">Delete</button>
                </td>
              </tr>
              <tr v-if="payments.length === 0">
                <td colspan="6" class="text-center text-muted">No driver payments found.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>
